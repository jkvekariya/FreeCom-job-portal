const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET /api/saved-jobs?userId=xxx
// Returns all saved jobs for a user, with full job data
exports.getSavedJobs = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ error: "userId is required." });
        }

        const savedJobs = await prisma.savedJob.findMany({
            where: { userId },
            include: {
                job: {
                    include: {
                        company: {
                            select: { companyName: true, website: true, location: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        // Return the flat job objects with saving metadata
        const jobs = savedJobs.map(sv => ({
            savedJobId: sv.id,
            savedAt: sv.createdAt,
            ...sv.job
        }));

        res.status(200).json(jobs);
    } catch (error) {
        console.error("Get saved jobs error:", error);
        res.status(500).json({ error: "Failed to fetch saved jobs." });
    }
};

// POST /api/saved-jobs
// Body: { userId, jobId }
exports.saveJob = async (req, res) => {
    try {
        const { userId, jobId } = req.body;

        if (!userId || !jobId) {
            return res.status(400).json({ error: "userId and jobId are required." });
        }

        // Verify the job exists
        const job = await prisma.job.findUnique({ where: { id: jobId } });
        if (!job) {
            return res.status(404).json({ error: "Job not found." });
        }

        // Verify the user exists
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        const savedJob = await prisma.savedJob.create({
            data: { userId, jobId }
        });

        res.status(201).json({ message: "Job saved successfully.", savedJob });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(400).json({ error: "Job is already saved." });
        }
        console.error("Save job error:", error);
        res.status(500).json({ error: "Failed to save job." });
    }
};

// DELETE /api/saved-jobs/:jobId?userId=xxx
exports.unsaveJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { userId } = req.query;

        if (!userId || !jobId) {
            return res.status(400).json({ error: "userId and jobId are required." });
        }

        await prisma.savedJob.delete({
            where: {
                userId_jobId: { userId, jobId }
            }
        });

        res.status(200).json({ message: "Job unsaved successfully." });
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ error: "Saved job not found." });
        }
        console.error("Unsave job error:", error);
        res.status(500).json({ error: "Failed to unsave job." });
    }
};

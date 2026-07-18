const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createJob = async (req, res) => {
    try {
        const {
            title,
            companyName,
            location,
            type,
            salary,
            experience,
            skills,
            description,
            isRemote,
            companyId,
        } = req.body;

        if (!companyId) {
            return res.status(400).json({ error: "Company ID is required to post a job." });
        }

        // Verify company exists
        const company = await prisma.company.findUnique({ where: { id: companyId } });
        if (!company) {
            return res.status(404).json({ error: "Company not found." });
        }

        // Create the job
        const job = await prisma.job.create({
            data: {
                title,
                companyName: companyName || company.companyName,
                location,
                type,
                salary,
                experience,
                skills,
                description,
                isRemote: isRemote || false,
                companyId,
            },
        });

        res.status(201).json({ message: "Job posted successfully", job });
    } catch (error) {
        console.error("Create job error:", error);
        res.status(500).json({ error: "Failed to post job." });
    }
};

exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await prisma.job.findMany({
            orderBy: { createdAt: "desc" },
            include: { company: { select: { companyName: true, location: true } } },
        });
        res.status(200).json(jobs);
    } catch (error) {
        console.error("Get jobs error:", error);
        res.status(500).json({ error: "Failed to fetch jobs." });
    }
};

exports.getCompanyJobs = async (req, res) => {
    try {
        const { companyId } = req.params;
        const jobs = await prisma.job.findMany({
            where: { companyId },
            orderBy: { createdAt: "desc" },
            include: {
                company: { select: { companyName: true, location: true } },
                _count: {
                    select: {
                        applications: {
                            where: {
                                status: {
                                    not: "Hired"
                                }
                            }
                        }
                    }
                }
            },
        });
        res.status(200).json(jobs);
    } catch (error) {
        console.error("Get company jobs error:", error);
        res.status(500).json({ error: "Failed to fetch company jobs." });
    }
};

exports.getJobById = async (req, res) => {
    try {
        const { id } = req.params;
        const job = await prisma.job.findUnique({
            where: { id },
            include: { company: { select: { companyName: true, location: true, website: true } } },
        });

        if (!job) {
            return res.status(404).json({ error: "Job not found." });
        }

        res.status(200).json(job);
    } catch (error) {
        console.error("Get job by id error:", error);
        res.status(500).json({ error: "Failed to fetch job." });
    }
};

exports.deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.job.delete({
            where: { id }
        });

        res.status(200).json({ message: "Job deleted successfully." });
    } catch (error) {
        console.error("Delete job error:", error);
        res.status(500).json({ error: "Failed to delete job." });
    }
};  
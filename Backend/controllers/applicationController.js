const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const path = require("path");
const sendEmail = require("../utils/sendEmail");

exports.applyForJob = async (req, res) => {
    try {
        const { jobId, userId, experience, education, languages, phone } = req.body;

        if (!jobId || !userId) {
            return res.status(400).json({ error: "jobId and userId are required." });
        }

        // Verify job and user exist
        const job = await prisma.job.findUnique({ where: { id: jobId } });
        if (!job) return res.status(404).json({ error: "Job not found." });

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return res.status(404).json({ error: "User not found." });

        let resumeUrl = req.body.existingResumeUrl || null;
        let resumeName = req.body.existingResumeName || null;

        // If a new resume is uploaded, use it
        if (req.file) {
            const uploadedPath = req.file.path.replace(/\\/g, "/");
            const publicPath = `/uploads/${path.basename(uploadedPath)}`;
            resumeUrl = publicPath;
            resumeName = req.file.originalname;
        } else if (!resumeUrl) {
            // Fallback to user's main resume if they didn't upload a special one
            resumeUrl = user.resumeUrl;
            resumeName = user.resumeName;
        }

        const application = await prisma.application.create({
            data: {
                jobId,
                userId,
                experience,
                education,
                languages,
                phone,
                resumeUrl,
                resumeName,
            }
        });

        // Automatically create an introductory message to start the thread
        await prisma.message.create({
            data: {
                content: `Hi! I have just applied for the ${job.title} position. I look forward to hearing from you.`,
                senderUserId: userId,
                senderCompanyId: null,
                receiverUserId: null,
                receiverCompanyId: job.companyId
            }
        });

        // Notify the company of the new applicant
        const newAppNotification = await prisma.notification.create({
            data: {
                companyId: job.companyId,
                type: "alert",
                message: `${user.userName} has applied for the ${job.title} position.`
            }
        });

        // Emit realtime Socket.io update to the company
        const io = req.app.get("io");
        if (io) {
            io.to(job.companyId).emit("receive_notification", newAppNotification);
        }

        res.status(201).json({ message: "Application submitted successfully", application });
    } catch (error) {
        if (error.code === 'P2002') { // Unique constraint
            return res.status(400).json({ error: "You have already applied for this job." });
        }
        console.error("Apply for job error:", error);
        res.status(500).json({ error: "Failed to submit application." });
    }
};

exports.getUserApplications = async (req, res) => {
    try {
        const { userId } = req.params;
        const applications = await prisma.application.findMany({
            where: { userId },
            include: {
                job: {
                    include: {
                        company: {
                            select: { companyName: true, location: true } // getting company details
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });
        res.status(200).json(applications);
    } catch (error) {
        console.error("Get user applications error:", error);
        res.status(500).json({ error: "Failed to fetch user applications." });
    }
};

exports.getJobApplications = async (req, res) => {
    try {
        const { jobId } = req.params;
        const applications = await prisma.application.findMany({
            where: { jobId },
            include: {
                user: {
                    select: {
                        id: true,
                        userName: true,
                        email: true,
                    }
                },
                job: {
                    select: { title: true }
                }
            },
            orderBy: { createdAt: "desc" }
        });
        res.status(200).json(applications);
    } catch (error) {
        console.error("Get job applications error:", error);
        res.status(500).json({ error: "Failed to fetch job applications." });
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, interviewDate, interviewTime, interviewLink } = req.body;

        const updatedApplication = await prisma.application.update({
            where: { id },
            data: {
                status,
                ...(status === 'Interview' ? { interviewDate, interviewTime, interviewLink } : {})
            },
            include: {
                user: { select: { id: true, email: true, userName: true } },
                job: { select: { title: true, companyName: true, companyId: true } }
            }
        });

        // If the new status is "Interview" AND scheduling metadata exists, dispatch Email, Notification, and Chat Message
        if (status === "Interview" && interviewDate && interviewTime && interviewLink) {
            const applicantEmail = updatedApplication.user.email;
            const applicantName = updatedApplication.user.userName;
            const jobTitle = updatedApplication.job.title;
            const companyName = updatedApplication.job.companyName;

            const subject = `Interview Scheduled: ${jobTitle} at ${companyName}`;
            // Keep the email format exactly the same
            const messageText = `Hi ${applicantName},\n\nGood news! You have been selected for an interview for the ${jobTitle} position at ${companyName}.\n\nDetails:\nDate: ${interviewDate}\nTime: ${interviewTime}\nLink/Location: ${interviewLink}\n\nPlease be prepared and join using the link provided above.\n\nBest regards,\nFreCom Recruiting Team`;

            // Send Email securely via nodeMailer
            await sendEmail(applicantEmail, subject, messageText);

            // Push In-App Notification strictly to Postgres
            const newNotification = await prisma.notification.create({
                data: {
                    userId: updatedApplication.user.id,
                    type: "interview",
                    message: `Interview Scheduled for ${jobTitle} at ${companyName} on ${interviewDate} at ${interviewTime}. Link: ${interviewLink}`
                }
            });

            if (req.app.get("io")) {
                req.app.get("io").to(updatedApplication.user.id).emit("receive_notification", newNotification);
            }

            // Send automatic chat message to the applicant
            const chatContent = `Hi ${applicantName},\n\nWe have scheduled an interview with you for the ${jobTitle} position.\n📅 ${interviewDate} at ${interviewTime}\n🔗 ${interviewLink.includes('http') ? 'Link: ' : 'Location: '} ${interviewLink}\n\nWe look forward to speaking with you!`;
            await prisma.message.create({
                data: {
                    senderCompanyId: updatedApplication.job.companyId,
                    receiverUserId: updatedApplication.user.id,
                    content: chatContent,
                }
            });

            const io = req.app.get("io");
            if (io) {
                const roomIds = [String(updatedApplication.job.companyId), String(updatedApplication.user.id)].sort();
                const roomId = `${roomIds[0]}_${roomIds[1]}`;
                io.to(roomId).emit("receive_message", { message: chatContent, room: roomId });
            }
        } else if (status === "Hired") {
            const applicantName = updatedApplication.user.userName;
            const jobTitle = updatedApplication.job.title;
            const companyName = updatedApplication.job.companyName;

            // Push In-App Notification
            const hireNotification = await prisma.notification.create({
                data: {
                    userId: updatedApplication.user.id,
                    type: "hired",
                    message: `Congratulations! You have received a job offer for the ${jobTitle} position at ${companyName}. Check your email for details.`
                }
            });

            if (req.app.get("io")) {
                req.app.get("io").to(updatedApplication.user.id).emit("receive_notification", hireNotification);
            }

            // Send automatic chat message to the applicant
            const hireChatContent = `Hi ${applicantName},\n\nCongratulations! We are thrilled to extend a job offer to you for the ${jobTitle} position. We have sent the official offer details to your email address.\n\nWelcome to the team!`;
            await prisma.message.create({
                data: {
                    senderCompanyId: updatedApplication.job.companyId,
                    receiverUserId: updatedApplication.user.id,
                    content: hireChatContent,
                }
            });

            const io = req.app.get("io");
            if (io) {
                const roomIds = [String(updatedApplication.job.companyId), String(updatedApplication.user.id)].sort();
                const roomId = `${roomIds[0]}_${roomIds[1]}`;
                io.to(roomId).emit("receive_message", { message: hireChatContent, room: roomId });
            }
        }

        res.status(200).json(updatedApplication);
    } catch (error) {
        console.error("Update application status error:", error);
        res.status(500).json({ error: "Failed to update application status." });
    }
};

exports.updateApplicationNotes = async (req, res) => {
    try {
        const { id } = req.params;
        const { notes } = req.body;

        const updatedApplication = await prisma.application.update({
            where: { id },
            data: { notes }
        });

        res.status(200).json(updatedApplication);
    } catch (error) {
        console.error("Update application notes error:", error);
        res.status(500).json({ error: "Failed to update application notes." });
    }
};

exports.getApplicationById = async (req, res) => {
    try {
        const { id } = req.params;
        const application = await prisma.application.findUnique({
            where: { id },
            include: {
                job: {
                    select: { title: true, type: true, skills: true }
                },
                user: {
                    select: {
                        id: true,
                        userName: true,
                        email: true,
                        position: true,
                        programmingLanguages: true,
                        currentCompany: true,
                    }
                }
            }
        });

        if (!application) {
            return res.status(404).json({ error: "Application not found." });
        }

        res.status(200).json(application);
    } catch (error) {
        console.error("Get application by id error:", error);
        res.status(500).json({ error: "Failed to fetch application details." });
    }
};

exports.getCompanyApplications = async (req, res) => {
    try {
        const { companyId } = req.params;
        const applications = await prisma.application.findMany({
            where: {
                job: {
                    companyId: companyId
                }
            },
            include: {
                user: {
                    select: {
                        id: true,
                        userName: true,
                        email: true,
                        position: true,
                        programmingLanguages: true,
                        currentCompany: true,
                    }
                },
                job: {
                    select: { title: true }
                }
            },
            orderBy: { createdAt: "desc" }
        });
        res.status(200).json(applications);
    } catch (error) {
        console.error("Get company applications error:", error);
        res.status(500).json({ error: "Failed to fetch company applications." });
    }
};

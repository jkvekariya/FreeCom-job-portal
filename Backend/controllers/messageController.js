const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.sendMessage = async (req, res) => {
    try {
        const { senderUserId, senderCompanyId, receiverUserId, receiverCompanyId, content } = req.body;

        if (!content) {
            return res.status(400).json({ error: "Message content is required" });
        }

        const message = await prisma.message.create({
            data: {
                content,
                senderUserId: senderUserId || null,
                senderCompanyId: senderCompanyId || null,
                receiverUserId: receiverUserId || null,
                receiverCompanyId: receiverCompanyId || null,
            }
        });

        res.status(201).json(message);
    } catch (error) {
        console.error("Error sending message:", error);
        res.status(500).json({ error: "Failed to send message." });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const { userOneId, userTwoId } = req.params;

        // Fetch messages where userOne sent to userTwo OR userTwo sent to userOne
        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    {
                        AND: [
                            { OR: [{ senderUserId: userOneId }, { senderCompanyId: userOneId }] },
                            { OR: [{ receiverUserId: userTwoId }, { receiverCompanyId: userTwoId }] }
                        ]
                    },
                    {
                        AND: [
                            { OR: [{ senderUserId: userTwoId }, { senderCompanyId: userTwoId }] },
                            { OR: [{ receiverUserId: userOneId }, { receiverCompanyId: userOneId }] }
                        ]
                    }
                ]
            },
            orderBy: {
                createdAt: "asc" // Oldest first
            }
        });

        res.status(200).json(messages);
    } catch (error) {
        console.error("Error fetching messages:", error);
        res.status(500).json({ error: "Failed to fetch messages." });
    }
};

// Gets conversation list for a specific company
exports.getCompanyConversations = async (req, res) => {
    try {
        const { companyId } = req.params;

        const activeApplications = await prisma.application.findMany({
            where: {
                job: { companyId: companyId }
            },
            include: {
                user: { select: { id: true, userName: true, email: true, role: true } },
                job: { select: { id: true, title: true } }
            },
            orderBy: { updatedAt: "desc" }
        });

        const conversationsWithMessages = await Promise.all(activeApplications.map(async (app) => {
            const lastMessage = await prisma.message.findFirst({
                where: {
                    OR: [
                        { senderUserId: app.user.id, receiverCompanyId: companyId },
                        { senderCompanyId: companyId, receiverUserId: app.user.id }
                    ]
                },
                orderBy: { createdAt: "desc" }
            });

            return {
                ...app,
                lastMessage: lastMessage ? lastMessage.content : null,
                lastMessageTime: lastMessage ? lastMessage.createdAt : app.createdAt
            };
        }));

        conversationsWithMessages.sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));

        res.status(200).json(conversationsWithMessages);
    } catch (error) {
        console.error("Error fetching company conversations:", error);
        res.status(500).json({ error: "Failed to fetch conversations." });
    }
};

// Gets conversation list for a specific user
exports.getUserConversations = async (req, res) => {
    try {
        const { userId } = req.params;

        // Fetch Applications this User has made
        const userApplications = await prisma.application.findMany({
            where: { userId: userId },
            include: {
                job: { include: { company: { select: { id: true, companyName: true, role: true } } } }
            },
            orderBy: { updatedAt: "desc" }
        });

        const conversationsWithMessages = await Promise.all(userApplications.map(async (app) => {
            const lastMessage = await prisma.message.findFirst({
                where: {
                    OR: [
                        { senderUserId: userId, receiverCompanyId: app.job.companyId },
                        { senderCompanyId: app.job.companyId, receiverUserId: userId }
                    ]
                },
                orderBy: { createdAt: "desc" }
            });

            return {
                ...app,
                lastMessage: lastMessage ? lastMessage.content : null,
                lastMessageTime: lastMessage ? lastMessage.createdAt : app.createdAt
            };
        }));

        conversationsWithMessages.sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));

        res.status(200).json(conversationsWithMessages);
    } catch (error) {
        console.error("Error fetching user conversations:", error);
        res.status(500).json({ error: "Failed to fetch conversations." });
    }
};

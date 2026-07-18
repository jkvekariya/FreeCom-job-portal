const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getUserNotifications = async (req, res) => {
    try {
        const { userId } = req.params;
        const { type } = req.query; // ?type=company or ?type=user

        let whereClause = {};
        if (type === 'company') {
            whereClause = { companyId: userId };
        } else {
            whereClause = { userId: userId };
        }

        const notifications = await prisma.notification.findMany({
            where: whereClause,
            orderBy: { createdAt: "desc" }
        });
        res.status(200).json(notifications);
    } catch (error) {
        console.error("Fetch notifications error:", error);
        res.status(500).json({ error: "Failed to fetch notifications." });
    }
};

exports.markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await prisma.notification.update({
            where: { id },
            data: { isRead: true }
        });
        res.status(200).json(updated);
    } catch (error) {
        console.error("Mark notification read error:", error);
        res.status(500).json({ error: "Failed to mark read." });
    }
};

exports.markAllAsRead = async (req, res) => {
    try {
        const { userId, type } = req.body;

        let whereClause = { isRead: false };
        if (type === 'company') {
            whereClause.companyId = userId;
        } else {
            whereClause.userId = userId;
        }

        await prisma.notification.updateMany({
            where: whereClause,
            data: { isRead: true }
        });
        res.status(200).json({ message: "All marked as read" });
    } catch (error) {
        console.error("Mark all notifications read error:", error);
        res.status(500).json({ error: "Failed to mark all read." });
    }
};

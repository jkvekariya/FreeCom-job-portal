const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");

// GET /api/notifications/:userId
router.get("/:userId", notificationController.getUserNotifications);

// PUT /api/notifications/:id/read   (Mark a specific notification read)
router.put("/:id/read", notificationController.markAsRead);

// PUT /api/notifications/read-all   (Mark all notifications read for user)
router.put("/read-all", notificationController.markAllAsRead);

module.exports = router;

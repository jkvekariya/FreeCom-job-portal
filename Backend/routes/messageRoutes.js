const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");

// POST /api/messages/send
// Saves a message in PostgreSQL
router.post("/send", messageController.sendMessage);

// GET /api/messages/conversations/company/:companyId
router.get("/conversations/company/:companyId", messageController.getCompanyConversations);

// GET /api/messages/conversations/user/:userId
router.get("/conversations/user/:userId", messageController.getUserConversations);

// GET /api/messages/:userOneId/:userTwoId
// Retrieves all messages between two entities (users or companies)
router.get("/:userOneId/:userTwoId", messageController.getMessages);

module.exports = router;

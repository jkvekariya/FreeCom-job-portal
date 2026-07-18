const express = require("express");
const router = express.Router();
const { generateMockInterviewResponse } = require("../controllers/aiController");

// Mock interview chat session
router.post("/mock-interview", generateMockInterviewResponse);

module.exports = router;

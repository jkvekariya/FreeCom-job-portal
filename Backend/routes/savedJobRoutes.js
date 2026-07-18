const express = require("express");
const router = express.Router();
const savedJobController = require("../controllers/savedJobController");

// GET  /api/saved-jobs?userId=xxx
router.get("/", savedJobController.getSavedJobs);

// POST /api/saved-jobs  (body: { userId, jobId })
router.post("/", savedJobController.saveJob);

// DELETE /api/saved-jobs/:jobId?userId=xxx
router.delete("/:jobId", savedJobController.unsaveJob);

module.exports = router;

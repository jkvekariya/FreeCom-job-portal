const express = require("express");
const router = express.Router();
const applicationController = require("../controllers/applicationController");
const upload = require("../middleware/uploadConfig");

// POST /api/applications/apply
// Uses 'resume' field in FormData.
router.post("/apply", upload.single("resume"), applicationController.applyForJob);

// GET /api/applications/user/:userId
router.get("/user/:userId", applicationController.getUserApplications);

// GET /api/applications/job/:jobId
router.get("/job/:jobId", applicationController.getJobApplications);

// GET /api/applications/company/:companyId
router.get("/company/:companyId", applicationController.getCompanyApplications);

// PUT /api/applications/status/:id
router.put("/status/:id", applicationController.updateApplicationStatus);

// PUT /api/applications/notes/:id
router.put("/notes/:id", applicationController.updateApplicationNotes);

// GET /api/applications/:id
router.get("/:id", applicationController.getApplicationById);

module.exports = router;

const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.get("/dashboard", adminController.getDashboardStats);
router.get("/activities", adminController.getRecentActivities);
router.get("/users", adminController.getUsers);
router.get("/users/:id", adminController.getUserById);
router.get("/companies", adminController.getCompanies);
router.get("/companies/:id", adminController.getCompanyById);
router.get("/analytics", adminController.getAnalytics);
router.get("/jobs", adminController.getJobs);
router.patch("/jobs/:id/status", adminController.updateJobStatus);

module.exports = router;

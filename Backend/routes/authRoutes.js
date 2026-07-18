const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const multer = require("multer");
const path = require("path");

// Configure Multer for PDF uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(
            null,
            file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
        );
    },
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === "application/pdf" ||
            file.mimetype === "application/msword" ||
            file.mimetype ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
            cb(null, true);
        } else {
            cb(new Error("Only .pdf, .doc and .docx format allowed!"));
        }
    },
});

// Routes
router.post(
    "/register-user",
    upload.single("resume"),
    authController.registerUser
);
router.post("/register-company", authController.registerCompany);
router.post("/login", authController.login);
router.post(
    "/update-profile",
    upload.single("resume"),
    authController.updateUserProfile
);
router.post(
    "/update-company",
    authController.updateCompanyProfile
);
router.get("/companies", authController.getAllCompanies);
router.get("/company/:id", authController.getCompanyById);
router.get("/user/:id", authController.getUserById);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);

module.exports = router;

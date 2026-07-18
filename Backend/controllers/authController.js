const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
require("dotenv").config();

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_for_development";

exports.registerUser = async (req, res) => {
    try {
        const {
            userName,
            email,
            password,
            education,
            position,
            programmingLanguages,
            currentCompany,
        } = req.body;

        // Check if user exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: "Email already registered." });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Get resume path if uploaded
        const resumeUrl = req.file ? `/uploads/${req.file.filename}` : null;
        const resumeName = req.file ? req.file.originalname : null;

        // Create user
        const user = await prisma.user.create({
            data: {
                userName,
                email,
                password: hashedPassword,
                education,
                position,
                programmingLanguages,
                currentCompany,
                resumeUrl,
                resumeName,
                role: "user",
            },
        });
        console.log(user)

        res.status(201).json({ message: "User registered successfully", userId: user.id });
    } catch (error) {
        console.error("User registration error:", error);
        res.status(500).json({ error: "Registration failed." });
    }
};

exports.registerCompany = async (req, res) => {
    try {
        const {
            companyName,
            email,
            password,
            website,
            otherUrls,
            location,
            country,
            contactNumber,
            size,
            founded,
        } = req.body;

        // Check if company exists
        const existingCompany = await prisma.company.findUnique({ where: { email } });
        if (existingCompany) {
            return res.status(400).json({ error: "Email already registered." });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create company
        const company = await prisma.company.create({
            data: {
                companyName,
                email,
                password: hashedPassword,
                website,
                otherUrls,
                location,
                country,
                contactNumber,
                size,
                founded,
                role: "company",
            },
        });

        res.status(201).json({ message: "Company registered successfully", companyId: company.id });
    } catch (error) {
        console.error("Company registration error:", error);
        res.status(500).json({ error: "Registration failed." });
    }
};

exports.login = async (req, res) => {
    try {
        const { role, email, password } = req.body;

        let account;
        if (role === "company") {
            account = await prisma.company.findUnique({ where: { email } });
        } else {
            account = await prisma.user.findUnique({ where: { email } });
        }

        if (!account) {
            return res.status(401).json({ error: "Invalid credentials." });
        }

        const isMatch = await bcrypt.compare(password, account.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid credentials." });
        }

        const token = jwt.sign(
            { id: account.id, role: account.role, email: account.email },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: account.id,
                name: role === "company" ? account.companyName : account.userName,
                role: account.role,
                email: account.email,
                resumeUrl: account.resumeUrl, // Only present on users
                resumeName: account.resumeName, // Only present on users
                programmingLanguages: account.programmingLanguages, // Only present on users
                education: account.education, // Only present on users
                phone: account.phone,
                location: account.location,
                about: account.about,
                experience: account.experience,
                website: account.website, // Company specific
                otherUrls: account.otherUrls, // Company specific
                location: account.location, // Company specific
                country: account.country, // Company specific
                contactNumber: account.contactNumber, // Company specific
                industry: account.industry,
                size: account.size,
                founded: account.founded,
                about: account.about,
                culture: account.culture
            },
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Login failed." });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        const { userId, name, location, phone, about, experience, education, programmingLanguages } = req.body;

        if (!userId) {
            return res.status(400).json({ error: "User ID is required." });
        }

        // Prepare data to update
        const updateData = {
            userName: name || undefined,
            location: location || undefined,
            phone: phone || undefined,
            about: about || undefined,
            experience: experience || undefined,
            education: education || undefined,
            programmingLanguages: programmingLanguages || undefined
        };

        // If a new resume is uploaded, add the path
        if (req.file) {
            updateData.resumeUrl = `/uploads/${req.file.filename}`;
            updateData.resumeName = req.file.originalname;
        }

        // Perform the update
        const updatedUser = await prisma.user.update({
            where: { id: String(userId) },
            data: updateData
        });

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });
    } catch (error) {
        console.error("Profile update error:", error);
        res.status(500).json({ error: "Failed to update profile." });
    }
};

exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: { id }
        });

        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Get user by id error:", error);
        res.status(500).json({ error: "Failed to fetch user details." });
    }
};

exports.updateCompanyProfile = async (req, res) => {
    try {
        const { companyId, name, industry, location, country, contactNumber, size, founded, website, about, culture, socials } = req.body;

        if (!companyId) {
            return res.status(400).json({ error: "Company ID is required." });
        }

        const updateData = {
            companyName: name || undefined,
            industry: industry || undefined,
            location: location || undefined,
            country: country || undefined,
            contactNumber: contactNumber || undefined,
            size: size || undefined,
            founded: founded || undefined,
            website: website || undefined,
            about: about || undefined,
            culture: culture ? (Array.isArray(culture) ? JSON.stringify(culture) : culture) : undefined,
        };

        if (socials && typeof socials === 'object') {
            updateData.otherUrls = JSON.stringify(socials);
        }

        const updatedCompany = await prisma.company.update({
            where: { id: String(companyId) },
            data: updateData
        });

        res.status(200).json({
            message: "Company profile updated successfully",
            company: updatedCompany
        });
    } catch (error) {
        console.error("Company profile update error:", error);
        res.status(500).json({ error: "Failed to update company profile." });
    }
};

exports.getAllCompanies = async (req, res) => {
    try {
        const companies = await prisma.company.findMany({
            include: {
                _count: {
                    select: { jobs: true }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.status(200).json(companies);
    } catch (error) {
        console.error("Get all companies error:", error);
        res.status(500).json({ error: "Failed to fetch companies." });
    }
};

exports.getCompanyById = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await prisma.company.findUnique({
            where: { id },
            include: {
                _count: {
                    select: { jobs: true }
                }
            }
        });

        if (!company) {
            return res.status(404).json({ error: "Company not found." });
        }

        res.status(200).json(company);
    } catch (error) {
        console.error("Get company by id error:", error);
        res.status(500).json({ error: "Failed to fetch company details." });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email, role } = req.body;

        if (!email || !role) {
            return res.status(400).json({ error: "Email and role are required." });
        }

        // Find account
        let account;
        if (role === "company") {
            account = await prisma.company.findUnique({ where: { email } });
        } else {
            account = await prisma.user.findUnique({ where: { email } });
        }

        // Always respond with success to avoid email enumeration
        if (!account) {
            return res.status(200).json({ message: "If that email is registered, a reset link has been sent." });
        }

        // Delete any existing token for this email/role
        await prisma.passwordResetToken.deleteMany({
            where: { email, role }
        });

        // Generate a secure token
        const token = crypto.randomBytes(32).toString("hex");
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        await prisma.passwordResetToken.create({
            data: { token, email, role, expiresAt }
        });

        const resetUrl = `http://localhost:5173/reset-password?token=${token}&role=${role}`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f5f7f8; border-radius: 12px;">
                <h1 style="color: #1A75E8; margin-bottom: 8px;">FreCom</h1>
                <h2 style="color: #0F1137;">Reset Your Password</h2>
                <p style="color: #64748b;">You requested a password reset. Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
                <a href="${resetUrl}" style="display: inline-block; margin: 24px 0; padding: 14px 28px; background: #1A75E8; color: white; border-radius: 8px; text-decoration: none; font-weight: bold;">Reset Password</a>
                <p style="color: #AEB4C1; font-size: 13px;">If you didn't request this, you can safely ignore this email. Your password will not change.</p>
                <hr style="border: none; border-top: 1px solid #eaecf0; margin: 24px 0;" />
                <p style="color: #AEB4C1; font-size: 12px;">FreCom Recruiting Platform</p>
            </div>
        `;

        await sendEmail(
            email,
            "FreCom — Reset Your Password",
            `Reset your password here: ${resetUrl}`,
            html
        );

        res.status(200).json({ message: "If that email is registered, a reset link has been sent." });
    } catch (error) {
        console.error("Forgot password error:", error);
        res.status(500).json({ error: "Something went wrong. Please try again." });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({ error: "Token and new password are required." });
        }

        // Find the token record
        const record = await prisma.passwordResetToken.findUnique({ where: { token } });

        if (!record) {
            return res.status(400).json({ error: "Invalid or expired reset link." });
        }

        if (new Date() > record.expiresAt) {
            await prisma.passwordResetToken.delete({ where: { token } });
            return res.status(400).json({ error: "Reset link has expired. Please request a new one." });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update the account
        if (record.role === "company") {
            await prisma.company.update({
                where: { email: record.email },
                data: { password: hashedPassword }
            });
        } else {
            await prisma.user.update({
                where: { email: record.email },
                data: { password: hashedPassword }
            });
        }

        // Delete the used token
        await prisma.passwordResetToken.delete({ where: { token } });

        res.status(200).json({ message: "Password reset successfully. You can now log in." });
    } catch (error) {
        console.error("Reset password error:", error);
        res.status(500).json({ error: "Something went wrong. Please try again." });
    }
};


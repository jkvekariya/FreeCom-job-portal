const nodemailer = require("nodemailer");

// Configure the email transport using SMTP (using a dummy account for demo purposes, or can use Ethereal)
// In a production environment, you would use environment variables (process.env.SMTP_HOST, etc.)
const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'mylene.hahn1@ethereal.email',
        pass: '6B3E954bYjEWhf7sP6'
    }
});

/**
 * Sends an email using Nodemailer
 * @param {string} to - The recipient's email address
 * @param {string} subject - The subject line of the email
 * @param {string} text - The plain text body of the email
 * @param {string} html - The HTML body of the email (optional)
 */
const sendEmail = async (to, subject, text, html) => {
    try {
        const info = await transporter.sendMail({
            from: '"FreCom Recruiting" <recruiting@frecom.com>',
            to,
            subject,
            text,
            html,
        });

        console.log("Message sent: %s", info.messageId);
        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        return true;
    } catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
};

module.exports = sendEmail;

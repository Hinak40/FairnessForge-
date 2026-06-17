// src/utils/emailService.js
const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  try {
    // Transporter configuration using Gmail or SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Aapka Gmail address .env file se
        pass: process.env.EMAIL_PASS  // Aapka Gmail App Password
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER || 'no-reply@fairnessforge.edu.pk',
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; max-width: 600px;">
          <h2 style="color: #06b6d4;">FairnessForge Academic Portal</h2>
          <p>${text}</p>
          <br />
          <a href="http://localhost:5173/login" style="background-color: #06b6d4; color: white; padding: 10px 20px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">Login to Portal</a>
          <br /><br />
          <hr style="border: 0; border-top: 1px solid #e2e8f0;" />
          <p style="font-size: 10px; color: #94a3b8;">This is an automated system notification. Please do not reply directly to this email.</p>
        </div>
      `
    };

    // If credentials exist, send real email, otherwise mock log to console
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log(`[REAL EMAIL SENT] To: ${to}`);
    } else {
      console.log(`\n======================================================`);
      console.log(`[MOCK EMAIL SENT]`);
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Content: ${text}`);
      console.log(`======================================================\n`);
    }
  } catch (err) {
    console.error("Email sending failed: ", err.message);
  }
};

module.exports = sendEmail;
// src/utils/emailService.js
const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(`\n======================================================`);
      console.log(`[MOCK EMAIL] To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Content: ${text}`);
      console.log(`======================================================\n`);
      return;
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // TLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Verify connection first
    await transporter.verify();

    const mailOptions = {
      from: `"FairnessForge Portal" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; max-width: 600px;">
          <h2 style="color: #06b6d4;">FairnessForge Academic Portal</h2>
          <p>${text}</p>
          <br />
          <a href="http://localhost:5173" style="background-color: #06b6d4; color: white; padding: 10px 20px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">Login to Portal</a>
          <br /><br />
          <hr style="border: 0; border-top: 1px solid #e2e8f0;" />
          <p style="font-size: 10px; color: #94a3b8;">This is an automated system notification. Please do not reply directly to this email.</p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[EMAIL SENT] To: ${to} | MessageID: ${info.messageId}`);

  } catch (err) {
    console.error(`[EMAIL FAILED] To: ${to} | Error: ${err.message}`);
  }
};

module.exports = sendEmail;
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

// Create a transporter using Gmail service for better reliability with App Passwords
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify connection configuration on startup
transporter.verify((err, success) => {
  if (err) {
    console.error("--- Email Configuration Error ---");
    console.error(err);
  } else {
    console.log("--- Server is ready to send emails ---");
  }
});

/**
 * Send email utility
 * @param {string|string[]} to - Recipient email(s). Can be a single email string, a comma-separated string, or an array.
 * @param {string} subject - Email subject line
 * @param {string} text - Plain text body
 * @param {string} html - Optional HTML body (if omitted, text will be formatted with <br>)
 */
const sendEmail = async (to, subject, text, html = null) => {
  // Validate that email credentials are present
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return { success: false, error: 'Email configuration missing in .env (EMAIL_USER/EMAIL_PASS)' };
  }

  try {
    const info = await transporter.sendMail({
      from: `"Multi-Currency Splitter" <${process.env.EMAIL_USER}>`,
      to, // Nodemailer natively supports string or array for multiple recipients
      subject,
      text,
      html: html || text.replace(/\n/g, '<br>'), // Simple fallback to preserve line breaks
    });
    
    console.log('Email sent successfully: ' + info.messageId);
    return { success: true };
  } catch (error) {
    console.error('--- EMAIL SENDING FAILED ---');
    console.error(error);
    return { success: false, error: error.message };
  }
};

export default sendEmail;

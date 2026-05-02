import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env explicitly
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('--- Email Test Script ---');
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '******** (Set)' : 'Not Set');

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error('Error: EMAIL_USER or EMAIL_PASS missing in .env file');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function runTest() {
  console.log('Verifying connection...');
  try {
    await transporter.verify();
    console.log('Success: Connection verified!');
    
    console.log('Attempting to send test email to:', process.env.EMAIL_USER);
    const info = await transporter.sendMail({
      from: `"Test Service" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: 'Test Email from Multi-Currency Splitter',
      text: 'If you are reading this, your email configuration is working perfectly!',
      html: '<b>Success!</b><p>Your email configuration is working perfectly!</p>'
    });
    
    console.log('Success: Email sent!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
  } catch (error) {
    console.error('--- TEST FAILED ---');
    console.error('Error Code:', error.code);
    console.error('Error Message:', error.message);
    if (error.response) {
      console.error('Server Response:', error.response);
    }
    console.log('\nPossible Solutions:');
    console.log('1. Check if "2-Step Verification" is ON in your Google Account.');
    console.log('2. Ensure you are using an "App Password" (16 characters), not your regular password.');
    console.log('3. Verify there are no typos in the email or passkey in your .env file.');
  }
}

runTest();

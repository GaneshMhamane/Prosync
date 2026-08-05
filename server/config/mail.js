const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify SMTP connection when the app starts
transporter.verify((error) => {
  if (error) {
    console.error("❌ SMTP Connection Failed");
    console.error(error.message);
  } else {
    console.log("✅ SMTP Connected to Brevo");
  }
});

module.exports = transporter;
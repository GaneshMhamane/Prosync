const transporter = require("../config/mail");

const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log("================================");
    console.log("📧 Email Sent Successfully");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log("Message ID:", info.messageId);
    console.log("================================");

    return info;
  } catch (error) {
    console.error("================================");
    console.error("❌ Email Sending Failed");
    console.error(error);
    console.error("================================");
    throw error;
  }
};

module.exports = {
  sendEmail,
};
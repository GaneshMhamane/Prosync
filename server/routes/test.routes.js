
const express = require("express");
const router = express.Router();

const { addEmailJob } = require("../jobs/email.job");

router.get("/email", async (req, res) => {
  await addEmailJob({
    to: "ganeshmhamane07@gmail.com",
    subject: "Welcome to TaskHub 🚀",
    html: `
      <h1>Welcome Ganesh!</h1>
      <p>Your BullMQ + Brevo integration is working successfully.</p>
    `,
  });

  res.json({
    success: true,
    message: "Email queued successfully.",
  });
});

module.exports = router;
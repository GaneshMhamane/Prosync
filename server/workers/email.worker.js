const { Worker } = require("bullmq");

const connection = require("../config/redis");

const emailService = require("../services/email.service");

const worker = new Worker(
  "emailQueue",
  async (job) => {
    console.log("Processing Email:", job.name);

    await emailService.sendEmail(job.data);
  },
  {
    connection,
  }
);

worker.on("completed", (job) => {
  console.log(`Email Job ${job.id} Completed`);
});

worker.on("failed", (job, err) => {
  console.error(
    `Email Job ${job.id} Failed`,
    err
  );
});
const { Worker } = require("bullmq");

const connection = require("../config/redis");

const worker = new Worker(
  "reminderQueue",
  async (job) => {
    console.log(
      `⏰ Processing Reminder Job: ${job.name}`
    );

    switch (job.name) {
      case "task-reminder":
        console.log(job.data);

        // TODO
        // Send reminder email
        // Send notification
        // Update activity log

        break;

      case "daily-report":
        console.log(job.data);

        // TODO
        // Generate report
        // Email report

        break;

      case "weekly-report":
        console.log(job.data);

        // TODO

        break;

      default:
        console.log(`Unknown Job: ${job.name}`);
    }
  },
  {
    connection,
  }
);

worker.on("completed", (job) => {
  console.log(`✅ Reminder Job ${job.id} Completed`);
});

worker.on("failed", (job, err) => {
  console.error(
    `❌ Reminder Job ${job?.id} Failed`,
    err
  );
});

module.exports = worker;
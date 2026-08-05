const { Worker } = require("bullmq");

const connection = require("../config/redis");

const worker = new Worker(
  "notificationQueue",
  async (job) => {
    console.log(
      `🔔 Processing Notification Job: ${job.name}`
    );

    switch (job.name) {
      case "send-notification":
        console.log("Notification Data:", job.data);

        // TODO:
        // Save notification to MongoDB
        // Emit Socket.IO event
        // Send Push Notification (optional)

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
  console.log(`✅ Notification Job ${job.id} Completed`);
});

worker.on("failed", (job, err) => {
  console.error(
    `❌ Notification Job ${job?.id} Failed`,
    err
  );
});

module.exports = worker;
const { QueueEvents } = require("bullmq");

const connection = require("../config/redis");

const emailEvents = new QueueEvents("emailQueue", {
  connection,
});

const notificationEvents = new QueueEvents(
  "notificationQueue",
  {
    connection,
  }
);

const reminderEvents = new QueueEvents(
  "reminderQueue",
  {
    connection,
  }
);

// ================= EMAIL =================

emailEvents.on("completed", ({ jobId }) => {
  console.log(`✅ Email Job ${jobId} completed`);
});

emailEvents.on("failed", ({ jobId, failedReason }) => {
  console.error(
    `❌ Email Job ${jobId} failed: ${failedReason}`
  );
});

// ================= NOTIFICATION =================

notificationEvents.on("completed", ({ jobId }) => {
  console.log(
    `✅ Notification Job ${jobId} completed`
  );
});

notificationEvents.on("failed", ({ jobId, failedReason }) => {
  console.error(
    `❌ Notification Job ${jobId} failed: ${failedReason}`
  );
});

// ================= REMINDER =================

reminderEvents.on("completed", ({ jobId }) => {
  console.log(`✅ Reminder Job ${jobId} completed`);
});

reminderEvents.on("failed", ({ jobId, failedReason }) => {
  console.error(
    `❌ Reminder Job ${jobId} failed: ${failedReason}`
  );
});

module.exports = {
  emailEvents,
  notificationEvents,
  reminderEvents,
};
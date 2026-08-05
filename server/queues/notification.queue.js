const { Queue } = require("bullmq");
const connection = require("../config/redis");

const notificationQueue = new Queue(
  "notificationQueue",
  {
    connection,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 100,
      attempts: 3,
    },
  }
);

module.exports = notificationQueue;
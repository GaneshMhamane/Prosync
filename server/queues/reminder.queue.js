const { Queue } = require("bullmq");
const connection = require("../config/redis");

const reminderQueue = new Queue(
  "reminderQueue",
  {
    connection,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 100,
      attempts: 5,
    },
  }
);

module.exports = reminderQueue;
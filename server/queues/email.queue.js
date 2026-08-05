const { Queue } = require("bullmq");
const connection = require("../config/redis");

const emailQueue = new Queue("emailQueue", {
  connection,
  defaultJobOptions: {
    removeOnComplete: 100,
    removeOnFail: 100,
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
  },
});

module.exports = emailQueue;
const emailQueue = require("../queues/email.queue");

const addEmailJob = async (data) => {
  return emailQueue.add(
    "send-email",
    data,
    {
      priority: 1,
    }
  );
};

module.exports = {
  addEmailJob,
};
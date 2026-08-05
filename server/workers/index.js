// workers/index.js

const emailWorker = require("./email.worker");
const notificationWorker = require("./notification.worker");
const reminderWorker = require("./reminder.worker");

console.log("🚀 BullMQ Workers Started");

module.exports = {
  emailWorker,
  notificationWorker,
  reminderWorker,
};
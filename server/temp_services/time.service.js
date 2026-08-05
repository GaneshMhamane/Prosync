const TimeEntry = require("../models/TimeEntry");
const Task = require("../models/Task");

// Start Timer
const startTimerService = async (taskId, userId, description) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new Error("Task not found");
  }

  const runningTimer = await TimeEntry.findOne({
    user: userId,
    isRunning: true,
    isArchived: false,
  });

  if (runningTimer) {
    throw new Error("A timer is already running");
  }

  const entry = await TimeEntry.create({
    task: taskId,
    user: userId,
    description,
    startTime: new Date(),
  });

  return entry;
};

// Get Task Time Entries
const getTaskTimeEntriesService = async (taskId) => {
  return await TimeEntry.find({
    task: taskId,
    isArchived: false,
  })
    .populate("user", "firstName lastName email")
    .sort({ createdAt: -1 });
};
// Stop Timer
const stopTimerService = async (timeEntryId, userId) => {
  const entry = await TimeEntry.findOne({
    _id: timeEntryId,
    user: userId,
    isRunning: true,
    isArchived: false,
  });

  if (!entry) {
    throw new Error("Running timer not found");
  }

  entry.endTime = new Date();

  entry.duration = Math.round(
    (entry.endTime - entry.startTime) / 60000
  );

  entry.isRunning = false;

  await entry.save();

  return entry;
};

// Manual Time Log
const createManualTimeLogService = async (
  taskId,
  userId,
  data
) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new Error("Task not found");
  }

  const start = new Date(data.startTime);
  const end = new Date(data.endTime);

  const duration = Math.round(
    (end - start) / 60000
  );

  return await TimeEntry.create({
    task: taskId,
    user: userId,
    description: data.description,
    startTime: start,
    endTime: end,
    duration,
    isRunning: false,
  });
};

// Delete Time Entry
const deleteTimeEntryService = async (id) => {
  const entry = await TimeEntry.findById(id);

  if (!entry || entry.isArchived) {
    throw new Error("Time entry not found");
  }

  entry.isArchived = true;

  await entry.save();
};

// User Time History
const getUserTimeHistoryService = async (userId) => {
  return await TimeEntry.find({
    user: userId,
    isArchived: false,
  })
    .populate("task", "title")
    .sort({ createdAt: -1 });
};

// Total Time
const getTaskTotalTimeService = async (taskId) => {
  const entries = await TimeEntry.find({
    task: taskId,
    isArchived: false,
  });

  const totalMinutes = entries.reduce(
    (sum, entry) => sum + entry.duration,
    0
  );

  return {
    totalMinutes,
    totalHours: +(totalMinutes / 60).toFixed(2),
  };
};

module.exports = {
  startTimerService,
  stopTimerService,
  createManualTimeLogService,
  getTaskTimeEntriesService,
  deleteTimeEntryService,
  getUserTimeHistoryService,
  getTaskTotalTimeService,
};
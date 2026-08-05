const {
  startTimerService,
  stopTimerService,
  createManualTimeLogService,
  getTaskTimeEntriesService,
  deleteTimeEntryService,
  getUserTimeHistoryService,
  getTaskTotalTimeService,
} = require("../services/time.service");
// Start Timer
const startTimer = async (req, res, next) => {
  try {
    const timer = await startTimerService(
      req.params.taskId,
      req.user._id,
      req.body.description
    );

    res.status(201).json({
      success: true,
      message: "Timer started successfully",
      timer,
    });
  } catch (err) {
    next(err);
  }
};

// Get Task Time Entries
const getTaskTimeEntries = async (req, res, next) => {
  try {
    const entries = await getTaskTimeEntriesService(
      req.params.taskId
    );

    res.json({
      success: true,
      count: entries.length,
      entries,
    });
  } catch (err) {
    next(err);
  }
};

// Stop Timer
const stopTimer = async (req, res, next) => {
  try {
    const timer = await stopTimerService(
      req.params.id,
      req.user._id
    );

    res.json({
      success: true,
      message: "Timer stopped successfully",
      timer,
    });
  } catch (err) {
    next(err);
  }
};

// Manual Time Log
const createManualTimeLog = async (req, res, next) => {
  try {
    const entry = await createManualTimeLogService(
      req.params.taskId,
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Time logged successfully",
      entry,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Time Entry
const deleteTimeEntry = async (req, res, next) => {
  try {
    await deleteTimeEntryService(req.params.id);

    res.json({
      success: true,
      message: "Time entry deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// User Time History
const getUserTimeHistory = async (req, res, next) => {
  try {
    const history = await getUserTimeHistoryService(
      req.user._id
    );

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (err) {
    next(err);
  }
};

// Total Time
const getTaskTotalTime = async (req, res, next) => {
  try {
    const total = await getTaskTotalTimeService(
      req.params.taskId
    );

    res.json({
      success: true,
      ...total,
    });
  } catch (err) {
    next(err);
  }
};
module.exports = {
  startTimer,
  stopTimer,
  createManualTimeLog,
  getTaskTimeEntries,
  deleteTimeEntry,
  getUserTimeHistory,
  getTaskTotalTime,
};
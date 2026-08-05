const {
  getDashboardOverviewService,
  getTasksByStatusService,
  getTasksByPriorityService,
  getOverdueTasksService,
  getProgressService,
} = require("../temp_services/dashboard.service");

// ================= DASHBOARD OVERVIEW =================

const getDashboardOverview = async (req, res, next) => {
  try {
    const overview = await getDashboardOverviewService(req.user._id);

    res.status(200).json({
      success: true,
      overview,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TASKS BY STATUS =================

const getTasksByStatus = async (req, res, next) => {
  try {
    const tasks = await getTasksByStatusService(req.user._id);

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TASKS BY PRIORITY =================

const getTasksByPriority = async (req, res, next) => {
  try {
    const tasks = await getTasksByPriorityService(req.user._id);

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// ================= OVERDUE TASKS =================

const getOverdueTasks = async (req, res, next) => {
  try {
    const tasks = await getOverdueTasksService(req.user._id);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TASK PROGRESS =================

const getProgress = async (req, res, next) => {
  try {
    const progress = await getProgressService(req.user._id);

    res.status(200).json({
      success: true,
      progress,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardOverview,
  getTasksByStatus,
  getTasksByPriority,
  getOverdueTasks,
  getProgress,
};

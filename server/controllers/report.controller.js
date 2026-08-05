const {
  dashboardReportService,
  taskStatusReportService,
  projectProgressReportService,
  recentTasksReportService,
} = require("../services/report.service");

// ================= DASHBOARD =================

const dashboardReport = async (req, res, next) => {
  try {
    const report = await dashboardReportService(
      req.user._id
    );

    res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TASK STATUS =================

const taskStatusReport = async (
  req,
  res,
  next
) => {
  try {
    const report =
      await taskStatusReportService(
        req.user._id
      );

    res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

// ================= PROJECT PROGRESS =================

const projectProgressReport = async (
  req,
  res,
  next
) => {
  try {
    const report =
      await projectProgressReportService();

    res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

// ================= RECENT TASKS =================

const recentTasksReport = async (
  req,
  res,
  next
) => {
  try {
    const report =
      await recentTasksReportService(
        req.user._id
      );

    res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  dashboardReport,
  taskStatusReport,
  projectProgressReport,
  recentTasksReport,
};
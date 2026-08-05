const {
  getWorkspaceActivitiesService,
  getProjectActivitiesService,
  getTaskActivitiesService,
} = require("../services/activity.service");

// ================= GET WORKSPACE ACTIVITIES =================

const getWorkspaceActivities = async (req, res, next) => {
  try {
    const activities = await getWorkspaceActivitiesService(
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET PROJECT ACTIVITIES =================

const getProjectActivities = async (req, res, next) => {
  try {
    const activities = await getProjectActivitiesService(
      req.params.projectId
    );

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET TASK ACTIVITIES =================

const getTaskActivities = async (req, res, next) => {
  try {
    const activities = await getTaskActivitiesService(
      req.params.taskId
    );

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkspaceActivities,
  getProjectActivities,
  getTaskActivities,
};
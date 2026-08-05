const Activity = require("../models/Activity");
const ApiError = require("../utils/ApiError");

// ================= CREATE ACTIVITY =================

const createActivityService = async (activityData) => {
  const activity = await Activity.create(activityData);

  return await Activity.findById(activity._id)
    .populate("user", "firstName lastName email avatar")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("task", "title");
};

// ================= GET WORKSPACE ACTIVITIES =================

const getWorkspaceActivitiesService = async (workspaceId) => {
  const activities = await Activity.find({
    workspace: workspaceId,
  })
    .populate("user", "firstName lastName email avatar")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("task", "title")
    .sort({ createdAt: -1 });

  return activities;
};

// ================= GET PROJECT ACTIVITIES =================

const getProjectActivitiesService = async (projectId) => {
  const activities = await Activity.find({
    project: projectId,
  })
    .populate("user", "firstName lastName email avatar")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("task", "title")
    .sort({ createdAt: -1 });

  return activities;
};

// ================= GET TASK ACTIVITIES =================

const getTaskActivitiesService = async (taskId) => {
  const activities = await Activity.find({
    task: taskId,
  })
    .populate("user", "firstName lastName email avatar")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("task", "title")
    .sort({ createdAt: -1 });

  return activities;
};

module.exports = {
  createActivityService,
  getWorkspaceActivitiesService,
  getProjectActivitiesService,
  getTaskActivitiesService,
};
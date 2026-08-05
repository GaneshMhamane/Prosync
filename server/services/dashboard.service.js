console.log("Dashboard routes loaded");
const Workspace = require("../models/Workspace");
const Project = require("../models/teamProject");
const Task = require("../models/Task");

// ================= DASHBOARD OVERVIEW =================

const getDashboardOverviewService = async (userId) => {
  const totalWorkspaces = await Workspace.countDocuments({
    "members.user": userId,
    isArchived: false,
  });

  const workspaceIds = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIdList = workspaceIds.map((w) => w._id);

  const totalProjects = await Project.countDocuments({
    workspace: { $in: workspaceIdList },
    isArchived: false,
  });

  const totalTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    isArchived: false,
  });

  const todoTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    status: "Todo",
    isArchived: false,
  });

  const inProgressTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    status: "In Progress",
    isArchived: false,
  });

  const reviewTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    status: "Review",
    isArchived: false,
  });

  const completedTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    status: "Done",
    isArchived: false,
  });

  const overdueTasks = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    dueDate: { $lt: new Date() },
    status: { $ne: "Done" },
    isArchived: false,
  });

  return {
    totalWorkspaces,
    totalProjects,
    totalTasks,
    todoTasks,
    inProgressTasks,
    reviewTasks,
    completedTasks,
    overdueTasks,
  };
};

// ================= TASKS BY STATUS =================

const getTasksByStatusService = async (userId) => {
  const workspaceIds = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIdList = workspaceIds.map((w) => w._id);

  return await Task.aggregate([
    {
      $match: {
        workspace: { $in: workspaceIdList },
        isArchived: false,
      },
    },
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $sort: {
        _id: 1,
      },
    },
  ]);
};

// ================= TASKS BY PRIORITY =================

const getTasksByPriorityService = async (userId) => {
  const workspaceIds = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIdList = workspaceIds.map((w) => w._id);

  return await Task.aggregate([
    {
      $match: {
        workspace: { $in: workspaceIdList },
        isArchived: false,
      },
    },
    {
      $group: {
        _id: "$priority",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $sort: {
        _id: 1,
      },
    },
  ]);
};
// ================= OVERDUE TASKS =================

const getOverdueTasksService = async (userId) => {
  const workspaceIds = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIdList = workspaceIds.map((w) => w._id);

  return await Task.find({
    workspace: { $in: workspaceIdList },
    dueDate: { $lt: new Date() },
    status: { $ne: "Done" },
    isArchived: false,
  })
    .populate("project", "name")
    .populate("assignee", "firstName lastName email")
    .sort({ dueDate: 1 });
};

// ================= TASK PROGRESS =================

const getProgressService = async (userId) => {
  const workspaceIds = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIdList = workspaceIds.map((w) => w._id);

  const total = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    isArchived: false,
  });

  const completed = await Task.countDocuments({
    workspace: { $in: workspaceIdList },
    status: "Done",
    isArchived: false,
  });

  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    percentage,
  };
};

module.exports = {
  getDashboardOverviewService,
  getTasksByStatusService,
  getTasksByPriorityService,
  getOverdueTasksService,
  getProgressService,
};

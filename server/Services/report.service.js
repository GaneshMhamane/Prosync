const Workspace = require("../models/Workspace");
const Project = require("../models/Project");
const Task = require("../models/Task");

// ================= DASHBOARD =================

const dashboardReportService = async (userId) => {
  const [
    totalWorkspaces,
    totalProjects,
    totalTasks,
    todo,
    inProgress,
    review,
    done,
    highPriority,
  ] = await Promise.all([
    Workspace.countDocuments({
      "members.user": userId,
      isArchived: false,
    }),

    Project.countDocuments({
      isArchived: false,
      "members.user": userId,
    }),

    Task.countDocuments({
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),

    Task.countDocuments({
      status: "Todo",
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),

    Task.countDocuments({
      status: "In Progress",
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),

    Task.countDocuments({
      status: "Review",
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),

    Task.countDocuments({
      status: "Done",
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),

    Task.countDocuments({
      priority: "High",
      isArchived: false,
      $or: [
        { creator: userId },
        { assignee: userId },
      ],
    }),
  ]);

  return {
    totalWorkspaces,
    totalProjects,
    totalTasks,

    taskStatus: {
      todo,
      inProgress,
      review,
      done,
    },

    highPriority,
  };
};

// ================= TASK STATUS =================

const taskStatusReportService = async (userId) => {
  const result = await Task.aggregate([
    {
      $match: {
        isArchived: false,
        $or: [
          { creator: userId },
          { assignee: userId },
        ],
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
  ]);

  return result;
};

// ================= PROJECT REPORT =================

const projectProgressReportService = async () => {
  const projects = await Project.find({
    isArchived: false,
  }).select("name");

  const data = [];

  for (const project of projects) {
    const total = await Task.countDocuments({
      project: project._id,
      isArchived: false,
    });

    const completed = await Task.countDocuments({
      project: project._id,
      status: "Done",
      isArchived: false,
    });

    data.push({
      project: project.name,
      total,
      completed,
      progress:
        total === 0
          ? 0
          : Math.round((completed / total) * 100),
    });
  }

  return data;
};

// ================= RECENT TASKS =================

const recentTasksReportService = async (userId) => {
  return await Task.find({
    isArchived: false,
    $or: [
      { creator: userId },
      { assignee: userId },
    ],
  })
    .populate("project", "name")
    .populate(
      "assignee",
      "firstName lastName"
    )
    .sort({
      updatedAt: -1,
    })
    .limit(10);
};

module.exports = {
  dashboardReportService,
  taskStatusReportService,
  projectProgressReportService,
  recentTasksReportService,
};
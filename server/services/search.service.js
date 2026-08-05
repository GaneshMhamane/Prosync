const Task = require("../models/Task");
console.log("✅ Task model loaded");

const Workspace = require("../models/Workspace");
console.log("✅ Workspace model loaded");

const searchTasksService = async (userId, query) => {
  const {
    keyword,
    status,
    priority,
    project,
    assignee,
    dueDate,
    sort = "newest",
    page = 1,
    limit = 10,
  } = query;

  const workspaces = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  }).select("_id");

  const workspaceIds = workspaces.map((w) => w._id);

  const filter = {
    workspace: { $in: workspaceIds },
    isArchived: false,
  };

  if (keyword) {
    filter.$or = [
      {
        title: {
          $regex: keyword,
          $options: "i",
        },
      },
      {
        description: {
          $regex: keyword,
          $options: "i",
        },
      },
    ];
  }

  if (status) filter.status = status;

  if (priority) filter.priority = priority;

  if (project) filter.project = project;

  if (assignee) filter.assignee = assignee;

  if (dueDate) filter.dueDate = new Date(dueDate);

  let sortQuery = {};

  switch (sort) {
    case "oldest":
      sortQuery.createdAt = 1;
      break;

    case "priority":
      sortQuery.priority = -1;
      break;

    case "dueDate":
      sortQuery.dueDate = 1;
      break;

    default:
      sortQuery.createdAt = -1;
  }

  const skip = (page - 1) * limit;

  const tasks = await Task.find(filter)
    .populate("project", "name")
    .populate("assignee", "firstName lastName")
    .sort(sortQuery)
    .skip(skip)
    .limit(Number(limit));

  const total = await Task.countDocuments(filter);

  return {
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    tasks,
  };
};

module.exports = {
  searchTasksService,
};
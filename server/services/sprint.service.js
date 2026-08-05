const Sprint = require("../models/Sprint");
const Task = require("../models/Task");
const Workspace = require("../models/Workspace");
const Project = require("../models/Project");
const ApiError = require("../utils/ApiError");

// ================= CREATE SPRINT =================

const createSprintService = async (data, userId) => {
  const {
    workspace,
    project,
    name,
    goal,
    startDate,
    endDate,
  } = data;

  const workspaceExists = await Workspace.findById(workspace);

  if (!workspaceExists) {
    throw new ApiError(404, "Workspace not found");
  }

  const projectExists = await Project.findById(project);

  if (!projectExists) {
    throw new ApiError(404, "Project not found");
  }

  const sprint = await Sprint.create({
    workspace,
    project,
    name,
    goal,
    startDate,
    endDate,
    createdBy: userId,
  });

  return Sprint.findById(sprint._id)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName email");
};

// ================= GET PROJECT SPRINTS =================

const getProjectSprintsService = async (projectId) => {
  return Sprint.find({
    project: projectId,
  })
    .populate("createdBy", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= GET SPRINT =================

const getSprintByIdService = async (sprintId) => {
  const sprint = await Sprint.findById(sprintId)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName")
    .populate({
      path: "tasks",
      populate: {
        path: "assignee",
        select: "firstName lastName",
      },
    });

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  return sprint;
};

// ================= UPDATE SPRINT =================

const updateSprintService = async (
  sprintId,
  data,
  userId
) => {
  const sprint = await Sprint.findById(sprintId);

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  if (sprint.createdBy.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only sprint creator can update sprint"
    );
  }

  Object.assign(sprint, data);

  await sprint.save();

  return sprint;
};

// ================= START SPRINT =================

const startSprintService = async (
  sprintId,
  userId
) => {
  const sprint = await Sprint.findById(sprintId);

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  if (sprint.createdBy.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only sprint creator can start sprint"
    );
  }

  const activeSprint = await Sprint.findOne({
    project: sprint.project,
    status: "ACTIVE",
    _id: { $ne: sprintId },
  });

  if (activeSprint) {
    throw new ApiError(
      400,
      "Another sprint is already active."
    );
  }

  sprint.status = "ACTIVE";

  await sprint.save();

  return sprint;
};

// ================= COMPLETE SPRINT =================

const completeSprintService = async (
  sprintId,
  userId
) => {
  const sprint = await Sprint.findById(sprintId);

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  if (sprint.createdBy.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only sprint creator can complete sprint"
    );
  }

  sprint.status = "COMPLETED";

  await sprint.save();

  return sprint;
};

// ================= ADD TASKS =================

const addTasksToSprintService = async (
  sprintId,
  taskIds
) => {
  const sprint = await Sprint.findById(sprintId);

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  const tasks = await Task.find({
    _id: { $in: taskIds },
  });

  if (tasks.length !== taskIds.length) {
    throw new ApiError(
      404,
      "One or more tasks not found"
    );
  }

  for (const task of tasks) {
    task.sprint = sprint._id;
    await task.save();
  }

  sprint.tasks = [
    ...new Set([
      ...sprint.tasks.map((id) => id.toString()),
      ...taskIds.map((id) => id.toString()),
    ]),
  ];

  await sprint.save();

  return getSprintByIdService(sprintId);
};

// ================= REMOVE TASK =================

const removeTaskFromSprintService = async (
  sprintId,
  taskId
) => {
  const sprint = await Sprint.findById(sprintId);

  if (!sprint) {
    throw new ApiError(404, "Sprint not found");
  }

  sprint.tasks = sprint.tasks.filter(
    (id) => id.toString() !== taskId
  );

  await sprint.save();

  await Task.findByIdAndUpdate(taskId, {
    sprint: null,
  });

  return {
    message: "Task removed from sprint successfully",
  };
};

module.exports = {
  createSprintService,
  getProjectSprintsService,
  getSprintByIdService,
  updateSprintService,
  startSprintService,
  completeSprintService,
  addTasksToSprintService,
  removeTaskFromSprintService,
};
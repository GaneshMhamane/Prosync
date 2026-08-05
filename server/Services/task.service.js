const Task = require("../models/Task");
const Project = require("../models/Project");
const ApiError = require("../utils/ApiError");


// ================= CREATE TASK =================

const createTaskService = async (taskData, userId) => {
  const {
    title,
    description,
    project,
    status,
    priority,
    assignee,
    dueDate,
    labels,
    estimatedHours,
    actualHours,
  } = taskData;

  if (!title) {
    throw new ApiError(400, "Task title is required");
  }

  if (!project) {
    throw new ApiError(400, "Project is required");
  }

  const existingProject = await Project.findById(project);

  if (!existingProject || existingProject.isArchived) {
    throw new ApiError(404, "Project not found");
  }

  const member = existingProject.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!member) {
    throw new ApiError(
      403,
      "Only project members can create tasks"
    );
  }

  const task = await Task.create({
    title,
    description,
    project,
    workspace: existingProject.workspace,
    creator: userId,
    assignee,
    status,
    priority,
    dueDate,
    labels,
    estimatedHours,
    actualHours,
  });

  const populatedTask = await Task.findById(task._id)
    .populate("creator", "firstName lastName email")
    .populate("assignee", "firstName lastName email")
    .populate("project", "name")
    .populate("workspace", "name");

  // Socket Event
  //const io = getIO();

  return populatedTask;
};

// ================= GET MY TASKS =================

const getTasksService = async (userId) => {
  return await Task.find({
    isArchived: false,
    $or: [{ creator: userId }, { assignee: userId }],
  })
    .populate("creator", "firstName lastName email")
    .populate("assignee", "firstName lastName email")
    .populate("project", "name")
    .populate("workspace", "name");
};

// ================= GET TASK BY ID =================

const getTaskByIdService = async (taskId) => {
  const task = await Task.findById(taskId)
    .populate("creator", "firstName lastName email")
    .populate("assignee", "firstName lastName email")
    .populate("project", "name")
    .populate("workspace", "name");

  if (!task || task.isArchived) {
    throw new ApiError(404, "Task not found");
  }

  return task;
};
// ================= UPDATE TASK =================

const updateTaskService = async (taskId, data, userId) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new ApiError(404, "Task not found");
  }

  if (task.creator.toString() !== userId.toString()) {
    throw new ApiError(403, "Only creator can update task");
  }

  Object.assign(task, data);

  await task.save();

  const updatedTask = await Task.findById(taskId)
    .populate("creator", "firstName lastName email")
    .populate("assignee", "firstName lastName email")
    .populate("project", "name")
    .populate("workspace", "name");

  // Socket Event
  return updatedTask;
};

// ================= ARCHIVE TASK =================

const archiveTaskService = async (taskId, userId) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new ApiError(404, "Task not found");
  }

  if (task.creator.toString() !== userId.toString()) {
    throw new ApiError(403, "Only creator can archive task");
  }

  task.isArchived = true;

  await task.save();

  // Socket Event
  

  return task;
};

module.exports = {
  createTaskService,
  getTasksService,
  getTaskByIdService,
  updateTaskService,
  archiveTaskService,
};
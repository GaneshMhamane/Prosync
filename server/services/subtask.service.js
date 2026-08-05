const Subtask = require("../models/Subtask");
const Task = require("../models/Task");

// Create Subtask
const createSubtaskService = async (taskId, userId, data) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new Error("Parent task not found");
  }

  const subtask = await Subtask.create({
    parentTask: taskId,
    creator: userId,
    title: data.title,
    description: data.description,
    assignee: data.assignee,
    priority: data.priority,
    dueDate: data.dueDate,
  });

  return subtask;
};

// Get Subtasks
const getSubtasksService = async (taskId) => {
  return await Subtask.find({
    parentTask: taskId,
    isArchived: false,
  })
    .populate("assignee", "firstName lastName email")
    .sort({ createdAt: -1 });
};

// Update Subtask
const updateSubtaskService = async (subtaskId, data) => {
  const subtask = await Subtask.findOne({
    _id: subtaskId,
    isArchived: false,
  });

  if (!subtask) {
    throw new Error("Subtask not found");
  }

  Object.assign(subtask, data);

  await subtask.save();

  return subtask;
};

// Soft Delete Subtask
const deleteSubtaskService = async (subtaskId) => {
  const subtask = await Subtask.findOne({
    _id: subtaskId,
    isArchived: false,
  });

  if (!subtask) {
    throw new Error("Subtask not found");
  }

  subtask.isArchived = true;

  await subtask.save();

  return;
};

// Change Status
const updateSubtaskStatusService = async (
  subtaskId,
  status
) => {
  const subtask = await Subtask.findOne({
    _id: subtaskId,
    isArchived: false,
  });

  if (!subtask) {
    throw new Error("Subtask not found");
  }

  subtask.status = status;

  await subtask.save();

  return subtask;
};

// Parent Progress
const getTaskProgressService = async (taskId) => {
  const subtasks = await Subtask.find({
    parentTask: taskId,
    isArchived: false,
  });

  if (!subtasks.length) {
    return 0;
  }

  const completed = subtasks.filter(
    (s) => s.status === "Done"
  ).length;

  return Math.round(
    (completed / subtasks.length) * 100
  );
};

module.exports = {
  createSubtaskService,
  getSubtasksService,
  updateSubtaskService,
  deleteSubtaskService,
  updateSubtaskStatusService,
  getTaskProgressService,
};
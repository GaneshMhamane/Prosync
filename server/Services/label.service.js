const Label = require("../models/Label");

// Create Label
const createLabelService = async (userId, data) => {
  const label = await Label.create({
    name: data.name,
    color: data.color,
    workspace: data.workspace,
    createdBy: userId,
  });

  return label;
};

// Get Labels
const getLabelsService = async (workspaceId) => {
  return await Label.find({
    workspace: workspaceId,
    isArchived: false,
  }).sort({ createdAt: -1 });
};

const Task = require("../models/Task");

// Update Label
const updateLabelService = async (labelId, data) => {
  const label = await Label.findOne({
    _id: labelId,
    isArchived: false,
  });

  if (!label) {
    throw new Error("Label not found");
  }

  Object.assign(label, data);

  await label.save();

  return label;
};

// Delete Label
const deleteLabelService = async (labelId) => {
  const label = await Label.findOne({
    _id: labelId,
    isArchived: false,
  });

  if (!label) {
    throw new Error("Label not found");
  }

  label.isArchived = true;

  await label.save();
};

// Assign Label to Task
const assignLabelToTaskService = async (taskId, labelId) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new Error("Task not found");
  }

  if (!task.labels.includes(labelId)) {
    task.labels.push(labelId);
  }

  await task.save();

  return task.populate("labels");
};

// Remove Label
const removeLabelFromTaskService = async (taskId, labelId) => {
  const task = await Task.findById(taskId);

  if (!task || task.isArchived) {
    throw new Error("Task not found");
  }

  task.labels = task.labels.filter(
    (id) => id.toString() !== labelId
  );

  await task.save();

  return task.populate("labels");
};
module.exports = {
  createLabelService,
  getLabelsService,
  updateLabelService,
  deleteLabelService,
  assignLabelToTaskService,
  removeLabelFromTaskService,
};
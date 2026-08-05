const {
  updateSubtaskService,
  deleteSubtaskService,
  updateSubtaskStatusService,
  getTaskProgressService,
} = require("../services/subtask.service");
// Create
const createSubtask = async (req, res, next) => {
  try {
    const subtask = await createSubtaskService(
      req.params.taskId,
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Subtask created successfully",
      subtask,
    });
  } catch (err) {
    next(err);
  }
};

// Get
const getSubtasks = async (req, res, next) => {
  try {
    const subtasks = await getSubtasksService(req.params.taskId);

    res.json({
      success: true,
      count: subtasks.length,
      subtasks,
    });
  } catch (err) {
    next(err);
  }
};
// Update
const updateSubtask = async (req, res, next) => {
  try {
    const subtask = await updateSubtaskService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Subtask updated successfully",
      subtask,
    });
  } catch (err) {
    next(err);
  }
};

// Delete
const deleteSubtask = async (req, res, next) => {
  try {
    await deleteSubtaskService(req.params.id);

    res.json({
      success: true,
      message: "Subtask deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// Change Status
const updateSubtaskStatus = async (req, res, next) => {
  try {
    const subtask = await updateSubtaskStatusService(
      req.params.id,
      req.body.status
    );

    res.json({
      success: true,
      message: "Status updated successfully",
      subtask,
    });
  } catch (err) {
    next(err);
  }
};

// Parent Progress
const getTaskProgress = async (req, res, next) => {
  try {
    const progress = await getTaskProgressService(
      req.params.taskId
    );

    res.json({
      success: true,
      progress,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createSubtask,
  getSubtasks,
  updateSubtask,
  deleteSubtask,
  updateSubtaskStatus,
  getTaskProgress,
};
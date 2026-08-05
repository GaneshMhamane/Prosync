const {
  createLabelService,
  getLabelsService,
  updateLabelService,
  deleteLabelService,
  assignLabelToTaskService,
  removeLabelFromTaskService,
} = require("../services/label.service");

const createLabel = async (req, res, next) => {
  try {
    const label = await createLabelService(
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Label created successfully",
      label,
    });
  } catch (err) {
    next(err);
  }
};

const getLabels = async (req, res, next) => {
  try {
    const labels = await getLabelsService(
      req.params.workspaceId
    );

    res.json({
      success: true,
      count: labels.length,
      labels,
    });
  } catch (err) {
    next(err);
  }
};
// Update Label
const updateLabel = async (req, res, next) => {
  try {
    const label = await updateLabelService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Label updated successfully",
      label,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Label
const deleteLabel = async (req, res, next) => {
  try {
    await deleteLabelService(req.params.id);

    res.json({
      success: true,
      message: "Label deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// Assign Label
const assignLabel = async (req, res, next) => {
  try {
    const task = await assignLabelToTaskService(
      req.params.taskId,
      req.body.labelId
    );

    res.json({
      success: true,
      message: "Label assigned successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
};

// Remove Label
const removeLabel = async (req, res, next) => {
  try {
    const task = await removeLabelFromTaskService(
      req.params.taskId,
      req.params.labelId
    );

    res.json({
      success: true,
      message: "Label removed successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createLabel,
  getLabels,
  updateLabel,
  deleteLabel,
  assignLabel,
  removeLabel,
};
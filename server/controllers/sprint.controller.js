const asyncHandler = require("express-async-handler");
const {
  createSprintService,
  getProjectSprintsService,
  getSprintByIdService,
  updateSprintService,
  startSprintService,
  completeSprintService,
  addTasksToSprintService,
  removeTaskFromSprintService,
} = require("../services/sprint.service");

// ================= CREATE SPRINT =================

const createSprint = asyncHandler(async (req, res) => {
  const sprint = await createSprintService(
    req.body,
    req.user._id
  );

  res.status(201).json({
    success: true,
    message: "Sprint created successfully",
    sprint,
  });
});

// ================= GET PROJECT SPRINTS =================

const getProjectSprints = asyncHandler(async (req, res) => {
  const sprints = await getProjectSprintsService(
    req.params.projectId
  );

  res.status(200).json({
    success: true,
    count: sprints.length,
    sprints,
  });
});

// ================= GET SPRINT BY ID =================

const getSprintById = asyncHandler(async (req, res) => {
  const sprint = await getSprintByIdService(
    req.params.sprintId
  );

  res.status(200).json({
    success: true,
    sprint,
  });
});

// ================= UPDATE SPRINT =================

const updateSprint = asyncHandler(async (req, res) => {
  const sprint = await updateSprintService(
    req.params.sprintId,
    req.body,
    req.user._id
  );

  res.status(200).json({
    success: true,
    message: "Sprint updated successfully",
    sprint,
  });
});

// ================= START SPRINT =================

const startSprint = asyncHandler(async (req, res) => {
  const sprint = await startSprintService(
    req.params.sprintId,
    req.user._id
  );

  res.status(200).json({
    success: true,
    message: "Sprint started successfully",
    sprint,
  });
});

// ================= COMPLETE SPRINT =================

const completeSprint = asyncHandler(async (req, res) => {
  const sprint = await completeSprintService(
    req.params.sprintId,
    req.user._id
  );

  res.status(200).json({
    success: true,
    message: "Sprint completed successfully",
    sprint,
  });
});

// ================= ADD TASKS TO SPRINT =================

const addTasksToSprint = asyncHandler(async (req, res) => {
  const { taskIds } = req.body;

  if (!Array.isArray(taskIds) || taskIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: "taskIds must be a non-empty array",
    });
  }

  const sprint = await addTasksToSprintService(
    req.params.sprintId,
    taskIds
  );

  res.status(200).json({
    success: true,
    message: "Tasks added to sprint successfully",
    sprint,
  });
});

// ================= REMOVE TASK FROM SPRINT =================

const removeTaskFromSprint = asyncHandler(async (req, res) => {
  const result = await removeTaskFromSprintService(
    req.params.sprintId,
    req.params.taskId
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});

module.exports = {
  createSprint,
  getProjectSprints,
  getSprintById,
  updateSprint,
  startSprint,
  completeSprint,
  addTasksToSprint,
  removeTaskFromSprint,
};
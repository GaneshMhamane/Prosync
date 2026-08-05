const Automation = require("../models/Automation");
const Workspace = require("../models/Workspace");
const Project = require("../models/Project");
const ApiError = require("../utils/ApiError");

// ================= CREATE AUTOMATION =================

const createAutomationService = async (data, userId) => {
  const {
    name,
    description,
    workspace,
    project,
    trigger,
    actions,
  } = data;

  const workspaceExists = await Workspace.findById(workspace);

  if (!workspaceExists) {
    throw new ApiError(404, "Workspace not found");
  }

  if (project) {
    const projectExists = await Project.findById(project);

    if (!projectExists) {
      throw new ApiError(404, "Project not found");
    }
  }

  const automation = await Automation.create({
    name,
    description,
    workspace,
    project: project || null,
    trigger,
    actions,
    createdBy: userId,
  });

  return Automation.findById(automation._id)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName");
};

// ================= GET WORKSPACE AUTOMATIONS =================

const getWorkspaceAutomationsService = async (workspaceId) => {
  return Automation.find({
    workspace: workspaceId,
  })
    .populate("createdBy", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= GET AUTOMATION =================

const getAutomationByIdService = async (automationId) => {
  const automation = await Automation.findById(automationId)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName");

  if (!automation) {
    throw new ApiError(404, "Automation not found");
  }

  return automation;
};

// ================= UPDATE AUTOMATION =================

const updateAutomationService = async (
  automationId,
  data
) => {
  const automation = await Automation.findById(automationId);

  if (!automation) {
    throw new ApiError(404, "Automation not found");
  }

  Object.assign(automation, data);

  await automation.save();

  return automation;
};

// ================= DELETE AUTOMATION =================

const deleteAutomationService = async (automationId) => {
  const automation = await Automation.findById(automationId);

  if (!automation) {
    throw new ApiError(404, "Automation not found");
  }

  await automation.deleteOne();

  return {
    message: "Automation deleted successfully",
  };
};

// ================= ENABLE / DISABLE =================

const toggleAutomationService = async (automationId) => {
  const automation = await Automation.findById(automationId);

  if (!automation) {
    throw new ApiError(404, "Automation not found");
  }

  automation.isEnabled = !automation.isEnabled;

  await automation.save();

  return automation;
};

module.exports = {
  createAutomationService,
  getWorkspaceAutomationsService,
  getAutomationByIdService,
  updateAutomationService,
  deleteAutomationService,
  toggleAutomationService,
};
const AuditLog = require("../models/AuditLog");
const Workspace = require("../models/Workspace");
const Project = require("../models/Project");
const Organization = require("../models/Organization");
const ApiError = require("../utils/ApiError");

// ================= CREATE AUDIT LOG =================

const createAuditLogService = async (data) => {
  const auditLog = await AuditLog.create(data);

  return AuditLog.findById(auditLog._id)
    .populate("user", "firstName lastName email")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("organization", "name")
    .populate("task", "title");
};

// ================= GET WORKSPACE LOGS =================

const getWorkspaceAuditLogsService = async (
  workspaceId,
  page = 1,
  limit = 20
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  const skip = (page - 1) * limit;

  const logs = await AuditLog.find({
    workspace: workspaceId,
  })
    .populate("user", "firstName lastName")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await AuditLog.countDocuments({
    workspace: workspaceId,
  });

  return {
    logs,
    page,
    totalPages: Math.ceil(total / limit),
    total,
  };
};

// ================= GET USER LOGS =================

const getUserAuditLogsService = async (
  userId,
  page = 1,
  limit = 20
) => {
  const skip = (page - 1) * limit;

  const logs = await AuditLog.find({
    user: userId,
  })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await AuditLog.countDocuments({
    user: userId,
  });

  return {
    logs,
    page,
    totalPages: Math.ceil(total / limit),
    total,
  };
};

// ================= GET PROJECT LOGS =================

const getProjectAuditLogsService = async (
  projectId
) => {
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  return AuditLog.find({
    project: projectId,
  })
    .populate("user", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= GET ORGANIZATION LOGS =================

const getOrganizationAuditLogsService = async (
  organizationId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  return AuditLog.find({
    organization: organizationId,
  })
    .populate("user", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= FILTER BY ACTION =================

const filterAuditLogsByActionService = async (
  workspaceId,
  action
) => {
  return AuditLog.find({
    workspace: workspaceId,
    action,
  })
    .populate("user", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= FILTER BY DATE =================

const filterAuditLogsByDateService = async (
  workspaceId,
  startDate,
  endDate
) => {
  return AuditLog.find({
    workspace: workspaceId,
    createdAt: {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    },
  })
    .populate("user", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= DELETE OLD LOGS =================

const deleteOldAuditLogsService = async (
  days = 90
) => {
  const cutoff = new Date();

  cutoff.setDate(cutoff.getDate() - days);

  const result = await AuditLog.deleteMany({
    createdAt: {
      $lt: cutoff,
    },
  });

  return {
    message: `${result.deletedCount} audit logs deleted`,
  };
};

module.exports = {
  createAuditLogService,
  getWorkspaceAuditLogsService,
  getUserAuditLogsService,
  getProjectAuditLogsService,
  getOrganizationAuditLogsService,
  filterAuditLogsByActionService,
  filterAuditLogsByDateService,
  deleteOldAuditLogsService,
};
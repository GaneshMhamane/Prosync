const {
  createAuditLogService,
  getWorkspaceAuditLogsService,
  getUserAuditLogsService,
  getProjectAuditLogsService,
  getOrganizationAuditLogsService,
  filterAuditLogsByActionService,
  filterAuditLogsByDateService,
  deleteOldAuditLogsService,
} = require("../services/audit.service");

// ================= CREATE AUDIT LOG =================

const createAuditLog = async (req, res, next) => {
  try {
    const auditLog = await createAuditLogService(req.body);

    res.status(201).json({
      success: true,
      message: "Audit log created successfully",
      auditLog,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WORKSPACE LOGS =================

const getWorkspaceAuditLogs = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const result = await getWorkspaceAuditLogsService(
      req.params.workspaceId,
      page,
      limit
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET USER LOGS =================

const getUserAuditLogs = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const result = await getUserAuditLogsService(
      req.params.userId,
      page,
      limit
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET PROJECT LOGS =================

const getProjectAuditLogs = async (req, res, next) => {
  try {
    const logs = await getProjectAuditLogsService(
      req.params.projectId
    );

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ORGANIZATION LOGS =================

const getOrganizationAuditLogs = async (req, res, next) => {
  try {
    const logs = await getOrganizationAuditLogsService(
      req.params.organizationId
    );

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// ================= FILTER BY ACTION =================

const filterAuditLogsByAction = async (req, res, next) => {
  try {
    const logs = await filterAuditLogsByActionService(
      req.params.workspaceId,
      req.query.action
    );

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// ================= FILTER BY DATE =================

const filterAuditLogsByDate = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const logs = await filterAuditLogsByDateService(
      req.params.workspaceId,
      startDate,
      endDate
    );

    res.status(200).json({
      success: true,
      count: logs.length,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE OLD LOGS =================

const deleteOldAuditLogs = async (req, res, next) => {
  try {
    const days = Number(req.query.days) || 90;

    const result = await deleteOldAuditLogsService(days);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAuditLog,
  getWorkspaceAuditLogs,
  getUserAuditLogs,
  getProjectAuditLogs,
  getOrganizationAuditLogs,
  filterAuditLogsByAction,
  filterAuditLogsByDate,
  deleteOldAuditLogs,
};
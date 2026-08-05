const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createAuditLog,
  getWorkspaceAuditLogs,
  getUserAuditLogs,
  getProjectAuditLogs,
  getOrganizationAuditLogs,
  filterAuditLogsByAction,
  filterAuditLogsByDate,
  deleteOldAuditLogs,
} = require("../controllers/audit.controller");

/**
 * @swagger
 * tags:
 *   name: Audit Logs
 *   description: Audit logging and activity tracking APIs
 */

/**
 * @swagger
 * /api/audit:
 *   post:
 *     summary: Create an audit log
 *     description: Creates a new audit log entry.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - action
 *               - entityType
 *               - entityId
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               organizationId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *               projectId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd3
 *               action:
 *                 type: string
 *                 example: CREATE
 *               entityType:
 *                 type: string
 *                 example: Task
 *               entityId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd4
 *               description:
 *                 type: string
 *                 example: User created a new task.
 *     responses:
 *       201:
 *         description: Audit log created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createAuditLog);

/**
 * @swagger
 * /api/audit/workspace/{workspaceId}:
 *   get:
 *     summary: Get workspace audit logs
 *     description: Returns all audit logs for a workspace.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *     responses:
 *       200:
 *         description: Workspace audit logs retrieved successfully
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getWorkspaceAuditLogs
);

/**
 * @swagger
 * /api/audit/user/{userId}:
 *   get:
 *     summary: Get user audit logs
 *     description: Returns audit logs for a specific user.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User audit logs retrieved successfully
 */
router.get(
  "/user/:userId",
  protect,
  getUserAuditLogs
);

/**
 * @swagger
 * /api/audit/project/{projectId}:
 *   get:
 *     summary: Get project audit logs
 *     description: Returns audit logs for a project.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     responses:
 *       200:
 *         description: Project audit logs retrieved successfully
 */
router.get(
  "/project/:projectId",
  protect,
  getProjectAuditLogs
);

/**
 * @swagger
 * /api/audit/organization/{organizationId}:
 *   get:
 *     summary: Get organization audit logs
 *     description: Returns audit logs for an organization.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization ID
 *     responses:
 *       200:
 *         description: Organization audit logs retrieved successfully
 */
router.get(
  "/organization/:organizationId",
  protect,
  getOrganizationAuditLogs
);

/**
 * @swagger
 * /api/audit/workspace/{workspaceId}/action:
 *   get:
 *     summary: Filter audit logs by action
 *     description: Returns workspace audit logs filtered by action type.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: action
 *         required: true
 *         schema:
 *           type: string
 *           example: CREATE
 *         description: Action to filter by
 *     responses:
 *       200:
 *         description: Filtered audit logs retrieved successfully
 */
router.get(
  "/workspace/:workspaceId/action",
  protect,
  filterAuditLogsByAction
);

/**
 * @swagger
 * /api/audit/workspace/{workspaceId}/date:
 *   get:
 *     summary: Filter audit logs by date
 *     description: Returns workspace audit logs within a specified date range.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Audit logs filtered by date successfully
 */
router.get(
  "/workspace/:workspaceId/date",
  protect,
  filterAuditLogsByDate
);

/**
 * @swagger
 * /api/audit/cleanup:
 *   delete:
 *     summary: Delete old audit logs
 *     description: Deletes audit logs older than the specified number of days.
 *     tags: [Audit Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: days
 *         required: true
 *         schema:
 *           type: integer
 *           example: 90
 *         description: Delete logs older than this many days
 *     responses:
 *       200:
 *         description: Old audit logs deleted successfully
 *       400:
 *         description: Invalid days parameter
 */
router.delete(
  "/cleanup",
  protect,
  deleteOldAuditLogs
);

module.exports = router;
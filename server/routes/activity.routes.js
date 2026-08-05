const express = require("express");

const protect = require("../middleware/auth.middleware");

const {
  getWorkspaceActivities,
  getProjectActivities,
  getTaskActivities,
} = require("../controllers/activity.controller");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Activity Logs
 *   description: Activity Log Management APIs
 */

/**
 * @swagger
 * /api/activity/workspace/{workspaceId}:
 *   get:
 *     summary: Get all activities of a workspace
 *     tags: [Activity Logs]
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
 *         description: Workspace activity logs retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getWorkspaceActivities
);

/**
 * @swagger
 * /api/activity/project/{projectId}:
 *   get:
 *     summary: Get all activities of a project
 *     tags: [Activity Logs]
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
 *         description: Project activity logs retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
router.get(
  "/project/:projectId",
  protect,
  getProjectActivities
);

/**
 * @swagger
 * /api/activity/task/{taskId}:
 *   get:
 *     summary: Get all activities of a task
 *     tags: [Activity Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task activity logs retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.get(
  "/task/:taskId",
  protect,
  getTaskActivities
);

module.exports = router;
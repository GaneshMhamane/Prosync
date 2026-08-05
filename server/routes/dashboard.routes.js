const express = require("express");

const {
  getDashboardOverview,
  getTasksByStatus,
  getTasksByPriority,
  getOverdueTasks,
  getProgress,
} = require("../controllers/dashboard.controller");

const protect = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard Analytics & Statistics APIs
 */

/**
 * @swagger
 * /api/dashboard/overview:
 *   get:
 *     summary: Get dashboard overview
 *     description: Returns overall dashboard statistics including projects, tasks, completed tasks, pending tasks, and team information.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard overview retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/overview", protect, getDashboardOverview);

/**
 * @swagger
 * /api/dashboard/tasks-by-status:
 *   get:
 *     summary: Get task statistics grouped by status
 *     description: Returns the total number of tasks grouped by their current status.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task status statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/tasks-by-status", protect, getTasksByStatus);

/**
 * @swagger
 * /api/dashboard/tasks-by-priority:
 *   get:
 *     summary: Get task statistics grouped by priority
 *     description: Returns the total number of tasks grouped by priority levels.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task priority statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/tasks-by-priority", protect, getTasksByPriority);

/**
 * @swagger
 * /api/dashboard/overdue:
 *   get:
 *     summary: Get overdue tasks
 *     description: Returns all tasks whose due date has passed and are not completed.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Overdue tasks retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/overdue", protect, getOverdueTasks);

/**
 * @swagger
 * /api/dashboard/progress:
 *   get:
 *     summary: Get overall project progress
 *     description: Returns completion percentage and progress analytics for projects and tasks.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Progress statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/progress", protect, getProgress);

module.exports = router;
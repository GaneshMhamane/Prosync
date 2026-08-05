const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createSprint,
  getProjectSprints,
  getSprintById,
  updateSprint,
  startSprint,
  completeSprint,
  addTasksToSprint,
  removeTaskFromSprint,
} = require("../controllers/sprint.controller");

/**
 * @swagger
 * tags:
 *   name: Sprints
 *   description: Agile Sprint Management APIs
 */

/**
 * @swagger
 * /api/sprints:
 *   post:
 *     summary: Create a sprint
 *     description: Creates a new sprint for a project.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - projectId
 *               - name
 *               - startDate
 *               - endDate
 *             properties:
 *               projectId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               name:
 *                 type: string
 *                 example: Sprint 1
 *               goal:
 *                 type: string
 *                 example: Complete authentication and workspace modules
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Sprint created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createSprint);

/**
 * @swagger
 * /api/sprints/project/{projectId}:
 *   get:
 *     summary: Get project sprints
 *     description: Returns all sprints belonging to a project.
 *     tags: [Sprints]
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
 *         description: Project sprints retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
router.get(
  "/project/:projectId",
  protect,
  getProjectSprints
);

/**
 * @swagger
 * /api/sprints/{sprintId}:
 *   get:
 *     summary: Get sprint details
 *     description: Returns details of a specific sprint.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     responses:
 *       200:
 *         description: Sprint details retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint not found
 */
router.get("/:sprintId", protect, getSprintById);

/**
 * @swagger
 * /api/sprints/{sprintId}:
 *   put:
 *     summary: Update sprint
 *     description: Updates sprint information.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               goal:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Sprint updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint not found
 */
router.put("/:sprintId", protect, updateSprint);

/**
 * @swagger
 * /api/sprints/{sprintId}/start:
 *   patch:
 *     summary: Start a sprint
 *     description: Changes the sprint status to Active.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     responses:
 *       200:
 *         description: Sprint started successfully
 *       400:
 *         description: Sprint cannot be started
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint not found
 */
router.patch(
  "/:sprintId/start",
  protect,
  startSprint
);

/**
 * @swagger
 * /api/sprints/{sprintId}/complete:
 *   patch:
 *     summary: Complete a sprint
 *     description: Marks the sprint as completed.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     responses:
 *       200:
 *         description: Sprint completed successfully
 *       400:
 *         description: Sprint cannot be completed
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint not found
 */
router.patch(
  "/:sprintId/complete",
  protect,
  completeSprint
);

/**
 * @swagger
 * /api/sprints/{sprintId}/tasks:
 *   post:
 *     summary: Add tasks to a sprint
 *     description: Adds one or more tasks to the specified sprint.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskIds
 *             properties:
 *               taskIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - 689b7c1f9b123456789abcd2
 *                   - 689b7c1f9b123456789abcd3
 *     responses:
 *       200:
 *         description: Tasks added successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint or task not found
 */
router.post(
  "/:sprintId/tasks",
  protect,
  addTasksToSprint
);

/**
 * @swagger
 * /api/sprints/{sprintId}/tasks/{taskId}:
 *   delete:
 *     summary: Remove a task from a sprint
 *     description: Removes a task from the specified sprint.
 *     tags: [Sprints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task removed successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Sprint or task not found
 */
router.delete(
  "/:sprintId/tasks/:taskId",
  protect,
  removeTaskFromSprint
);

module.exports = router;
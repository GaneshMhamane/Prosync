const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  generateDescription,
  generateSubtasks,
  generateSummary,
  generatePriority,
  generateEstimate,
  generateSprintPlan,
  generateBugAnalysis,
  getAIHistory,
  deleteAIHistory,
} = require("../controllers/ai.controller");

/**
 * @swagger
 * tags:
 *   name: AI Assistant
 *   description: AI-powered task generation, planning, estimation, and analysis APIs
 */

/**
 * @swagger
 * /api/ai/description:
 *   post:
 *     summary: Generate task description
 *     description: Uses AI to generate a detailed task description from a short prompt.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - prompt
 *             properties:
 *               prompt:
 *                 type: string
 *                 example: Build JWT authentication for the backend.
 *     responses:
 *       200:
 *         description: Description generated successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/description",
  protect,
  generateDescription
);

/**
 * @swagger
 * /api/ai/subtasks:
 *   post:
 *     summary: Generate subtasks
 *     description: Uses AI to break a task into smaller actionable subtasks.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - task
 *             properties:
 *               task:
 *                 type: string
 *                 example: Build project management authentication module.
 *     responses:
 *       200:
 *         description: Subtasks generated successfully
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/subtasks",
  protect,
  generateSubtasks
);

/**
 * @swagger
 * /api/ai/summary:
 *   post:
 *     summary: Generate AI summary
 *     description: Summarizes long text into concise points.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Long project documentation...
 *     responses:
 *       200:
 *         description: Summary generated successfully
 */
router.post(
  "/summary",
  protect,
  generateSummary
);

/**
 * @swagger
 * /api/ai/priority:
 *   post:
 *     summary: Recommend task priority
 *     description: AI recommends task priority based on task details.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - task
 *             properties:
 *               task:
 *                 type: string
 *                 example: Fix production payment failure.
 *     responses:
 *       200:
 *         description: Priority recommendation generated
 */
router.post(
  "/priority",
  protect,
  generatePriority
);

/**
 * @swagger
 * /api/ai/estimate:
 *   post:
 *     summary: Generate time estimate
 *     description: AI estimates the time required to complete a task.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - task
 *             properties:
 *               task:
 *                 type: string
 *                 example: Implement notification system.
 *     responses:
 *       200:
 *         description: Time estimate generated successfully
 */
router.post(
  "/estimate",
  protect,
  generateEstimate
);

/**
 * @swagger
 * /api/ai/sprint-plan:
 *   post:
 *     summary: Generate sprint plan
 *     description: AI creates a sprint plan based on project goals and backlog.
 *     tags: [AI Assistant]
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
 *             properties:
 *               projectId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               sprintGoal:
 *                 type: string
 *                 example: Complete backend authentication.
 *     responses:
 *       200:
 *         description: Sprint plan generated successfully
 */
router.post(
  "/sprint-plan",
  protect,
  generateSprintPlan
);

/**
 * @swagger
 * /api/ai/bug-analysis:
 *   post:
 *     summary: Analyze bug
 *     description: AI analyzes a bug report and suggests possible root causes and solutions.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bugDescription
 *             properties:
 *               bugDescription:
 *                 type: string
 *                 example: Login API returns HTTP 500 after deployment.
 *     responses:
 *       200:
 *         description: Bug analysis generated successfully
 */
router.post(
  "/bug-analysis",
  protect,
  generateBugAnalysis
);

/**
 * @swagger
 * /api/ai/history/{workspaceId}:
 *   get:
 *     summary: Get AI history
 *     description: Returns AI generation history for a workspace.
 *     tags: [AI Assistant]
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
 *         description: AI history retrieved successfully
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/history/:workspaceId",
  protect,
  getAIHistory
);

/**
 * @swagger
 * /api/ai/{id}:
 *   delete:
 *     summary: Delete AI history
 *     description: Deletes a single AI history record.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: AI History ID
 *     responses:
 *       200:
 *         description: AI history deleted successfully
 *       404:
 *         description: History record not found
 */
router.delete(
  "/:id",
  protect,
  deleteAIHistory
);

module.exports = router;
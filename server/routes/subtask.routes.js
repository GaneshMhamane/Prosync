const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createSubtask,
  getSubtasks,
  updateSubtask,
  deleteSubtask,
  updateSubtaskStatus,
  getTaskProgress,
} = require("../controllers/subtask.controller");

/**
 * @swagger
 * tags:
 *   name: Subtasks
 *   description: Subtask Management APIs
 */

/**
 * @swagger
 * /api/subtasks/{taskId}:
 *   post:
 *     summary: Create a subtask
 *     description: Create a new subtask under a specific task.
 *     tags: [Subtasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: Parent Task ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Design Login UI
 *               description:
 *                 type: string
 *                 example: Complete the wireframe for login page.
 *               assignee:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Subtask created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.post("/:taskId", protect, createSubtask);

/**
 * @swagger
 * /api/subtasks/{taskId}:
 *   get:
 *     summary: Get all subtasks of a task
 *     description: Returns all subtasks associated with the specified task.
 *     tags: [Subtasks]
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
 *         description: List of subtasks retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.get("/:taskId", protect, getSubtasks);

/**
 * @swagger
 * /api/subtasks/{id}:
 *   put:
 *     summary: Update a subtask
 *     description: Update the details of an existing subtask.
 *     tags: [Subtasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Subtask ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               dueDate:
 *                 type: string
 *                 format: date
 *               assignee:
 *                 type: string
 *     responses:
 *       200:
 *         description: Subtask updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Subtask not found
 */
router.put("/:id", protect, updateSubtask);

/**
 * @swagger
 * /api/subtasks/{id}:
 *   delete:
 *     summary: Delete a subtask
 *     description: Permanently delete a subtask.
 *     tags: [Subtasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Subtask ID
 *     responses:
 *       200:
 *         description: Subtask deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Subtask not found
 */
router.delete("/:id", protect, deleteSubtask);

/**
 * @swagger
 * /api/subtasks/{id}/status:
 *   patch:
 *     summary: Update subtask status
 *     description: Change the status or completion state of a subtask.
 *     tags: [Subtasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Subtask ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 example: Completed
 *     responses:
 *       200:
 *         description: Subtask status updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Subtask not found
 */
router.patch("/:id/status", protect, updateSubtaskStatus);

/**
 * @swagger
 * /api/subtasks/progress/{taskId}:
 *   get:
 *     summary: Get task progress based on subtasks
 *     description: Returns the completion percentage of a task calculated from its subtasks.
 *     tags: [Subtasks]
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
 *         description: Task progress retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.get(
  "/progress/:taskId",
  protect,
  getTaskProgress
);

module.exports = router;
const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createBoard,
  getProjectBoards,
  getBoardById,
  updateBoard,
  deleteBoard,
  getBoardTasks,
  moveTask,
  bulkMoveTasks,
  getBoardStats,
} = require("../controllers/board.controller");

/**
 * @swagger
 * tags:
 *   name: Boards
 *   description: Kanban Board Management APIs
 */

/**
 * @swagger
 * /api/boards:
 *   post:
 *     summary: Create a board
 *     description: Create a new Kanban board for a project.
 *     tags: [Boards]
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
 *             properties:
 *               projectId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               name:
 *                 type: string
 *                 example: Development Board
 *               description:
 *                 type: string
 *                 example: Main Kanban board for the development team.
 *     responses:
 *       201:
 *         description: Board created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createBoard);

/**
 * @swagger
 * /api/boards/project/{projectId}:
 *   get:
 *     summary: Get project boards
 *     description: Returns all boards belonging to a project.
 *     tags: [Boards]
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
 *         description: Boards retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
router.get("/project/:projectId", protect, getProjectBoards);

/**
 * @swagger
 * /api/boards/{boardId}:
 *   get:
 *     summary: Get board details
 *     description: Returns details of a specific board.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Board ID
 *     responses:
 *       200:
 *         description: Board retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Board not found
 */
router.get("/:boardId", protect, getBoardById);

/**
 * @swagger
 * /api/boards/{boardId}:
 *   put:
 *     summary: Update a board
 *     description: Update board information.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Board ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Board updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Board not found
 */
router.put("/:boardId", protect, updateBoard);

/**
 * @swagger
 * /api/boards/{boardId}:
 *   delete:
 *     summary: Delete a board
 *     description: Permanently deletes a board.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Board ID
 *     responses:
 *       200:
 *         description: Board deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Board not found
 */
router.delete("/:boardId", protect, deleteBoard);

/**
 * @swagger
 * /api/boards/{boardId}/tasks:
 *   get:
 *     summary: Get board tasks
 *     description: Returns all tasks on a specific board.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Board ID
 *     responses:
 *       200:
 *         description: Board tasks retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Board not found
 */
router.get("/:boardId/tasks", protect, getBoardTasks);

/**
 * @swagger
 * /api/boards/task/{taskId}/move:
 *   patch:
 *     summary: Move a task
 *     description: Move a task to another board or column.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - destinationColumn
 *             properties:
 *               destinationColumn:
 *                 type: string
 *                 example: In Progress
 *               destinationBoardId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       200:
 *         description: Task moved successfully
 *       400:
 *         description: Invalid move request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.patch("/task/:taskId/move", protect, moveTask);

/**
 * @swagger
 * /api/boards/tasks/bulk-move:
 *   patch:
 *     summary: Bulk move tasks
 *     description: Move multiple tasks to another board or column.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskIds
 *               - destinationColumn
 *             properties:
 *               taskIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - 689b7c1f9b123456789abcd3
 *                   - 689b7c1f9b123456789abcd4
 *               destinationColumn:
 *                 type: string
 *                 example: Done
 *               destinationBoardId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd5
 *     responses:
 *       200:
 *         description: Tasks moved successfully
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 */
router.patch("/tasks/bulk-move", protect, bulkMoveTasks);

/**
 * @swagger
 * /api/boards/{boardId}/stats:
 *   get:
 *     summary: Get board statistics
 *     description: Returns analytics and statistics for a board including task counts by status and progress.
 *     tags: [Boards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Board ID
 *     responses:
 *       200:
 *         description: Board statistics retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Board not found
 */
router.get("/:boardId/stats", protect, getBoardStats);

module.exports = router;
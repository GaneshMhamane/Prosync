console.log("✅ Search Routes Loaded");

const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  searchTasks,
} = require("../controllers/search.controller");

/**
 * @swagger
 * tags:
 *   name: Search
 *   description: Search and Filter APIs
 */

/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search tasks with filters
 *     description: Search tasks using keyword, status, priority, project, assignee, due date, sorting, and pagination.
 *     tags: [Search]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Search by task title or description
 *
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Todo, In Progress, Review, Done]
 *         description: Filter by task status
 *
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [Low, Medium, High, Critical]
 *         description: Filter by task priority
 *
 *       - in: query
 *         name: project
 *         schema:
 *           type: string
 *         description: Project ID
 *
 *       - in: query
 *         name: assignee
 *         schema:
 *           type: string
 *         description: User ID of task assignee
 *
 *       - in: query
 *         name: dueDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter tasks by due date
 *
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [newest, oldest, priority, dueDate]
 *         description: Sort search results
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *
 *     responses:
 *       200:
 *         description: Search results retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *       401:
 *         description: Unauthorized
 */
router.get("/", protect, searchTasks);

module.exports = router;
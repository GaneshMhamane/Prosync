const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  startTimer,
  stopTimer,
  createManualTimeLog,
  getTaskTimeEntries,
  deleteTimeEntry,
  getUserTimeHistory,
  getTaskTotalTime,
} = require("../controllers/time.controller");

/**
 * @swagger
 * tags:
 *   name: Time Tracking
 *   description: Time Tracking and Time Log Management APIs
 */

/**
 * @swagger
 * /api/time/start/{taskId}:
 *   post:
 *     summary: Start a timer for a task
 *     description: Starts a new timer for the specified task. Only one active timer per user should exist at a time.
 *     tags: [Time Tracking]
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
 *       201:
 *         description: Timer started successfully
 *       400:
 *         description: Timer already running or invalid request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.post("/start/:taskId", protect, startTimer);

/**
 * @swagger
 * /api/time/task/{taskId}:
 *   get:
 *     summary: Get all time entries for a task
 *     description: Returns all recorded time entries for the specified task.
 *     tags: [Time Tracking]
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
 *         description: Time entries retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.get("/task/:taskId", protect, getTaskTimeEntries);

/**
 * @swagger
 * /api/time/stop/{id}:
 *   patch:
 *     summary: Stop a running timer
 *     description: Stops an active timer and records the elapsed duration.
 *     tags: [Time Tracking]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Time Entry ID
 *     responses:
 *       200:
 *         description: Timer stopped successfully
 *       400:
 *         description: Timer is already stopped
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Time entry not found
 */
router.patch("/stop/:id", protect, stopTimer);

/**
 * @swagger
 * /api/time/log/{taskId}:
 *   post:
 *     summary: Create a manual time log
 *     description: Add a manual time entry for a task.
 *     tags: [Time Tracking]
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
 *               - duration
 *             properties:
 *               duration:
 *                 type: number
 *                 example: 90
 *                 description: Duration in minutes
 *               description:
 *                 type: string
 *                 example: Fixed authentication bug
 *     responses:
 *       201:
 *         description: Manual time log created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */
router.post("/log/:taskId", protect, createManualTimeLog);

/**
 * @swagger
 * /api/time/{id}:
 *   delete:
 *     summary: Delete a time entry
 *     description: Permanently deletes a recorded time entry.
 *     tags: [Time Tracking]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Time Entry ID
 *     responses:
 *       200:
 *         description: Time entry deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Time entry not found
 */
router.delete("/:id", protect, deleteTimeEntry);

/**
 * @swagger
 * /api/time/user:
 *   get:
 *     summary: Get logged-in user's time history
 *     description: Returns all time entries created by the authenticated user.
 *     tags: [Time Tracking]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User time history retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/user", protect, getUserTimeHistory);

/**
 * @swagger
 * /api/time/total/{taskId}:
 *   get:
 *     summary: Get total tracked time for a task
 *     description: Returns the total accumulated time spent on a task.
 *     tags: [Time Tracking]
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
 *         description: Total task time retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.get("/total/:taskId", protect, getTaskTotalTime);

module.exports = router;
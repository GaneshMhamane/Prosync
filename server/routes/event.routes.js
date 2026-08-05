const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createEvent,
  getWorkspaceEvents,
  getMyEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getUpcomingEvents,
} = require("../controllers/event.controller");

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Calendar and Event Management APIs
 */

/**
 * @swagger
 * /api/events:
 *   post:
 *     summary: Create a new event
 *     description: Create a calendar event for a workspace.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - workspaceId
 *               - title
 *               - startDate
 *               - endDate
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               title:
 *                 type: string
 *                 example: Sprint Planning Meeting
 *               description:
 *                 type: string
 *                 example: Discuss upcoming sprint backlog.
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-08-01T10:00:00Z
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-08-01T11:00:00Z
 *               location:
 *                 type: string
 *                 example: Conference Room A
 *     responses:
 *       201:
 *         description: Event created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createEvent);

/**
 * @swagger
 * /api/events/my:
 *   get:
 *     summary: Get my events
 *     description: Returns all events assigned to the logged-in user.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User events retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/my", protect, getMyEvents);

/**
 * @swagger
 * /api/events/upcoming:
 *   get:
 *     summary: Get upcoming events
 *     description: Returns upcoming events for the authenticated user.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Upcoming events retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/upcoming", protect, getUpcomingEvents);

/**
 * @swagger
 * /api/events/workspace/{workspaceId}:
 *   get:
 *     summary: Get workspace events
 *     description: Returns all events belonging to a workspace.
 *     tags: [Events]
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
 *         description: Workspace events retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getWorkspaceEvents
);

/**
 * @swagger
 * /api/events/{eventId}:
 *   get:
 *     summary: Get event details
 *     description: Retrieve details of a specific event.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 */
router.get("/:eventId", protect, getEventById);

/**
 * @swagger
 * /api/events/{eventId}:
 *   put:
 *     summary: Update an event
 *     description: Update an existing calendar event.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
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
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 */
router.put("/:eventId", protect, updateEvent);

/**
 * @swagger
 * /api/events/{eventId}:
 *   delete:
 *     summary: Delete an event
 *     description: Permanently delete an event.
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Event not found
 */
router.delete("/:eventId", protect, deleteEvent);

module.exports = router;
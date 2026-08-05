const express = require("express");
const router = express.Router();

const { getHealth } = require("../controllers/health.controller");

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Application health monitoring APIs
 */

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check application health
 *     description: Returns the current health status of the application, including server availability and basic runtime information.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Application is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Server is running successfully.
 *                 uptime:
 *                   type: number
 *                   example: 86400.25
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2026-07-26T15:30:45.123Z"
 *                 environment:
 *                   type: string
 *                   example: development
 *       500:
 *         description: Server health check failed
 */
router.get("/", getHealth);

module.exports = router;
const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createAutomation,
  getWorkspaceAutomations,
  getAutomationById,
  updateAutomation,
  deleteAutomation,
  toggleAutomation,
} = require("../controllers/automation.controller");

/**
 * @swagger
 * tags:
 *   name: Automation
 *   description: Workspace Automation Rule Management APIs
 */

/**
 * @swagger
 * /api/automation:
 *   post:
 *     summary: Create an automation rule
 *     description: Creates a new automation rule for a workspace.
 *     tags: [Automation]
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
 *               - name
 *               - trigger
 *               - action
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               name:
 *                 type: string
 *                 example: Auto Assign High Priority Tasks
 *               description:
 *                 type: string
 *                 example: Automatically assign high priority tasks to the team lead.
 *               trigger:
 *                 type: string
 *                 example: TASK_CREATED
 *               action:
 *                 type: string
 *                 example: ASSIGN_USER
 *               conditions:
 *                 type: object
 *                 example:
 *                   priority: High
 *               enabled:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Automation created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createAutomation);

/**
 * @swagger
 * /api/automation/workspace/{workspaceId}:
 *   get:
 *     summary: Get workspace automations
 *     description: Returns all automation rules configured for a workspace.
 *     tags: [Automation]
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
 *         description: Automation rules retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getWorkspaceAutomations
);

/**
 * @swagger
 * /api/automation/{automationId}:
 *   get:
 *     summary: Get automation by ID
 *     description: Returns details of a specific automation rule.
 *     tags: [Automation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: automationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Automation ID
 *     responses:
 *       200:
 *         description: Automation retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Automation not found
 */
router.get(
  "/:automationId",
  protect,
  getAutomationById
);

/**
 * @swagger
 * /api/automation/{automationId}:
 *   put:
 *     summary: Update an automation rule
 *     description: Updates an existing automation rule.
 *     tags: [Automation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: automationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Automation ID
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
 *               trigger:
 *                 type: string
 *               action:
 *                 type: string
 *               conditions:
 *                 type: object
 *               enabled:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Automation updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Automation not found
 */
router.put(
  "/:automationId",
  protect,
  updateAutomation
);

/**
 * @swagger
 * /api/automation/{automationId}/toggle:
 *   patch:
 *     summary: Enable or disable an automation
 *     description: Toggles the enabled status of an automation rule.
 *     tags: [Automation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: automationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Automation ID
 *     responses:
 *       200:
 *         description: Automation status updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Automation not found
 */
router.patch(
  "/:automationId/toggle",
  protect,
  toggleAutomation
);

/**
 * @swagger
 * /api/automation/{automationId}:
 *   delete:
 *     summary: Delete an automation
 *     description: Permanently deletes an automation rule.
 *     tags: [Automation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: automationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Automation ID
 *     responses:
 *       200:
 *         description: Automation deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Automation not found
 */
router.delete(
  "/:automationId",
  protect,
  deleteAutomation
);

module.exports = router;
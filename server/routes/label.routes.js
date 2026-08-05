const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createLabel,
  getLabels,
  updateLabel,
  deleteLabel,
  assignLabel,
  removeLabel,
} = require("../controllers/label.controller");

/**
 * @swagger
 * tags:
 *   name: Labels
 *   description: Label Management APIs
 */

/**
 * @swagger
 * /api/labels:
 *   post:
 *     summary: Create a new label
 *     description: Create a new label within a workspace.
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - workspaceId
 *             properties:
 *               name:
 *                 type: string
 *                 example: Bug
 *               color:
 *                 type: string
 *                 example: "#FF0000"
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *     responses:
 *       201:
 *         description: Label created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createLabel);

/**
 * @swagger
 * /api/labels/{workspaceId}:
 *   get:
 *     summary: Get all labels of a workspace
 *     description: Returns all labels belonging to a workspace.
 *     tags: [Labels]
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
 *         description: Labels retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get("/:workspaceId", protect, getLabels);

/**
 * @swagger
 * /api/labels/{id}:
 *   put:
 *     summary: Update a label
 *     description: Update an existing label.
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Label ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Feature
 *               color:
 *                 type: string
 *                 example: "#00AAFF"
 *     responses:
 *       200:
 *         description: Label updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Label not found
 */
router.put("/:id", protect, updateLabel);

/**
 * @swagger
 * /api/labels/{id}:
 *   delete:
 *     summary: Delete a label
 *     description: Delete an existing label.
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Label ID
 *     responses:
 *       200:
 *         description: Label deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Label not found
 */
router.delete("/:id", protect, deleteLabel);

/**
 * @swagger
 * /api/labels/assign/{taskId}:
 *   post:
 *     summary: Assign a label to a task
 *     description: Assign an existing label to a task.
 *     tags: [Labels]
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
 *               - labelId
 *             properties:
 *               labelId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       200:
 *         description: Label assigned successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task or label not found
 */
router.post("/assign/:taskId", protect, assignLabel);

/**
 * @swagger
 * /api/labels/assign/{taskId}/{labelId}:
 *   delete:
 *     summary: Remove a label from a task
 *     description: Remove an assigned label from a task.
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *       - in: path
 *         name: labelId
 *         required: true
 *         schema:
 *           type: string
 *         description: Label ID
 *     responses:
 *       200:
 *         description: Label removed successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task or label not found
 */
router.delete(
  "/assign/:taskId/:labelId",
  protect,
  removeLabel
);

module.exports = router;
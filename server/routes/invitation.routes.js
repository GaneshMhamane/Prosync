const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  sendInvitation,
  getPendingInvitations,
  acceptInvitation,
  rejectInvitation,
  cancelInvitation,
} = require("../controllers/invitation.controller");

/**
 * @swagger
 * tags:
 *   name: Invitations
 *   description: Workspace Invitation Management APIs
 */

/**
 * @swagger
 * /api/invitations/send:
 *   post:
 *     summary: Send a workspace invitation
 *     description: Sends an invitation to a user to join a workspace.
 *     tags: [Invitations]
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
 *               - email
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               role:
 *                 type: string
 *                 enum: [Member, Admin]
 *                 example: Member
 *     responses:
 *       201:
 *         description: Invitation sent successfully
 *       400:
 *         description: Invalid request or invitation already exists
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace or user not found
 */
router.post("/send", protect, sendInvitation);

/**
 * @swagger
 * /api/invitations/workspace/{workspaceId}:
 *   get:
 *     summary: Get pending workspace invitations
 *     description: Returns all pending invitations for a workspace.
 *     tags: [Invitations]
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
 *         description: Pending invitations retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getPendingInvitations
);

/**
 * @swagger
 * /api/invitations/accept/{token}:
 *   post:
 *     summary: Accept a workspace invitation
 *     description: Accept a pending workspace invitation using the invitation token.
 *     tags: [Invitations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Invitation token
 *     responses:
 *       200:
 *         description: Invitation accepted successfully
 *       400:
 *         description: Invalid or expired invitation
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invitation not found
 */
router.post("/accept/:token", protect, acceptInvitation);

/**
 * @swagger
 * /api/invitations/reject/{token}:
 *   post:
 *     summary: Reject a workspace invitation
 *     description: Reject a pending workspace invitation using the invitation token.
 *     tags: [Invitations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Invitation token
 *     responses:
 *       200:
 *         description: Invitation rejected successfully
 *       400:
 *         description: Invalid or expired invitation
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invitation not found
 */
router.post("/reject/:token", protect, rejectInvitation);

/**
 * @swagger
 * /api/invitations/cancel/{invitationId}:
 *   delete:
 *     summary: Cancel a workspace invitation
 *     description: Cancels a pending invitation before it is accepted.
 *     tags: [Invitations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: invitationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Invitation ID
 *     responses:
 *       200:
 *         description: Invitation cancelled successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invitation not found
 */
router.delete(
  "/cancel/:invitationId",
  protect,
  cancelInvitation
);

module.exports = router;
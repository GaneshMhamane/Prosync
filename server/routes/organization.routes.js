const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createOrganization,
  getMyOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
  addMember,
  removeMember,
  updateMemberRole,
  transferOwnership,
  addWorkspace,
  removeWorkspace,
} = require("../controllers/organization.controller");

/**
 * @swagger
 * tags:
 *   name: Organizations
 *   description: Organization Management APIs
 */

/**
 * @swagger
 * /api/organizations:
 *   post:
 *     summary: Create an organization
 *     description: Creates a new organization.
 *     tags: [Organizations]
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
 *             properties:
 *               name:
 *                 type: string
 *                 example: Acme Technologies
 *               description:
 *                 type: string
 *                 example: Software Development Organization
 *               logo:
 *                 type: string
 *                 example: https://example.com/logo.png
 *     responses:
 *       201:
 *         description: Organization created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createOrganization);

/**
 * @swagger
 * /api/organizations:
 *   get:
 *     summary: Get my organizations
 *     description: Returns all organizations where the authenticated user is a member.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Organizations retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/", protect, getMyOrganizations);

/**
 * @swagger
 * /api/organizations/{organizationId}:
 *   get:
 *     summary: Get organization by ID
 *     description: Returns details of a specific organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization ID
 *     responses:
 *       200:
 *         description: Organization retrieved successfully
 *       404:
 *         description: Organization not found
 */
router.get("/:organizationId", protect, getOrganizationById);

/**
 * @swagger
 * /api/organizations/{organizationId}:
 *   put:
 *     summary: Update organization
 *     description: Updates organization details.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization ID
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
 *               logo:
 *                 type: string
 *     responses:
 *       200:
 *         description: Organization updated successfully
 *       404:
 *         description: Organization not found
 */
router.put("/:organizationId", protect, updateOrganization);

/**
 * @swagger
 * /api/organizations/{organizationId}:
 *   delete:
 *     summary: Archive organization
 *     description: Archives or deletes an organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization ID
 *     responses:
 *       200:
 *         description: Organization archived successfully
 *       404:
 *         description: Organization not found
 */
router.delete("/:organizationId", protect, deleteOrganization);

/**
 * @swagger
 * /api/organizations/{organizationId}/members:
 *   post:
 *     summary: Add member to organization
 *     description: Adds a user to the organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - role
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               role:
 *                 type: string
 *                 enum: [Owner, Admin, Member]
 *                 example: Member
 *     responses:
 *       200:
 *         description: Member added successfully
 */
router.post(
  "/:organizationId/members",
  protect,
  addMember
);

/**
 * @swagger
 * /api/organizations/{organizationId}/members/{userId}/role:
 *   patch:
 *     summary: Update member role
 *     description: Changes a member's organization role.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [Owner, Admin, Member]
 *                 example: Admin
 *     responses:
 *       200:
 *         description: Member role updated successfully
 */
router.patch(
  "/:organizationId/members/:userId/role",
  protect,
  updateMemberRole
);

/**
 * @swagger
 * /api/organizations/{organizationId}/members/{userId}:
 *   delete:
 *     summary: Remove member
 *     description: Removes a member from the organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member removed successfully
 */
router.delete(
  "/:organizationId/members/:userId",
  protect,
  removeMember
);

/**
 * @swagger
 * /api/organizations/{organizationId}/transfer-owner:
 *   patch:
 *     summary: Transfer organization ownership
 *     description: Transfers ownership of the organization to another member.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newOwnerId
 *             properties:
 *               newOwnerId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       200:
 *         description: Ownership transferred successfully
 */
router.patch(
  "/:organizationId/transfer-owner",
  protect,
  transferOwnership
);

/**
 * @swagger
 * /api/organizations/{organizationId}/workspaces:
 *   post:
 *     summary: Add workspace to organization
 *     description: Associates an existing workspace with an organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - workspaceId
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd3
 *     responses:
 *       200:
 *         description: Workspace added successfully
 */
router.post(
  "/:organizationId/workspaces",
  protect,
  addWorkspace
);

/**
 * @swagger
 * /api/organizations/{organizationId}/workspaces/{workspaceId}:
 *   delete:
 *     summary: Remove workspace from organization
 *     description: Removes a workspace from the organization.
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: organizationId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Workspace removed successfully
 */
router.delete(
  "/:organizationId/workspaces/:workspaceId",
  protect,
  removeWorkspace
);

module.exports = router;
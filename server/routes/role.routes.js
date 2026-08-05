const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

const {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
  assignRole,
  removeRole,
  getMyPermissions,
} = require("../controllers/role.controller");

/**
 * @swagger
 * tags:
 *   name: Roles
 *   description: Role & Permission Management APIs
 */

/**
 * @swagger
 * /api/roles:
 *   post:
 *     summary: Create a role
 *     description: Creates a new role with permissions.
 *     tags: [Roles]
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
 *               - permissions
 *             properties:
 *               name:
 *                 type: string
 *                 example: Project Manager
 *               description:
 *                 type: string
 *                 example: Manages projects
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - project:create
 *                   - project:update
 *                   - task:create
 *                   - task:update
 *               workspace:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               organization:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       201:
 *         description: Role created successfully
 */
router.post(
  "/",
  protect,
  authorize("role:create"),
  createRole
);

/**
 * @swagger
 * /api/roles:
 *   get:
 *     summary: Get all roles
 *     description: Returns all available roles.
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Roles retrieved successfully
 */
router.get(
  "/",
  protect,
  authorize("role:view"),
  getRoles
);

/**
 * @swagger
 * /api/roles/{roleId}:
 *   get:
 *     summary: Get role by ID
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Role ID
 *     responses:
 *       200:
 *         description: Role retrieved successfully
 *       404:
 *         description: Role not found
 */
router.get(
  "/:roleId",
  protect,
  authorize("role:view"),
  getRoleById
);

/**
 * @swagger
 * /api/roles/{roleId}:
 *   put:
 *     summary: Update role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Role ID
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
 *               permissions:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Role updated successfully
 */
router.put(
  "/:roleId",
  protect,
  authorize("role:update"),
  updateRole
);

/**
 * @swagger
 * /api/roles/{roleId}:
 *   delete:
 *     summary: Archive role
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *         description: Role ID
 *     responses:
 *       200:
 *         description: Role archived successfully
 */
router.delete(
  "/:roleId",
  protect,
  authorize("role:delete"),
  deleteRole
);
/**
 * @swagger
 * /api/roles/assign:
 *   post:
 *     summary: Assign role to a user
 *     description: Assigns an existing role to a user.
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - roleId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               roleId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       200:
 *         description: Role assigned successfully
 */
router.post(
  "/assign",
  protect,
  authorize("role:assign"),
  assignRole
);

/**
 * @swagger
 * /api/roles/remove:
 *   delete:
 *     summary: Remove role from a user
 *     description: Removes an assigned role from a user.
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - roleId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               roleId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       200:
 *         description: Role removed successfully
 */
router.delete(
  "/remove",
  protect,
  authorize("role:remove"),
  removeRole
);

/**
 * @swagger
 * /api/roles/my-permissions:
 *   get:
 *     summary: Get current user's permissions
 *     description: Returns all permissions granted to the authenticated user through assigned roles.
 *     tags: [Roles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Permissions retrieved successfully
 */
router.get(
  "/my-permissions",
  protect,
  getMyPermissions
);

module.exports = router;
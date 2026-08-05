const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createWiki,
  getWorkspaceWikis,
  getWikiById,
  updateWiki,
  deleteWiki,
  searchWiki,
  getWikiTree,
} = require("../controllers/wiki.controller");

/**
 * @swagger
 * tags:
 *   name: Wiki
 *   description: Workspace Wiki and Documentation APIs
 */

/**
 * @swagger
 * /api/wiki:
 *   post:
 *     summary: Create a wiki page
 *     description: Creates a new wiki page for a workspace.
 *     tags: [Wiki]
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
 *               - content
 *             properties:
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *               title:
 *                 type: string
 *                 example: Project Documentation
 *               content:
 *                 type: string
 *                 example: This page contains project documentation.
 *               parent:
 *                 type: string
 *                 nullable: true
 *                 example: 689b7c1f9b123456789abcd2
 *     responses:
 *       201:
 *         description: Wiki page created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createWiki);

/**
 * @swagger
 * /api/wiki/workspace/{workspaceId}:
 *   get:
 *     summary: Get workspace wiki pages
 *     description: Returns all wiki pages belonging to a workspace.
 *     tags: [Wiki]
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
 *         description: Wiki pages retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/workspace/:workspaceId",
  protect,
  getWorkspaceWikis
);

/**
 * @swagger
 * /api/wiki/search/{workspaceId}:
 *   get:
 *     summary: Search wiki pages
 *     description: Search wiki pages by title or content within a workspace.
 *     tags: [Wiki]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Workspace ID
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Search keyword
 *         example: authentication
 *     responses:
 *       200:
 *         description: Matching wiki pages retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/search/:workspaceId",
  protect,
  searchWiki
);

/**
 * @swagger
 * /api/wiki/tree/{workspaceId}:
 *   get:
 *     summary: Get wiki hierarchy
 *     description: Returns the parent-child hierarchy of wiki pages for a workspace.
 *     tags: [Wiki]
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
 *         description: Wiki hierarchy retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get(
  "/tree/:workspaceId",
  protect,
  getWikiTree
);

/**
 * @swagger
 * /api/wiki/{wikiId}:
 *   get:
 *     summary: Get wiki page by ID
 *     description: Returns complete details of a wiki page.
 *     tags: [Wiki]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: wikiId
 *         required: true
 *         schema:
 *           type: string
 *         description: Wiki Page ID
 *     responses:
 *       200:
 *         description: Wiki page retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Wiki page not found
 */
router.get(
  "/:wikiId",
  protect,
  getWikiById
);

/**
 * @swagger
 * /api/wiki/{wikiId}:
 *   put:
 *     summary: Update wiki page
 *     description: Updates an existing wiki page.
 *     tags: [Wiki]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: wikiId
 *         required: true
 *         schema:
 *           type: string
 *         description: Wiki Page ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               parent:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Wiki page updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Wiki page not found
 */
router.put(
  "/:wikiId",
  protect,
  updateWiki
);

/**
 * @swagger
 * /api/wiki/{wikiId}:
 *   delete:
 *     summary: Archive a wiki page
 *     description: Archives or deletes a wiki page depending on the implementation.
 *     tags: [Wiki]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: wikiId
 *         required: true
 *         schema:
 *           type: string
 *         description: Wiki Page ID
 *     responses:
 *       200:
 *         description: Wiki page archived successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Wiki page not found
 */
router.delete(
  "/:wikiId",
  protect,
  deleteWiki
);

module.exports = router;
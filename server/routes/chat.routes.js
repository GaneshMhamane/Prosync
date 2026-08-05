const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  createDirectChat,
  createGroupChat,
  getUserChats,
  sendMessage,
  getChatMessages,
  editMessage,
  deleteMessage,
} = require("../controllers/chat.controller");

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Team Chat and Messaging APIs
 */

/**
 * @swagger
 * /api/chats/direct:
 *   post:
 *     summary: Create a direct chat
 *     description: Creates a one-to-one chat between the logged-in user and another user.
 *     tags: [Chat]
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
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd1
 *     responses:
 *       201:
 *         description: Direct chat created successfully
 *       400:
 *         description: Chat already exists or invalid request
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */
router.post("/direct", protect, createDirectChat);

/**
 * @swagger
 * /api/chats/group:
 *   post:
 *     summary: Create a group chat
 *     description: Creates a new group chat with multiple participants.
 *     tags: [Chat]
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
 *               - members
 *             properties:
 *               name:
 *                 type: string
 *                 example: Backend Team
 *               workspaceId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd2
 *               members:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - 689b7c1f9b123456789abcd3
 *                   - 689b7c1f9b123456789abcd4
 *     responses:
 *       201:
 *         description: Group chat created successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.post("/group", protect, createGroupChat);

/**
 * @swagger
 * /api/chats/workspace/{workspaceId}:
 *   get:
 *     summary: Get user's chats
 *     description: Returns all chats for the logged-in user in a workspace.
 *     tags: [Chat]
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
 *         description: Chats retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Workspace not found
 */
router.get("/workspace/:workspaceId", protect, getUserChats);

/**
 * @swagger
 * /api/chats/message:
 *   post:
 *     summary: Send a message
 *     description: Sends a message to a direct or group chat.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - chatId
 *               - content
 *             properties:
 *               chatId:
 *                 type: string
 *                 example: 689b7c1f9b123456789abcd5
 *               content:
 *                 type: string
 *                 example: Hello everyone!
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Chat not found
 */
router.post("/message", protect, sendMessage);

/**
 * @swagger
 * /api/chats/messages/{chatId}:
 *   get:
 *     summary: Get chat messages
 *     description: Returns paginated messages of a chat.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: chatId
 *         required: true
 *         schema:
 *           type: string
 *         description: Chat ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of messages per page
 *     responses:
 *       200:
 *         description: Messages retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Chat not found
 */
router.get("/messages/:chatId", protect, getChatMessages);

/**
 * @swagger
 * /api/chats/message/{messageId}:
 *   put:
 *     summary: Edit a message
 *     description: Updates the content of a previously sent message.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: messageId
 *         required: true
 *         schema:
 *           type: string
 *         description: Message ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Updated message text
 *     responses:
 *       200:
 *         description: Message updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Message not found
 */
router.put("/message/:messageId", protect, editMessage);

/**
 * @swagger
 * /api/chats/message/{messageId}:
 *   delete:
 *     summary: Delete a message
 *     description: Deletes a chat message.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: messageId
 *         required: true
 *         schema:
 *           type: string
 *         description: Message ID
 *     responses:
 *       200:
 *         description: Message deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Message not found
 */
router.delete("/message/:messageId", protect, deleteMessage);

module.exports = router;
const {
  createDirectChatService,
  createGroupChatService,
  getUserChatsService,
  sendMessageService,
  getChatMessagesService,
  editMessageService,
  deleteMessageService,
} = require("../services/chat.service");

// ================= CREATE DIRECT CHAT =================

const createDirectChat = async (req, res, next) => {
  try {
    const { workspaceId, receiverId } = req.body;

    const chat = await createDirectChatService(
      workspaceId,
      req.user._id,
      receiverId
    );

    res.status(201).json({
      success: true,
      message: "Direct chat ready",
      chat,
    });
  } catch (err) {
    next(err);
  }
};

// ================= CREATE GROUP CHAT =================

const createGroupChat = async (req, res, next) => {
  try {
    const { workspaceId, name, participants } = req.body;

    const chat = await createGroupChatService(
      workspaceId,
      name,
      participants,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Group chat created successfully",
      chat,
    });
  } catch (err) {
    next(err);
  }
};

// ================= GET USER CHATS =================

const getUserChats = async (req, res, next) => {
  try {
    const { workspaceId } = req.params;

    const chats = await getUserChatsService(
      workspaceId,
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: chats.length,
      chats,
    });
  } catch (err) {
    next(err);
  }
};

// ================= SEND MESSAGE =================

const sendMessage = async (req, res, next) => {
  try {
    const { chatId, content, attachments } = req.body;

    const message = await sendMessageService(
      chatId,
      req.user._id,
      content,
      attachments
    );

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: message,
    });
  } catch (err) {
    next(err);
  }
};

// ================= GET CHAT MESSAGES =================

const getChatMessages = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const messages = await getChatMessagesService(
      chatId,
      Number(page),
      Number(limit)
    );

    res.status(200).json({
      success: true,
      ...messages,
    });
  } catch (err) {
    next(err);
  }
};

// ================= EDIT MESSAGE =================

const editMessage = async (req, res, next) => {
  try {
    const { messageId } = req.params;
    const { content } = req.body;

    const message = await editMessageService(
      messageId,
      req.user._id,
      content
    );

    res.status(200).json({
      success: true,
      message: "Message updated successfully",
      data: message,
    });
  } catch (err) {
    next(err);
  }
};

// ================= DELETE MESSAGE =================

const deleteMessage = async (req, res, next) => {
  try {
    const { messageId } = req.params;

    const result = await deleteMessageService(
      messageId,
      req.user._id
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createDirectChat,
  createGroupChat,
  getUserChats,
  sendMessage,
  getChatMessages,
  editMessage,
  deleteMessage,
};
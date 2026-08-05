const Chat = require("../models/Chat");
const Message = require("../models/Message");
const Workspace = require("../models/Workspace");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
//const { getIO } = require("../socket");
const { getIO } = require("../socketManager");
// ================= CREATE DIRECT CHAT =================

const createDirectChatService = async (
  workspaceId,
  senderId,
  receiverId
) => {
  if (senderId.toString() === receiverId.toString()) {
    throw new ApiError(400, "You cannot create a chat with yourself.");
  }

  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  const existingChat = await Chat.findOne({
    workspace: workspaceId,
    type: "direct",
    participants: {
      $all: [senderId, receiverId],
      $size: 2,
    },
  })
    .populate("participants", "firstName lastName email avatar")
    .populate("lastMessage");

  if (existingChat) {
    return existingChat;
  }

  const chat = await Chat.create({
    workspace: workspaceId,
    type: "direct",
    participants: [senderId, receiverId],
    createdBy: senderId,
  });

  return Chat.findById(chat._id)
    .populate("participants", "firstName lastName email avatar")
    .populate("lastMessage");
};

// ================= CREATE GROUP CHAT =================

const createGroupChatService = async (
  workspaceId,
  name,
  participants,
  createdBy
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (!participants.includes(createdBy.toString())) {
    participants.push(createdBy.toString());
  }

  const uniqueParticipants = [...new Set(participants)];

  const chat = await Chat.create({
    workspace: workspaceId,
    type: "group",
    name,
    participants: uniqueParticipants,
    createdBy,
  });

  return Chat.findById(chat._id)
    .populate("participants", "firstName lastName email avatar")
    .populate("createdBy", "firstName lastName");
};

// ================= GET USER CHATS =================

const getUserChatsService = async (workspaceId, userId) => {
  return Chat.find({
    workspace: workspaceId,
    participants: userId,
    isArchived: false,
  })
    .populate("participants", "firstName lastName email avatar")
    .populate({
      path: "lastMessage",
      populate: {
        path: "sender",
        select: "firstName lastName",
      },
    })
    .sort({ updatedAt: -1 });
};

// ================= SEND MESSAGE =================

const sendMessageService = async (
  chatId,
  senderId,
  content,
  attachments = []
) => {
  const chat = await Chat.findById(chatId);

  if (!chat) {
    throw new ApiError(404, "Chat not found");
  }

  const message = await Message.create({
    chat: chatId,
    sender: senderId,
    content,
    attachments,
  });

  chat.lastMessage = message._id;
  await chat.save();

  const populatedMessage = await Message.findById(message._id)
    .populate("sender", "firstName lastName email avatar")
    .populate("replyTo");

  const io = getIO();

  io.to(chatId.toString()).emit("newMessage", populatedMessage);

  return populatedMessage;
};

// ================= GET CHAT MESSAGES =================

const getChatMessagesService = async (
  chatId,
  page = 1,
  limit = 20
) => {
  const skip = (page - 1) * limit;

  const messages = await Message.find({
    chat: chatId,
    deleted: false,
  })
    .populate("sender", "firstName lastName email avatar")
    .populate("replyTo")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Message.countDocuments({
    chat: chatId,
    deleted: false,
  });

  return {
    total,
    page,
    pages: Math.ceil(total / limit),
    messages,
  };
};

// ================= EDIT MESSAGE =================

const editMessageService = async (
  messageId,
  userId,
  content
) => {
  const message = await Message.findById(messageId);

  if (!message) {
    throw new ApiError(404, "Message not found");
  }

  if (message.sender.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You can edit only your own messages"
    );
  }

  message.content = content;
  message.edited = true;

  await message.save();

  return await message.populate(
    "sender",
    "firstName lastName email avatar"
  );
};

// ================= DELETE MESSAGE =================

const deleteMessageService = async (
  messageId,
  userId
) => {
  const message = await Message.findById(messageId);

  if (!message) {
    throw new ApiError(404, "Message not found");
  }

  if (message.sender.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You can delete only your own messages"
    );
  }

  message.deleted = true;
  message.content = "This message was deleted.";

  await message.save();

  return {
    message: "Message deleted successfully",
  };
};

module.exports = {
  createDirectChatService,
  createGroupChatService,
  getUserChatsService,
  sendMessageService,
  getChatMessagesService,
  editMessageService,
  deleteMessageService,
};
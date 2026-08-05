const Comment = require("../models/Comment");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");

// ================= CREATE COMMENT =================

const createCommentService = async (commentData, userId) => {
  const { task, content } = commentData;

  if (!task) {
    throw new ApiError(400, "Task ID is required");
  }

  if (!content || content.trim() === "") {
    throw new ApiError(400, "Comment content is required");
  }

  const taskExists = await Task.findById(task);

  if (!taskExists) {
    throw new ApiError(404, "Task not found");
  }

  if (taskExists.isArchived) {
    throw new ApiError(400, "Task is archived");
  }

  const comment = await Comment.create({
    content,
    task,
    author: userId,
  });

  return await Comment.findById(comment._id)
    .populate("author", "firstName lastName email avatar")
    .populate("task", "title");
};

// ================= GET COMMENTS BY TASK =================

const getCommentsByTaskService = async (taskId) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  const comments = await Comment.find({
    task: taskId,
    isDeleted: false,
  })
    .populate("author", "firstName lastName email avatar")
    .sort({ createdAt: 1 });

  return comments;
};

// ================= UPDATE COMMENT =================

const updateCommentService = async (
  commentId,
  userId,
  commentData
) => {
  const comment = await Comment.findById(commentId);

  if (!comment || comment.isDeleted) {
    throw new ApiError(404, "Comment not found");
  }

  if (comment.author.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only the comment author can update this comment"
    );
  }

  if (commentData.content !== undefined) {
    comment.content = commentData.content;
    comment.isEdited = true;
  }

  await comment.save();

  return await Comment.findById(comment._id)
    .populate("author", "firstName lastName email avatar")
    .populate("task", "title");
};

// ================= DELETE COMMENT =================

const deleteCommentService = async (
  commentId,
  userId
) => {
  const comment = await Comment.findById(commentId);

  if (!comment || comment.isDeleted) {
    throw new ApiError(404, "Comment not found");
  }

  if (comment.author.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only the comment author can delete this comment"
    );
  }

  comment.isDeleted = true;

  await comment.save();

  return comment;
};

module.exports = {
  createCommentService,
  getCommentsByTaskService,
  updateCommentService,
  deleteCommentService,
};
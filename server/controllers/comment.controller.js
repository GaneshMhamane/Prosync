const {
  createCommentService,
  getCommentsByTaskService,
  updateCommentService,
  deleteCommentService,
} = require("../services/comment.service");

// ================= CREATE COMMENT =================

const createComment = async (req, res, next) => {
  try {
    const comment = await createCommentService(
      req.body,
      req.user._id
    );

    // ================= SOCKET EVENT =================
const { getIO } = require("../socketManager");

const io = getIO();

    if (io) {
      if (comment.workspace) {
        io.to(`workspace:${comment.workspace}`).emit(
          "comment:created",
          comment
        );
      }

      if (comment.project) {
        io.to(`project:${comment.project}`).emit(
          "project:comment-created",
          comment
        );
      }

      if (comment.task) {
        io.to(`task:${comment.task}`).emit(
          "task:comment-created",
          comment
        );
      }
    }

    res.status(201).json({
      success: true,
      message: "Comment created successfully",
      comment,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET COMMENTS BY TASK =================

const getCommentsByTask = async (req, res, next) => {
  try {
    const comments = await getCommentsByTaskService(
      req.params.taskId
    );

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE COMMENT =================

const updateComment = async (req, res, next) => {
  try {
    const comment = await updateCommentService(
      req.params.id,
      req.user._id,
      req.body
    );

    // ================= SOCKET EVENT =================

    const { getIO } = require("../socketManager");

const io = getIO();

    if (io) {
      if (comment.workspace) {
        io.to(`workspace:${comment.workspace}`).emit(
          "comment:updated",
          comment
        );
      }

      if (comment.project) {
        io.to(`project:${comment.project}`).emit(
          "project:comment-updated",
          comment
        );
      }

      if (comment.task) {
        io.to(`task:${comment.task}`).emit(
          "task:comment-updated",
          comment
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE COMMENT =================

const deleteComment = async (req, res, next) => {
  try {
    const comment = await deleteCommentService(
      req.params.id,
      req.user._id
    );

    // ================= SOCKET EVENT =================

   const { getIO } = require("../socketManager");

const io = getIO();

    if (io && comment) {
      if (comment.workspace) {
        io.to(`workspace:${comment.workspace}`).emit(
          "comment:deleted",
          {
            commentId: comment._id,
          }
        );
      }

      if (comment.project) {
        io.to(`project:${comment.project}`).emit(
          "project:comment-deleted",
          {
            commentId: comment._id,
          }
        );
      }

      if (comment.task) {
        io.to(`task:${comment.task}`).emit(
          "task:comment-deleted",
          {
            commentId: comment._id,
          }
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComment,
  getCommentsByTask,
  updateComment,
  deleteComment,
};
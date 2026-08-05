const asyncHandler = require("express-async-handler");

const {
  createBoardService,
  getProjectBoardsService,
  getBoardByIdService,
  updateBoardService,
  deleteBoardService,
  getBoardTasksService,
  moveTaskService,
  bulkMoveTasksService,
  getBoardStatsService,
} = require("../temp_services/board.service");

// ================= CREATE BOARD =================

const createBoard = asyncHandler(async (req, res) => {
  const board = await createBoardService(req.body, req.user._id);

  // ================= SOCKET EVENT =================

  const { getIO } = require("../socketManager");

  const io = getIO();

  if (io) {
    if (board.workspace) {
      io.to(`workspace:${board.workspace}`).emit("board:created", board);
    }

    if (board.project) {
      io.to(`project:${board.project}`).emit("project:board-created", board);
    }
  }

  res.status(201).json({
    success: true,
    message: "Board created successfully",
    board,
  });
});

// ================= GET PROJECT BOARDS =================

const getProjectBoards = asyncHandler(async (req, res) => {
  const boards = await getProjectBoardsService(req.params.projectId);

  res.status(200).json({
    success: true,
    count: boards.length,
    boards,
  });
});

// ================= GET BOARD =================

const getBoardById = asyncHandler(async (req, res) => {
  const board = await getBoardByIdService(req.params.boardId);

  res.status(200).json({
    success: true,
    board,
  });
});

// ================= UPDATE BOARD =================

const updateBoard = asyncHandler(async (req, res) => {
  const board = await updateBoardService(
    req.params.boardId,
    req.body,
    req.user._id,
  );

  // ================= SOCKET EVENT =================
  const { getIO } = require("../socketManager");

  const io = getIO();

  if (io) {
    if (board.workspace) {
      io.to(`workspace:${board.workspace}`).emit("board:updated", board);
    }

    io.to(`board:${board._id}`).emit("board:updated", board);

    if (board.project) {
      io.to(`project:${board.project}`).emit("project:board-updated", board);
    }
  }

  res.status(200).json({
    success: true,
    message: "Board updated successfully",
    board,
  });
});

// ================= DELETE BOARD =================

const deleteBoard = asyncHandler(async (req, res) => {
  const result = await deleteBoardService(req.params.boardId, req.user._id);

  // ================= SOCKET EVENT =================

  const { getIO } = require("../socketManager");

  const io = getIO();

  if (io && result.board) {
    if (result.board.workspace) {
      io.to(`workspace:${result.board.workspace}`).emit("board:deleted", {
        boardId: result.board._id,
      });
    }

    io.to(`board:${result.board._id}`).emit("board:deleted", {
      boardId: result.board._id,
    });

    if (result.board.project) {
      io.to(`project:${result.board.project}`).emit("project:board-deleted", {
        boardId: result.board._id,
      });
    }
  }

  res.status(200).json({
    success: true,
    ...result,
  });
});

// ================= GET BOARD TASKS =================

const getBoardTasks = asyncHandler(async (req, res) => {
  const tasks = await getBoardTasksService(req.params.boardId);

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

// ================= MOVE TASK =================

const moveTask = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const task = await moveTaskService(req.params.taskId, status);

  // ================= SOCKET EVENT =================

  const { getIO } = require("../socketManager");

  const io = getIO();

  if (io) {
    if (task.board) {
      io.to(`board:${task.board}`).emit("board:task-moved", task);
    }

    if (task.project) {
      io.to(`project:${task.project}`).emit("project:task-updated", task);
    }

    if (task.workspace) {
      io.to(`workspace:${task.workspace}`).emit("task:updated", task);
    }
  }

  res.status(200).json({
    success: true,
    message: "Task moved successfully",
    task,
  });
});

// ================= BULK MOVE =================

const bulkMoveTasks = asyncHandler(async (req, res) => {
  const { taskIds, status } = req.body;

  if (!Array.isArray(taskIds) || taskIds.length === 0) {
    return res.status(400).json({
      success: false,
      message: "taskIds must be a non-empty array",
    });
  }

  const result = await bulkMoveTasksService(taskIds, status);

  // ================= SOCKET EVENT =================

  const { getIO } = require("../socketManager");

  const io = getIO();

  if (io && Array.isArray(result.tasks)) {
    result.tasks.forEach((task) => {
      if (task.board) {
        io.to(`board:${task.board}`).emit("board:task-moved", task);
      }

      if (task.project) {
        io.to(`project:${task.project}`).emit("project:task-updated", task);
      }

      if (task.workspace) {
        io.to(`workspace:${task.workspace}`).emit("task:updated", task);
      }
    });
  }

  res.status(200).json({
    success: true,
    ...result,
  });
});

// ================= BOARD STATS =================

const getBoardStats = asyncHandler(async (req, res) => {
  const stats = await getBoardStatsService(req.params.boardId);

  res.status(200).json({
    success: true,
    stats,
  });
});

module.exports = {
  createBoard,
  getProjectBoards,
  getBoardById,
  updateBoard,
  deleteBoard,
  getBoardTasks,
  moveTask,
  bulkMoveTasks,
  getBoardStats,
};

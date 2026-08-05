const Board = require("../models/Board");
const Project = require("../models/Project");
const Task = require("../models/Task");
const Workspace = require("../models/Workspace");
const ApiError = require("../utils/ApiError");

// ================= CREATE BOARD =================

const createBoardService = async (data, userId) => {
  const {
    workspace,
    project,
    sprint,
    name,
    columns,
  } = data;

  const workspaceExists = await Workspace.findById(workspace);

  if (!workspaceExists) {
    throw new ApiError(404, "Workspace not found");
  }

  const projectExists = await Project.findById(project);

  if (!projectExists) {
    throw new ApiError(404, "Project not found");
  }

  const board = await Board.create({
    workspace,
    project,
    sprint: sprint || null,
    name,
    columns:
      columns && columns.length
        ? columns
        : [
            {
              name: "Todo",
              order: 1,
            },
            {
              name: "In Progress",
              order: 2,
            },
            {
              name: "Review",
              order: 3,
            },
            {
              name: "Done",
              order: 4,
            },
          ],
    createdBy: userId,
  });

  return Board.findById(board._id)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName");
};

// ================= GET PROJECT BOARDS =================

const getProjectBoardsService = async (projectId) => {
  return Board.find({
    project: projectId,
  })
    .populate("createdBy", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= GET BOARD =================

const getBoardByIdService = async (boardId) => {
  const board = await Board.findById(boardId)
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("createdBy", "firstName lastName");

  if (!board) {
    throw new ApiError(404, "Board not found");
  }

  return board;
};

// ================= UPDATE BOARD =================

const updateBoardService = async (
  boardId,
  data,
  userId
) => {
  const board = await Board.findById(boardId);

  if (!board) {
    throw new ApiError(404, "Board not found");
  }

  if (board.createdBy.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only board creator can update board"
    );
  }

  Object.assign(board, data);

  await board.save();

  return board;
};

// ================= DELETE BOARD =================

const deleteBoardService = async (
  boardId,
  userId
) => {
  const board = await Board.findById(boardId);

  if (!board) {
    throw new ApiError(404, "Board not found");
  }

  if (board.createdBy.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only board creator can delete board"
    );
  }

  await board.deleteOne();

  return {
    message: "Board deleted successfully",
  };
};

// ================= GET BOARD TASKS =================

const getBoardTasksService = async (
  boardId
) => {
  const board = await Board.findById(boardId);

  if (!board) {
    throw new ApiError(404, "Board not found");
  }

  const tasks = await Task.find({
    project: board.project,
    isArchived: false,
  })
    .populate("assignee", "firstName lastName")
    .populate("labels", "name color");

  return tasks;
};

// ================= MOVE TASK =================

const moveTaskService = async (
  taskId,
  status
) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  task.status = status;

  await task.save();

  return task.populate(
    "assignee",
    "firstName lastName"
  );
};

// ================= BULK MOVE =================

const bulkMoveTasksService = async (
  taskIds,
  status
) => {
  await Task.updateMany(
    {
      _id: { $in: taskIds },
    },
    {
      status,
    }
  );

  return {
    message: "Tasks updated successfully",
  };
};

// ================= BOARD STATS =================

const getBoardStatsService = async (
  boardId
) => {
  const board = await Board.findById(boardId);

  if (!board) {
    throw new ApiError(404, "Board not found");
  }

  const stats = {
    Todo: await Task.countDocuments({
      project: board.project,
      status: "Todo",
    }),

    "In Progress": await Task.countDocuments({
      project: board.project,
      status: "In Progress",
    }),

    Review: await Task.countDocuments({
      project: board.project,
      status: "Review",
    }),

    Done: await Task.countDocuments({
      project: board.project,
      status: "Done",
    }),
  };

  return stats;
};

module.exports = {
  createBoardService,
  getProjectBoardsService,
  getBoardByIdService,
  updateBoardService,
  deleteBoardService,
  getBoardTasksService,
  moveTaskService,
  bulkMoveTasksService,
  getBoardStatsService,
};
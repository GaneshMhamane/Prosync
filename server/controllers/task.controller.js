const {
  createTaskService,
  getTasksService,
  getTaskByIdService,
  updateTaskService,
  archiveTaskService,
} = require("../services/task.service");

// ================= CREATE TASK =================

const createTask = async (req, res, next) => {
  try {
    const task = await createTaskService(req.body, req.user._id);

    // ================= SOCKET EVENT =================
const { getIO } = require("../socketManager");

const io = getIO();

    if (io) {
      if (task.workspace) {
        io.to(`workspace:${task.workspace}`).emit(
          "task:created",
          task
        );
      }

      if (task.project) {
        io.to(`project:${task.project}`).emit(
          "project:task-created",
          task
        );
      }

      if (task.board) {
        io.to(`board:${task.board}`).emit(
          "board:task-created",
          task
        );
      }
    }

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ALL TASKS =================

const getTasks = async (req, res, next) => {
  try {
    const tasks = await getTasksService(req.user._id);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET TASK BY ID =================

const getTaskById = async (req, res, next) => {
  try {
    const task = await getTaskByIdService(req.params.id);

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE TASK =================

const updateTask = async (req, res, next) => {
  try {
    const task = await updateTaskService(
      req.params.id,
      req.body,
      req.user._id
    );

    // ================= SOCKET EVENT =================

   const { getIO } = require("../socketManager");

const io = getIO();

    if (io) {
      if (task.workspace) {
        io.to(`workspace:${task.workspace}`).emit(
          "task:updated",
          task
        );
      }

      if (task.project) {
        io.to(`project:${task.project}`).emit(
          "project:task-updated",
          task
        );
      }

      if (task.board) {
        io.to(`board:${task.board}`).emit(
          "board:task-updated",
          task
        );
      }

      if (task.status) {
        io.to(`board:${task.board}`).emit(
          "board:task-moved",
          task
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ARCHIVE TASK =================

const archiveTask = async (req, res, next) => {
  try {
    const task = await archiveTaskService(
      req.params.id,
      req.user._id
    );

    // ================= SOCKET EVENT =================
const { getIO } = require("../socketManager");

const io = getIO();
    if (io && task) {
      if (task.workspace) {
        io.to(`workspace:${task.workspace}`).emit(
          "task:archived",
          task
        );
      }

      if (task.project) {
        io.to(`project:${task.project}`).emit(
          "project:task-archived",
          task
        );
      }

      if (task.board) {
        io.to(`board:${task.board}`).emit(
          "board:task-archived",
          task
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Task archived successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  archiveTask,
};
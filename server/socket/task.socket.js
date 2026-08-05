module.exports = (io, socket) => {
  // ================= CREATE TASK =================

  socket.on("task:create", (data) => {
    /*
      data = {
        workspaceId,
        projectId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:created",
      data.task
    );

    io.to(`project:${data.projectId}`).emit(
      "project:task-created",
      data.task
    );
  });

  // ================= UPDATE TASK =================

  socket.on("task:update", (data) => {
    /*
      data = {
        workspaceId,
        projectId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:updated",
      data.task
    );

    io.to(`project:${data.projectId}`).emit(
      "project:task-updated",
      data.task
    );
  });

  // ================= DELETE TASK =================

  socket.on("task:delete", (data) => {
    /*
      data = {
        workspaceId,
        projectId,
        taskId
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:deleted",
      {
        taskId: data.taskId,
      }
    );

    io.to(`project:${data.projectId}`).emit(
      "project:task-deleted",
      {
        taskId: data.taskId,
      }
    );
  });

  // ================= ASSIGN TASK =================

  socket.on("task:assign", (data) => {
    /*
      data = {
        workspaceId,
        assigneeId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:assigned",
      data.task
    );

    io.to(data.assigneeId).emit(
      "user:task-assigned",
      data.task
    );
  });

  // ================= STATUS CHANGE =================

  socket.on("task:status-change", (data) => {
    /*
      data = {
        workspaceId,
        boardId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:status-changed",
      data.task
    );

    io.to(`board:${data.boardId}`).emit(
      "board:task-moved",
      data.task
    );
  });

  // ================= PRIORITY CHANGE =================

  socket.on("task:priority-change", (data) => {
    /*
      data = {
        workspaceId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:priority-changed",
      data.task
    );
  });

  // ================= DUE DATE CHANGE =================

  socket.on("task:due-date", (data) => {
    /*
      data = {
        workspaceId,
        task
      }
    */

    io.to(`workspace:${data.workspaceId}`).emit(
      "task:due-date-updated",
      data.task
    );
  });

  // ================= ARCHIVE TASK =================

  socket.on("task:archive", (data) => {
    io.to(`workspace:${data.workspaceId}`).emit(
      "task:archived",
      data.task
    );
  });

  // ================= RESTORE TASK =================

  socket.on("task:restore", (data) => {
    io.to(`workspace:${data.workspaceId}`).emit(
      "task:restored",
      data.task
    );
  });
};
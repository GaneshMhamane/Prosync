const taskSocket = require("./task.socket");
const commentSocket = require("./comment.socket");
const notificationSocket = require("./notification.socket");
const boardSocket = require("./board.socket");
const userSocket = require("./user.socket");

module.exports = (io) => {
  io.on("connection", (socket) => {
    // =========================
    // USER CONNECTED
    // =========================

    console.log(
      `✅ ${socket.user.firstName} (${socket.user.email}) connected`
    );

    // =========================
    // JOIN WORKSPACE
    // =========================

    socket.on("join-workspace", (workspaceId) => {
      socket.join(`workspace:${workspaceId}`);

      console.log(
        `${socket.user.firstName} joined workspace:${workspaceId}`
      );
    });

    // =========================
    // JOIN PROJECT
    // =========================

    socket.on("join-project", (projectId) => {
      socket.join(`project:${projectId}`);

      console.log(
        `${socket.user.firstName} joined project:${projectId}`
      );
    });

    // =========================
    // JOIN ORGANIZATION
    // =========================

    socket.on("join-organization", (organizationId) => {
      socket.join(`organization:${organizationId}`);

      console.log(
        `${socket.user.firstName} joined organization:${organizationId}`
      );
    });

    // =========================
    // JOIN TASK
    // =========================

    socket.on("join-task", (taskId) => {
      socket.join(`task:${taskId}`);

      console.log(
        `${socket.user.firstName} joined task:${taskId}`
      );
    });

    // =========================
    // JOIN BOARD
    // =========================

    socket.on("join-board", (boardId) => {
      socket.join(`board:${boardId}`);

      console.log(
        `${socket.user.firstName} joined board:${boardId}`
      );
    });

    // =========================
    // JOIN SPRINT
    // =========================

    socket.on("join-sprint", (sprintId) => {
      socket.join(`sprint:${sprintId}`);

      console.log(
        `${socket.user.firstName} joined sprint:${sprintId}`
      );
    });

    // =========================
    // JOIN USER ROOM
    // =========================

    socket.on("join-user", (userId) => {
      socket.join(`user:${userId}`);

      console.log(
        `${socket.user.firstName} joined user:${userId}`
      );
    });

    // =========================
    // JOIN CHAT
    // =========================

    socket.on("join-chat", (chatId) => {
      socket.join(`chat:${chatId}`);

      console.log(
        `${socket.user.firstName} joined chat:${chatId}`
      );
    });

    // =========================
    // LEAVE CHAT
    // =========================

    socket.on("leave-chat", (chatId) => {
      socket.leave(`chat:${chatId}`);

      console.log(
        `${socket.user.firstName} left chat:${chatId}`
      );
    });

    // =========================
    // REGISTER SOCKET MODULES
    // =========================

    taskSocket(io, socket);
    commentSocket(io, socket);
    notificationSocket(io, socket);
    boardSocket(io, socket);
    userSocket(io, socket);

    // =========================
    // DISCONNECT
    // =========================

    socket.on("disconnect", () => {
      console.log(
        `❌ ${socket.user.firstName} (${socket.user.email}) disconnected`
      );
    });
  });
};
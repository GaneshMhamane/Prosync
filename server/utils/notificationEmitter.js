let io = null;

const setIO = (socketIO) => {
  io = socketIO;
};

const emitNotification = (
  receiverId,
  notification
) => {
  if (!io) return;

  io.to(`user:${receiverId}`).emit(
    "notification",
    notification
  );

  io.to(`user:${receiverId}`).emit(
    "notification:new",
    notification
  );
};

module.exports = {
  setIO,
  emitNotification,
};
module.exports = (io, socket) => {

    // =========================
    // NEW NOTIFICATION
    // =========================

    socket.on("notification:create", (data) => {
        /*
        data = {
            userId,
            notification
        }
        */

        io.to(`user:${data.userId}`).emit(
            "notification:new",
            data.notification
        );
    });

    // =========================
    // NOTIFICATION READ
    // =========================

    socket.on("notification:read", (data) => {
        /*
        data = {
            userId,
            notificationId
        }
        */

        io.to(`user:${data.userId}`).emit(
            "notification:read",
            {
                notificationId: data.notificationId
            }
        );
    });

    // =========================
    // MARK ALL READ
    // =========================

    socket.on("notification:read-all", (data) => {

        io.to(`user:${data.userId}`).emit(
            "notification:all-read"
        );
    });

    // =========================
    // DELETE NOTIFICATION
    // =========================

    socket.on("notification:delete", (data) => {

        io.to(`user:${data.userId}`).emit(
            "notification:deleted",
            {
                notificationId: data.notificationId
            }
        );
    });

    // =========================
    // CLEAR ALL
    // =========================

    socket.on("notification:clear", (data) => {

        io.to(`user:${data.userId}`).emit(
            "notification:cleared"
        );
    });

    // =========================
    // UNREAD COUNT
    // =========================

    socket.on("notification:count", (data) => {

        io.to(`user:${data.userId}`).emit(
            "notification:count",
            {
                unreadCount: data.unreadCount
            }
        );
    });

};
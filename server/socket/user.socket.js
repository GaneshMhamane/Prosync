const onlineUsers = new Map();

module.exports = (io, socket) => {

    // =========================
    // USER CONNECTED
    // =========================

    socket.on("user:online", (userId) => {

        onlineUsers.set(userId, socket.id);

        socket.join(`user:${userId}`);

        io.emit(
            "users:online",
            Array.from(onlineUsers.keys())
        );

        io.emit("user:status", {
            userId,
            status: "online"
        });

        console.log(`${userId} is online`);
    });

    // =========================
    // USER OFFLINE
    // =========================

    socket.on("user:offline", (userId) => {

        onlineUsers.delete(userId);

        io.emit(
            "users:online",
            Array.from(onlineUsers.keys())
        );

        io.emit("user:status", {
            userId,
            status: "offline"
        });

        console.log(`${userId} is offline`);
    });

    // =========================
    // USER STATUS
    // =========================

    socket.on("user:status", (data) => {
        /*
            data = {
                userId,
                status
            }

            status:
            online
            away
            busy
            offline
        */

        io.emit(
            "user:status",
            data
        );
    });

    // =========================
    // PROFILE UPDATED
    // =========================

    socket.on("user:update-profile", (data) => {

        io.to(`user:${data.userId}`).emit(
            "user:profile-updated",
            data.profile
        );

    });

    // =========================
    // USER JOINED WORKSPACE
    // =========================

    socket.on("user:joined-workspace", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "workspace:user-joined",
            {
                userId: data.userId,
                workspaceId: data.workspaceId
            }
        );

    });

    // =========================
    // USER LEFT WORKSPACE
    // =========================

    socket.on("user:left-workspace", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "workspace:user-left",
            {
                userId: data.userId,
                workspaceId: data.workspaceId
            }
        );

    });

    // =========================
    // USER ACTIVE
    // =========================

    socket.on("user:active", (userId) => {

        io.emit("user:active", {
            userId,
            lastSeen: new Date()
        });

    });

    // =========================
    // DISCONNECT
    // =========================

    socket.on("disconnect", () => {

        let disconnectedUser = null;

        for (const [userId, socketId] of onlineUsers.entries()) {

            if (socketId === socket.id) {

                disconnectedUser = userId;

                onlineUsers.delete(userId);

                break;
            }

        }

        if (disconnectedUser) {

            io.emit(
                "users:online",
                Array.from(onlineUsers.keys())
            );

            io.emit("user:status", {
                userId: disconnectedUser,
                status: "offline"
            });

            console.log(
                `${disconnectedUser} disconnected`
            );

        }

    });

};
module.exports = (io, socket) => {

    // ================= COMMENT CREATED =================

    socket.on("comment:create", (data) => {
        /*
        data = {
            workspaceId,
            projectId,
            taskId,
            comment
        }
        */

        io.to(`workspace:${data.workspaceId}`).emit(
            "comment:created",
            data.comment
        );

        io.to(`project:${data.projectId}`).emit(
            "project:comment-created",
            data.comment
        );

        io.to(`task:${data.taskId}`).emit(
            "task:comment-created",
            data.comment
        );
    });

    // ================= COMMENT UPDATED =================

    socket.on("comment:update", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "comment:updated",
            data.comment
        );

        io.to(`task:${data.taskId}`).emit(
            "task:comment-updated",
            data.comment
        );
    });

    // ================= COMMENT DELETED =================

    socket.on("comment:delete", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "comment:deleted",
            {
                commentId: data.commentId
            }
        );

        io.to(`task:${data.taskId}`).emit(
            "task:comment-deleted",
            {
                commentId: data.commentId
            }
        );
    });

    // ================= COMMENT REPLY =================

    socket.on("comment:reply", (data) => {

        io.to(`task:${data.taskId}`).emit(
            "comment:reply-added",
            data.reply
        );
    });

    // ================= COMMENT REACTION =================

    socket.on("comment:reaction", (data) => {

        io.to(`task:${data.taskId}`).emit(
            "comment:reaction-added",
            data
        );
    });

    // ================= TYPING =================

    socket.on("comment:typing", (data) => {

        socket.to(`task:${data.taskId}`).emit(
            "comment:user-typing",
            {
                userId: data.userId,
                taskId: data.taskId
            }
        );
    });

    socket.on("comment:stop-typing", (data) => {

        socket.to(`task:${data.taskId}`).emit(
            "comment:user-stop-typing",
            {
                userId: data.userId,
                taskId: data.taskId
            }
        );
    });

};
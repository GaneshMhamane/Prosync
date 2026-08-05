module.exports = (io, socket) => {

    // =========================
    // BOARD CREATED
    // =========================

    socket.on("board:create", (data) => {
        /*
        data = {
            workspaceId,
            projectId,
            board
        }
        */

        io.to(`workspace:${data.workspaceId}`).emit(
            "board:created",
            data.board
        );

        io.to(`project:${data.projectId}`).emit(
            "project:board-created",
            data.board
        );
    });

    // =========================
    // BOARD UPDATED
    // =========================

    socket.on("board:update", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "board:updated",
            data.board
        );

        io.to(`board:${data.board._id}`).emit(
            "board:details-updated",
            data.board
        );
    });

    // =========================
    // BOARD DELETED
    // =========================

    socket.on("board:delete", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "board:deleted",
            {
                boardId: data.boardId
            }
        );
    });

    // =========================
    // TASK MOVED
    // Drag & Drop
    // =========================

    socket.on("board:task-move", (data) => {
        /*
        data = {
            boardId,
            taskId,
            sourceColumn,
            destinationColumn,
            position
        }
        */

        io.to(`board:${data.boardId}`).emit(
            "board:task-moved",
            data
        );
    });

    // =========================
    // COLUMN CREATED
    // =========================

    socket.on("board:column-create", (data) => {

        io.to(`board:${data.boardId}`).emit(
            "board:column-created",
            data.column
        );
    });

    // =========================
    // COLUMN UPDATED
    // =========================

    socket.on("board:column-update", (data) => {

        io.to(`board:${data.boardId}`).emit(
            "board:column-updated",
            data.column
        );
    });

    // =========================
    // COLUMN DELETED
    // =========================

    socket.on("board:column-delete", (data) => {

        io.to(`board:${data.boardId}`).emit(
            "board:column-deleted",
            {
                columnId: data.columnId
            }
        );
    });

    // =========================
    // COLUMN REORDER
    // =========================

    socket.on("board:column-reorder", (data) => {

        io.to(`board:${data.boardId}`).emit(
            "board:columns-reordered",
            data.columns
        );
    });

    // =========================
    // TASK ORDER CHANGED
    // =========================

    socket.on("board:task-reorder", (data) => {

        io.to(`board:${data.boardId}`).emit(
            "board:tasks-reordered",
            data.tasks
        );
    });

    // =========================
    // BOARD ARCHIVED
    // =========================

    socket.on("board:archive", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "board:archived",
            data.board
        );
    });

    // =========================
    // BOARD RESTORED
    // =========================

    socket.on("board:restore", (data) => {

        io.to(`workspace:${data.workspaceId}`).emit(
            "board:restored",
            data.board
        );
    });

};
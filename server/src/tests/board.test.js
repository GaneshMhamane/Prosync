const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Board API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let boardId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Board",
      lastName: "Owner",
      username: "boardowner",
      email: "board@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "board@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Board Workspace",
        description: "Kanban Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Board Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Board Task",
        projectId,
        status: "Todo",
      });

    taskId = task.body.task._id;

    // Board
    const board = await request(app)
      .post("/api/boards")
      .set("Authorization", `Bearer ${token}`)
      .send({
        workspace: workspaceId,
        project: projectId,
        name: "Development Board",
      });

    boardId = board.body.board._id;
  });

  // ================= CREATE =================

  test("should create a board", async () => {
    const res = await request(app)
      .post("/api/boards")
      .set("Authorization", `Bearer ${token}`)
      .send({
        workspace: workspaceId,
        project: projectId,
        name: "QA Board",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.board.name).toBe("QA Board");
  });

  // ================= GET PROJECT BOARDS =================

  test("should get project boards", async () => {
    const res = await request(app)
      .get(`/api/boards/project/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.boards)).toBe(true);
  });

  // ================= GET BOARD =================

  test("should get board by id", async () => {
    const res = await request(app)
      .get(`/api/boards/${boardId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.board._id).toBe(boardId);
  });

  // ================= UPDATE =================

  test("should update board", async () => {
    const res = await request(app)
      .put(`/api/boards/${boardId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Board",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.board.name).toBe("Updated Board");
  });

  // ================= GET BOARD TASKS =================

  test("should get board tasks", async () => {
    const res = await request(app)
      .get(`/api/boards/${boardId}/tasks`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= MOVE TASK =================

  test("should move task", async () => {
    const res = await request(app)
      .patch(`/api/boards/task/${taskId}/move`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        status: "In Progress",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.task.status).toBe("In Progress");
  });

  // ================= BULK MOVE =================

  test("should bulk move tasks", async () => {
    const res = await request(app)
      .patch("/api/boards/tasks/bulk-move")
      .set("Authorization", `Bearer ${token}`)
      .send({
        taskIds: [taskId],
        status: "Done",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= STATS =================

  test("should get board stats", async () => {
    const res = await request(app)
      .get(`/api/boards/${boardId}/stats`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.stats).toHaveProperty("Todo");
    expect(res.body.stats).toHaveProperty("In Progress");
    expect(res.body.stats).toHaveProperty("Review");
    expect(res.body.stats).toHaveProperty("Done");
  });

  // ================= DELETE =================

  test("should delete board", async () => {
    const res = await request(app)
      .delete(`/api/boards/${boardId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app).get(`/api/boards/${boardId}`);

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Subtask API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let subtaskId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Subtask",
      lastName: "Owner",
      username: "subtaskowner",
      email: "subtask@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "subtask@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Subtask Workspace",
        description: "Testing Subtasks",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Subtask Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Parent Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Parent Task",
        projectId,
      });

    taskId = task.body.task._id;

    // Create initial subtask
    const subtask = await request(app)
      .post(`/api/subtasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Initial Subtask",
        description: "Testing",
        priority: "Medium",
      });

    subtaskId = subtask.body.subtask._id;
  });

  // ================= CREATE =================

  test("should create a subtask", async () => {
    const res = await request(app)
      .post(`/api/subtasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Another Subtask",
        description: "Created by test",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.subtask.title).toBe("Another Subtask");
  });

  // ================= GET =================

  test("should get all subtasks", async () => {
    const res = await request(app)
      .get(`/api/subtasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.subtasks)).toBe(true);
  });

  // ================= UPDATE =================

  test("should update a subtask", async () => {
    const res = await request(app)
      .put(`/api/subtasks/${subtaskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Updated Subtask",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.subtask.title).toBe("Updated Subtask");
  });

  // ================= STATUS =================

  test("should update subtask status", async () => {
    const res = await request(app)
      .patch(`/api/subtasks/${subtaskId}/status`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        status: "Done",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.subtask.status).toBe("Done");
  });

  // ================= PROGRESS =================

  test("should get task progress", async () => {
    const res = await request(app)
      .get(`/api/subtasks/progress/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(typeof res.body.progress).toBe("number");
  });

  // ================= DELETE =================

  test("should delete a subtask", async () => {
    const res = await request(app)
      .delete(`/api/subtasks/${subtaskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get(`/api/subtasks/${taskId}`);

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
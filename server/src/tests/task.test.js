const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Task API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;

  beforeAll(async () => {
    // Register User
    await request(app).post("/api/auth/register").send({
      firstName: "Task",
      lastName: "Owner",
      username: "taskowner",
      email: "task@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "task@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Create Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Task Workspace",
        description: "Workspace for Task Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Create Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Task Project",
        description: "Project for Task Testing",
        workspaceId,
      });

    projectId = project.body.project._id;
  });

  // ================= CREATE =================

  test("should create task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Build Login API",
        description: "Implement authentication endpoints",
        projectId,
        priority: "High",
        status: "Todo",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.task).toBeDefined();

    taskId = res.body.task._id;
  });

  // ================= GET ALL =================

  test("should get all tasks", async () => {
    const res = await request(app)
      .get("/api/tasks")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= GET BY ID =================

  test("should get task by id", async () => {
    const res = await request(app)
      .get(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.task._id).toBe(taskId);
  });

  // ================= UPDATE =================

  test("should update task", async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Updated Login API",
        priority: "Critical",
        status: "In Progress",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.task.title).toBe("Updated Login API");
  });

  // ================= ARCHIVE =================

  test("should archive task", async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get("/api/tasks");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
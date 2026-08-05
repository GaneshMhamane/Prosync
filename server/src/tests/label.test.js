const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Label API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let labelId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Label",
      lastName: "Owner",
      username: "labelowner",
      email: "label@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "label@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Label Workspace",
        description: "Testing Labels",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Label Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task with Label",
        projectId,
      });

    taskId = task.body.task._id;

    // Label
    const label = await request(app)
      .post("/api/labels")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Bug",
        color: "#FF0000",
        workspace: workspaceId,
      });

    labelId = label.body.label._id;
  });

  // ================= CREATE =================

  test("should create a label", async () => {
    const res = await request(app)
      .post("/api/labels")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Feature",
        color: "#00AAFF",
        workspace: workspaceId,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.label.name).toBe("Feature");
  });

  // ================= GET =================

  test("should get labels", async () => {
    const res = await request(app)
      .get(`/api/labels/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.labels)).toBe(true);
  });

  // ================= UPDATE =================

  test("should update a label", async () => {
    const res = await request(app)
      .put(`/api/labels/${labelId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Bug",
        color: "#000000",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.label.name).toBe("Updated Bug");
  });

  // ================= ASSIGN =================

  test("should assign label to task", async () => {
    const res = await request(app)
      .post(`/api/labels/assign/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        labelId,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= REMOVE =================

  test("should remove label from task", async () => {
    const res = await request(app)
      .delete(`/api/labels/assign/${taskId}/${labelId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= DELETE =================

  test("should delete label", async () => {
    const res = await request(app)
      .delete(`/api/labels/${labelId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get(
      `/api/labels/${workspaceId}`
    );

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
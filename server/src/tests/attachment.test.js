const request = require("supertest");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const app = require("../app");

describe("Attachment API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let attachmentId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Attachment",
      lastName: "Owner",
      username: "attachmentowner",
      email: "attachment@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "attachment@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Attachment Workspace",
        description: "Testing Attachments",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Attachment Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Attachment Task",
        projectId,
      });

    taskId = task.body.task._id;

    // Create temporary file
    const uploadDir = path.join(__dirname, "fixtures");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    fs.writeFileSync(
      path.join(uploadDir, "sample.txt"),
      "Hello Attachment"
    );
  });

  // ================= UPLOAD =================

  test("should upload attachment", async () => {
    const res = await request(app)
      .post(`/api/attachments/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .attach(
        "file",
        path.join(__dirname, "fixtures", "sample.txt")
      );

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    attachmentId = res.body.attachment._id;
  });

  // ================= GET =================

  test("should get task attachments", async () => {
    const res = await request(app)
      .get(`/api/attachments/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.attachments)).toBe(true);
  });

  // ================= DELETE =================

  test("should delete attachment", async () => {
    const res = await request(app)
      .delete(`/api/attachments/${attachmentId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= NO FILE =================

  test("should reject upload without file", async () => {
    const res = await request(app)
      .post(`/api/attachments/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(400);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app)
      .get(`/api/attachments/${taskId}`);

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  const uploadDir = path.join(__dirname, "fixtures");

  if (fs.existsSync(path.join(uploadDir, "sample.txt"))) {
    fs.unlinkSync(path.join(uploadDir, "sample.txt"));
  }

  await mongoose.connection.close();
});
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Comment API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let commentId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Comment",
      lastName: "Owner",
      username: "commentowner",
      email: "comment@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "comment@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Comment Workspace",
        description: "Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Comment Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Comment Task",
        projectId,
      });

    taskId = task.body.task._id;
  });

  // ================= CREATE =================

  test("should create comment", async () => {
    const res = await request(app)
      .post("/api/comments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        taskId,
        comment: "This is my first comment.",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    commentId = res.body.comment._id;
  });

  // ================= GET =================

  test("should get comments by task", async () => {
    const res = await request(app)
      .get(`/api/comments/task/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.comments)).toBe(true);
  });

  // ================= UPDATE =================

  test("should update comment", async () => {
    const res = await request(app)
      .put(`/api/comments/${commentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        content: "Updated comment.",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.comment.content).toBe("Updated comment.");
  });

  // ================= DELETE =================

  test("should delete comment", async () => {
    const res = await request(app)
      .delete(`/api/comments/${commentId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get(
      `/api/comments/task/${taskId}`
    );

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});

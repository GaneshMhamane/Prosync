const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Activity API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;

  beforeAll(async () => {
    // Register User
    await request(app).post("/api/auth/register").send({
      firstName: "Activity",
      lastName: "Owner",
      username: "activityowner",
      email: "activity@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "activity@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Create Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Activity Workspace",
        description: "Testing Activity",
      });

    workspaceId = workspace.body.workspace._id;

    // Create Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Activity Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Create Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Activity Task",
        projectId,
      });

    taskId = task.body.task._id;
  });

  // ================= WORKSPACE =================

  test("should get workspace activities", async () => {
    const res = await request(app)
      .get(`/api/activity/workspace/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.activities)).toBe(true);
  });

  // ================= PROJECT =================

  test("should get project activities", async () => {
    const res = await request(app)
      .get(`/api/activity/project/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.activities)).toBe(true);
  });

  // ================= TASK =================

  test("should get task activities", async () => {
    const res = await request(app)
      .get(`/api/activity/task/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.activities)).toBe(true);
  });

  // ================= INVALID ID =================

  test("should return 200 with empty array for invalid workspace id", async () => {
    const id = new mongoose.Types.ObjectId();

    const res = await request(app)
      .get(`/api/activity/workspace/${id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.activities)).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get(
      `/api/activity/workspace/${workspaceId}`
    );

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
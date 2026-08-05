const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Time Tracking API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let timeEntryId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Time",
      lastName: "Owner",
      username: "timeowner",
      email: "time@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "time@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Time Workspace",
        description: "Time Tracking Test",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Time Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Track Time Task",
        projectId,
      });

    taskId = task.body.task._id;
  });

  // ================= START TIMER =================

  test("should start timer", async () => {
    const res = await request(app)
      .post(`/api/time/start/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        description: "Working on authentication",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    timeEntryId = res.body.timer._id;
  });

  // ================= GET TASK ENTRIES =================

  test("should get task time entries", async () => {
    const res = await request(app)
      .get(`/api/time/task/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.entries)).toBe(true);
  });

  // ================= STOP TIMER =================

  test("should stop timer", async () => {
    const res = await request(app)
      .patch(`/api/time/stop/${timeEntryId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.timer.isRunning).toBe(false);
  });

  // ================= MANUAL LOG =================

  test("should create manual time log", async () => {
    const res = await request(app)
      .post(`/api/time/log/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        startTime: "2026-08-10T10:00:00Z",
        endTime: "2026-08-10T11:30:00Z",
        description: "Bug fixing",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.entry.duration).toBe(90);
  });

  // ================= USER HISTORY =================

  test("should get user time history", async () => {
    const res = await request(app)
      .get("/api/time/user")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.history)).toBe(true);
  });

  // ================= TOTAL TIME =================

  test("should get task total time", async () => {
    const res = await request(app)
      .get(`/api/time/total/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(typeof res.body.totalMinutes).toBe("number");
    expect(typeof res.body.totalHours).toBe("number");
  });

  // ================= DELETE =================

  test("should delete time entry", async () => {
    const entries = await request(app)
      .get(`/api/time/task/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    const id = entries.body.entries[0]._id;

    const res = await request(app)
      .delete(`/api/time/${id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app)
      .get("/api/time/user");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
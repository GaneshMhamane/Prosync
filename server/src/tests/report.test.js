const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Reports API", () => {
  let token;
  let workspaceId;
  let projectId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Report",
      lastName: "Owner",
      username: "reportowner",
      email: "report@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "report@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Reports Workspace",
        description: "Reports Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Reports Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Sample Tasks
    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task 1",
        projectId,
        status: "Todo",
      });

    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task 2",
        projectId,
        status: "In Progress",
      });

    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task 3",
        projectId,
        status: "Done",
      });
  });

  // ================= DASHBOARD =================

  test("should get dashboard statistics", async () => {
    const res = await request(app)
      .get("/api/reports/dashboard")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    expect(res.body.stats).toHaveProperty("totalTasks");
    expect(res.body.stats).toHaveProperty("completedTasks");
    expect(res.body.stats).toHaveProperty("todoTasks");
    expect(res.body.stats).toHaveProperty("inProgressTasks");
    expect(res.body.stats).toHaveProperty("overdueTasks");
  });

  // ================= STATUS CHART =================

  test("should get task status chart", async () => {
    const res = await request(app)
      .get("/api/reports/status-chart")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // ================= PRODUCTIVITY =================

  test("should get user productivity report", async () => {
    const res = await request(app)
      .get("/api/reports/user-productivity")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.report)).toBe(true);
  });

  // ================= PROJECT PROGRESS =================

  test("should get project progress report", async () => {
    const res = await request(app)
      .get("/api/reports/project-progress")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.report)).toBe(true);
  });

  // ================= TIME TRACKING =================

  test("should get time tracking report", async () => {
    const res = await request(app)
      .get("/api/reports/time-tracking")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.report)).toBe(true);
  });

  // ================= MONTHLY ANALYTICS =================

  test("should get monthly analytics", async () => {
    const res = await request(app)
      .get("/api/reports/monthly-analytics")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.report)).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app).get("/api/reports/dashboard");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
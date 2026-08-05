const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Dashboard API", () => {
  let token;
  let workspaceId;
  let projectId;

  beforeAll(async () => {
    // Register User
    await request(app).post("/api/auth/register").send({
      firstName: "Dashboard",
      lastName: "Owner",
      username: "dashboardowner",
      email: "dashboard@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "dashboard@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Dashboard Workspace",
        description: "Testing Dashboard",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Dashboard Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task 1
    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task One",
        projectId,
        status: "Todo",
        priority: "High",
      });

    // Task 2
    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Task Two",
        projectId,
        status: "Done",
        priority: "Medium",
      });
  });

  // ================= OVERVIEW =================

  test("should get dashboard overview", async () => {
    const res = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    expect(res.body.overview).toHaveProperty("totalWorkspaces");
    expect(res.body.overview).toHaveProperty("totalProjects");
    expect(res.body.overview).toHaveProperty("totalTasks");
  });

  // ================= STATUS =================

  test("should get task status analytics", async () => {
    const res = await request(app)
      .get("/api/dashboard/tasks-by-status")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= PRIORITY =================

  test("should get task priority analytics", async () => {
    const res = await request(app)
      .get("/api/dashboard/tasks-by-priority")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= OVERDUE =================

  test("should get overdue tasks", async () => {
    const res = await request(app)
      .get("/api/dashboard/overdue")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= PROGRESS =================

  test("should get dashboard progress", async () => {
    const res = await request(app)
      .get("/api/dashboard/progress")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    expect(res.body.progress).toHaveProperty("total");
    expect(res.body.progress).toHaveProperty("completed");
    expect(res.body.progress).toHaveProperty("percentage");
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app)
      .get("/api/dashboard/overview");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
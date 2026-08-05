const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Search API", () => {
  let token;
  let workspaceId;
  let projectId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Search",
      lastName: "Owner",
      username: "searchowner",
      email: "search@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "search@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Search Workspace",
        description: "Testing Search",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Search Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task 1
    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Build Login API",
        description: "JWT Authentication",
        projectId,
        status: "Todo",
        priority: "High",
      });

    // Task 2
    await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Build Dashboard",
        description: "Analytics Screen",
        projectId,
        status: "Done",
        priority: "Medium",
      });
  });

  // ================= ALL =================

  test("should search all tasks", async () => {
    const res = await request(app)
      .get("/api/search")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.tasks)).toBe(true);
  });

  // ================= KEYWORD =================

  test("should search by keyword", async () => {
    const res = await request(app)
      .get("/api/search?keyword=Login")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= STATUS =================

  test("should filter by status", async () => {
    const res = await request(app)
      .get("/api/search?status=Todo")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= PRIORITY =================

  test("should filter by priority", async () => {
    const res = await request(app)
      .get("/api/search?priority=High")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= PROJECT =================

  test("should filter by project", async () => {
    const res = await request(app)
      .get(`/api/search?project=${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= PAGINATION =================

  test("should support pagination", async () => {
    const res = await request(app)
      .get("/api/search?page=1&limit=5")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.page).toBe(1);
  });

  // ================= SORT =================

  test("should sort by priority", async () => {
    const res = await request(app)
      .get("/api/search?sort=priority")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app)
      .get("/api/search");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Audit Log API", () => {
  let token;
  let userId;
  let workspaceId;
  let projectId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Audit",
      lastName: "Owner",
      username: "auditowner",
      email: "audit@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "audit@test.com",
        password: "Password@123",
      });

    token = login.body.token;
    userId = login.body.user._id;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Audit Workspace",
        description: "Audit Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Audit Project",
        workspaceId,
      });

    projectId = project.body.project._id;
  });

  // ================= CREATE =================

  test("should create audit log", async () => {
    const res = await request(app)
      .post("/api/audit")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user: userId,
        workspace: workspaceId,
        project: projectId,
        action: "TASK_CREATED",
        entityType: "Task",
        description: "Created first task",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.auditLog.action).toBe("TASK_CREATED");
  });

  // ================= WORKSPACE LOGS =================

  test("should get workspace audit logs", async () => {
    const res = await request(app)
      .get(`/api/audit/workspace/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.logs)).toBe(true);
  });

  // ================= USER LOGS =================

  test("should get user audit logs", async () => {
    const res = await request(app)
      .get(`/api/audit/user/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.logs)).toBe(true);
  });

  // ================= PROJECT LOGS =================

  test("should get project audit logs", async () => {
    const res = await request(app)
      .get(`/api/audit/project/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.logs)).toBe(true);
  });

  // ================= FILTER ACTION =================

  test("should filter audit logs by action", async () => {
    const res = await request(app)
      .get(`/api/audit/workspace/${workspaceId}/action`)
      .query({
        action: "TASK_CREATED",
      })
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= FILTER DATE =================

  test("should filter audit logs by date", async () => {
    const today = new Date().toISOString().split("T")[0];

    const res = await request(app)
      .get(`/api/audit/workspace/${workspaceId}/date`)
      .query({
        startDate: today,
        endDate: today,
      })
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= CLEANUP =================

  test("should cleanup old audit logs", async () => {
    const res = await request(app)
      .delete("/api/audit/cleanup")
      .query({
        days: 365,
      })
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app).get(
      `/api/audit/workspace/${workspaceId}`
    );

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
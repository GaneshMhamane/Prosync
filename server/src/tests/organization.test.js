const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Organization API", () => {
  let token;
  let userId;
  let workspaceId;
  let organizationId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Organization",
      lastName: "Owner",
      username: "organizationowner",
      email: "organization@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "organization@test.com",
        password: "Password@123",
      });

    token = login.body.token;
    userId = login.body.user._id;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Organization Workspace",
        description: "Workspace for Organization",
      });

    workspaceId = workspace.body.workspace._id;
  });

  // ================= CREATE =================

  test("should create organization", async () => {
    const res = await request(app)
      .post("/api/organizations")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "OpenAI Organization",
        description: "Testing organization",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    organizationId = res.body.organization._id;
  });

  // ================= GET MY ORGANIZATIONS =================

  test("should get my organizations", async () => {
    const res = await request(app)
      .get("/api/organizations")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.organizations)).toBe(true);
  });

  // ================= GET BY ID =================

  test("should get organization by id", async () => {
    const res = await request(app)
      .get(`/api/organizations/${organizationId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UPDATE =================

  test("should update organization", async () => {
    const res = await request(app)
      .put(`/api/organizations/${organizationId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        description: "Updated Description",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= ADD WORKSPACE =================

  test("should add workspace", async () => {
    const res = await request(app)
      .post(`/api/organizations/${organizationId}/workspaces`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        workspaceId,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= REMOVE WORKSPACE =================

  test("should remove workspace", async () => {
    const res = await request(app)
      .delete(
        `/api/organizations/${organizationId}/workspaces/${workspaceId}`
      )
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= DELETE =================

  test("should archive organization", async () => {
    const res = await request(app)
      .delete(`/api/organizations/${organizationId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app)
      .get("/api/organizations");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
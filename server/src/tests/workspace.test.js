const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Workspace API", () => {
  let token;
  let workspaceId;

  beforeAll(async () => {
    await request(app).post("/api/auth/register").send({
      firstName: "Workspace",
      lastName: "Owner",
      username: "workspaceowner",
      email: "workspace@test.com",
      password: "Password@123",
    });

    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "workspace@test.com",
        password: "Password@123",
      });

    token = login.body.token;
  });

  // ================= CREATE =================

  test("should create workspace", async () => {
    const res = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Development",
        description: "Backend Team",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.workspace).toBeDefined();

    workspaceId = res.body.workspace._id;
  });

  // ================= GET ALL =================

  test("should get all workspaces", async () => {
    const res = await request(app)
      .get("/api/workspaces")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.workspaces)).toBe(true);
  });

  // ================= GET BY ID =================

  test("should get workspace by id", async () => {
    const res = await request(app)
      .get(`/api/workspaces/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.workspace._id).toBe(workspaceId);
  });

  // ================= UPDATE =================

  test("should update workspace", async () => {
    const res = await request(app)
      .put(`/api/workspaces/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Workspace",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= DELETE =================

  test("should archive workspace", async () => {
    const res = await request(app)
      .delete(`/api/workspaces/${workspaceId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get("/api/workspaces");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
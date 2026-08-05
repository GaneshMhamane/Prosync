const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Role API", () => {
  let token;
  let userId;
  let roleId;

  beforeAll(async () => {
    // Register User
    await request(app)
      .post("/api/auth/register")
      .send({
        firstName: "Role",
        lastName: "Admin",
        username: "roleadmin",
        email: "role@test.com",
        password: "Password@123",
      });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "role@test.com",
        password: "Password@123",
      });

    token = login.body.token;
    userId = login.body.user._id;
  });

  // ================= CREATE ROLE =================

  test("should create role", async () => {
    const res = await request(app)
      .post("/api/roles")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Project Manager",
        description: "Manages projects",
        permissions: [
          "project:create",
          "project:update",
          "task:create",
          "task:update",
        ],
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.role.name).toBe("Project Manager");

    roleId = res.body.role._id;
  });

  // ================= GET ALL ROLES =================

  test("should get all roles", async () => {
    const res = await request(app)
      .get("/api/roles")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.roles)).toBe(true);
  });

  // ================= GET ROLE BY ID =================

  test("should get role by id", async () => {
    const res = await request(app)
      .get(`/api/roles/${roleId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.role._id).toBe(roleId);
  });

  // ================= UPDATE ROLE =================

  test("should update role", async () => {
    const res = await request(app)
      .put(`/api/roles/${roleId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        description: "Updated Description",
        permissions: [
          "project:create",
          "project:update",
          "project:delete",
          "task:create",
        ],
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= ASSIGN ROLE =================

  test("should assign role to user", async () => {
    const res = await request(app)
      .post("/api/roles/assign")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userId,
        roleId,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= GET MY PERMISSIONS =================

  test("should get current user permissions", async () => {
    const res = await request(app)
      .get("/api/roles/my-permissions")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.permissions)).toBe(true);
  });

  // ================= REMOVE ROLE =================

  test("should remove role from user", async () => {
    const res = await request(app)
      .delete("/api/roles/remove")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userId,
        roleId,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= DELETE ROLE =================

  test("should archive role", async () => {
    const res = await request(app)
      .delete(`/api/roles/${roleId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized requests", async () => {
    const res = await request(app)
      .get("/api/roles");

    expect(res.statusCode).toBe(401);
  });

  // ================= INVALID ROLE =================

  test("should return 404 for invalid role id", async () => {
    const fakeId =
      new mongoose.Types.ObjectId();

    const res = await request(app)
      .get(`/api/roles/${fakeId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(404);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
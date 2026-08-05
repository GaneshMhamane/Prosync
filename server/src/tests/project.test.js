const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Project API", () => {
  let token;
  let workspaceId;
  let projectId;

  beforeAll(async () => {
    await request(app).post("/api/auth/register").send({
      firstName: "Project",
      lastName: "Owner",
      username: "projectowner",
      email: "project@test.com",
      password: "Password@123",
    });

    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "project@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Workspace",
        description: "Testing",
      });

    workspaceId = workspace.body.workspace._id;
  });

  test("should create project", async () => {
    const res = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Project Alpha",
        description: "Enterprise Project",
        workspaceId,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    projectId = res.body.project._id;
  });

  test("should get all projects", async () => {
    const res = await request(app)
      .get("/api/projects")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.projects)).toBe(true);
  });

  test("should get project by id", async () => {
    const res = await request(app)
      .get(`/api/projects/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.project._id).toBe(projectId);
  });

  test("should update project", async () => {
    const res = await request(app)
      .put(`/api/projects/${projectId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Project",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("should archive project", async () => {
    const res = await request(app)
      .delete(`/api/projects/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("should reject request without token", async () => {
    const res = await request(app).get("/api/projects");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
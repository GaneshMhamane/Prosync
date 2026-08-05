const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Sprint API", () => {
  let token;
  let workspaceId;
  let projectId;
  let taskId;
  let sprintId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Sprint",
      lastName: "Owner",
      username: "sprintowner",
      email: "sprint@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "sprint@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Workspace
    const workspace = await request(app)
      .post("/api/workspaces")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Sprint Workspace",
        description: "Sprint Testing",
      });

    workspaceId = workspace.body.workspace._id;

    // Project
    const project = await request(app)
      .post("/api/projects")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Sprint Project",
        workspaceId,
      });

    projectId = project.body.project._id;

    // Task
    const task = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Sprint Task",
        projectId,
      });

    taskId = task.body.task._id;

    // Sprint
    const sprint = await request(app)
      .post("/api/sprints")
      .set("Authorization", `Bearer ${token}`)
      .send({
        workspace: workspaceId,
        project: projectId,
        name: "Sprint 1",
        goal: "Complete Backend",
        startDate: "2026-08-01",
        endDate: "2026-08-14",
      });

    sprintId = sprint.body.sprint._id;
  });

  // ================= CREATE =================

  test("should create sprint", async () => {
    const res = await request(app)
      .post("/api/sprints")
      .set("Authorization", `Bearer ${token}`)
      .send({
        workspace: workspaceId,
        project: projectId,
        name: "Sprint 2",
        goal: "Testing Sprint",
        startDate: "2026-09-01",
        endDate: "2026-09-14",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.sprint.name).toBe("Sprint 2");
  });

  // ================= GET PROJECT =================

  test("should get project sprints", async () => {
    const res = await request(app)
      .get(`/api/sprints/project/${projectId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.sprints)).toBe(true);
  });

  // ================= GET ONE =================

  test("should get sprint by id", async () => {
    const res = await request(app)
      .get(`/api/sprints/${sprintId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.sprint._id).toBe(sprintId);
  });

  // ================= UPDATE =================

  test("should update sprint", async () => {
    const res = await request(app)
      .put(`/api/sprints/${sprintId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        goal: "Updated Goal",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.sprint.goal).toBe("Updated Goal");
  });

  // ================= START =================

  test("should start sprint", async () => {
    const res = await request(app)
      .patch(`/api/sprints/${sprintId}/start`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.sprint.status).toBe("ACTIVE");
  });

  // ================= ADD TASK =================

  test("should add task to sprint", async () => {
    const res = await request(app)
      .post(`/api/sprints/${sprintId}/tasks`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        taskIds: [taskId],
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= REMOVE TASK =================

  test("should remove task from sprint", async () => {
    const res = await request(app)
      .delete(`/api/sprints/${sprintId}/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= COMPLETE =================

  test("should complete sprint", async () => {
    const res = await request(app)
      .patch(`/api/sprints/${sprintId}/complete`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.sprint.status).toBe("COMPLETED");
  });

  // ================= UNAUTHORIZED =================

  test("should reject unauthorized request", async () => {
    const res = await request(app).get(
      `/api/sprints/${sprintId}`
    );

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
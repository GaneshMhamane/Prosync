const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Notification API", () => {
  let token;
  let notificationId;

  beforeAll(async () => {
    // Register
    await request(app).post("/api/auth/register").send({
      firstName: "Notification",
      lastName: "Owner",
      username: "notificationowner",
      email: "notification@test.com",
      password: "Password@123",
    });

    // Login
    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "notification@test.com",
        password: "Password@123",
      });

    token = login.body.token;

    // Create Test Notification
    const create = await request(app)
      .post("/api/notifications/test")
      .set("Authorization", `Bearer ${token}`);

    notificationId = create.body.notification._id;
  });

  // ================= GET =================

  test("should get notifications", async () => {
    const res = await request(app)
      .get("/api/notifications")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.notifications)).toBe(true);
  });

  // ================= COUNT =================

  test("should get unread notification count", async () => {
    const res = await request(app)
      .get("/api/notifications/count")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(typeof res.body.unread).toBe("number");
  });

  // ================= MARK READ =================

  test("should mark notification as read", async () => {
    const res = await request(app)
      .put(`/api/notifications/read/${notificationId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.notification.isRead).toBe(true);
  });

  // ================= MARK ALL =================

  test("should mark all notifications as read", async () => {
    const res = await request(app)
      .put("/api/notifications/read-all")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= DELETE =================

  test("should delete notification", async () => {
    const res = await request(app)
      .delete(`/api/notifications/${notificationId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  // ================= UNAUTHORIZED =================

  test("should reject request without token", async () => {
    const res = await request(app).get("/api/notifications");

    expect(res.statusCode).toBe(401);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
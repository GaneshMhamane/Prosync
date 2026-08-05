const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("Authentication API", () => {

    const user = {
        name: "Test User",
        email: "test@example.com",
        password: "Password@123"
    };

    describe("POST /api/auth/register", () => {

        it("should register a new user", async () => {

            const res = await request(app)
                .post("/api/auth/register")
                .send(user);

            expect(res.statusCode).toBe(201);

            expect(res.body).toHaveProperty("success", true);
        });

        it("should not register duplicate email", async () => {

            await request(app)
                .post("/api/auth/register")
                .send(user);

            const res = await request(app)
                .post("/api/auth/register")
                .send(user);

            expect(res.statusCode).toBe(400);
        });

        it("should fail when email is missing", async () => {

            const res = await request(app)
                .post("/api/auth/register")
                .send({
                    name: "Test",
                    password: "Password@123"
                });

            expect(res.statusCode).toBe(400);
        });

    });

    describe("POST /api/auth/login", () => {

        beforeEach(async () => {

            await request(app)
                .post("/api/auth/register")
                .send(user);

        });

        it("should login successfully", async () => {

            const res = await request(app)
                .post("/api/auth/login")
                .send({
                    email: user.email,
                    password: user.password
                });

            expect(res.statusCode).toBe(200);

            expect(res.body).toHaveProperty("token");
        });

        it("should reject wrong password", async () => {

            const res = await request(app)
                .post("/api/auth/login")
                .send({
                    email: user.email,
                    password: "WrongPassword123"
                });

            expect(res.statusCode).toBe(401);
        });

        it("should reject unknown email", async () => {

            const res = await request(app)
                .post("/api/auth/login")
                .send({
                    email: "unknown@example.com",
                    password: "Password@123"
                });

            expect(res.statusCode).toBe(401);
        });

    });

});

afterAll(async () => {
    await mongoose.connection.close();
});
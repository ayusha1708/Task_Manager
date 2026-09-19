const request = require("supertest");
const app = require("../app");

describe("Authentication", () => {

    // Test successful user registration
    test("should register a new user", async () => {

        const response = await request(app)
            .post("/auth/register")
            .send({
                name: "Test User",
                email: "test@example.com",
                password: "Password123!"
            });

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("User registered successfully");
        expect(response.body.user.email).toBe("test@example.com");
    });


    // Test duplicate email
test("should not register an existing user", async () => {

    // First create the user
    await request(app)
        .post("/auth/register")
        .send({
            name: "Test User",
            email: "test@example.com",
            password: "Password123!"
        });

    // Now try to register the SAME email again
    const response = await request(app)
        .post("/auth/register")
        .send({
            name: "Another User",
            email: "test@example.com",
            password: "Password123!"
        });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("User already exists");
});

    // Test successful login
    test("should login with correct credentials", async () => {

        // Create the user first
        await request(app)
            .post("/auth/register")
            .send({
                name: "Login User",
                email: "login@example.com",
                password: "Password123!"
            });

        const response = await request(app)
            .post("/auth/login")
            .send({
                email: "login@example.com",
                password: "Password123!"
            });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Login successful");
        expect(response.body.token).toBeDefined();
    });


    // Test incorrect password
    test("should reject incorrect password", async () => {

        // Create the user first
        await request(app)
            .post("/auth/register")
            .send({
                name: "Wrong Password User",
                email: "wrong@example.com",
                password: "password123"
            });

        const response = await request(app)
            .post("/auth/login")
            .send({
                email: "wrong@example.com",
                password: "wrongpassword"
            });

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Invalid email or password");
    });


    // Test login with an email that does not exist
    test("should reject unknown email", async () => {

        const response = await request(app)
            .post("/auth/login")
            .send({
                email: "unknown@example.com",
                password: "password123"
            });

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Invalid email or password");
    });

});
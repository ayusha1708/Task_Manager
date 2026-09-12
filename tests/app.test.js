const request = require("supertest");
const app = require("../app");



// Basic test to check that Supertest can communicate with Express.
test("server should respond", async () => {

    const response = await request(app)
        .get("/");

    expect(response.status).toBe(404);
});
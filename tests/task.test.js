const request = require("supertest");
const app = require("../app");


// Helper function:
// Creates a user and logs them in so we get a valid JWT token.
async function registerAndLogin(
    name,
    email,
    password = "Password123!"
) {

    await request(app)
        .post("/auth/register")
        .send({
            name,
            email,
            password
        });

    const response = await request(app)
        .post("/auth/login")
        .send({
            email,
            password
        });

    return response.body.token;
}
async function registerAndLoginWithDetails(
    name,
    email,
    password = "Password123!"
) {

    const registerResponse = await request(app)
        .post("/auth/register")
        .send({
            name,
            email,
            password
        });

    const loginResponse = await request(app)
        .post("/auth/login")
        .send({
            email,
            password
        });

    return {
        userId: registerResponse.body.user.id,
        token: loginResponse.body.token
    };
}

describe("Tasks", () => {

test("should filter tasks by completed status", async () => {
    const token = await registerAndLogin(
        "Test User",
        "filter@example.com"
    );

    const first = await request(app)
        .post("/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Incomplete task"
        });

    const second = await request(app)
        .post("/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Completed task"
        });

    await request(app)
        .put(`/tasks/${second.body._id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
            completed: true
        });

    const response = await request(app)
        .get("/tasks?completed=true")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Completed task");
    expect(response.body.data[0].completed).toBe(true);
});

test("should search tasks by title", async () => {
    const token = await registerAndLogin(
        "Test User",
        "search@example.com"
    );

    await request(app)
        .post("/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Learn MongoDB" });

    await request(app)
        .post("/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Go to gym" });

    const response = await request(app)
        .get("/tasks?search=mongodb")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Learn MongoDB");
});
test("should paginate tasks", async () => {
    const token = await registerAndLogin(
        "Test User",
        "pagination@example.com"
    );

    for (let i = 1; i <= 3; i++) {
        await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({ title: `Task ${i}` });
    }

    const response = await request(app)
        .get("/tasks?page=2&limit=2")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.data).toHaveLength(1);

    expect(response.body.pagination.page).toBe(2);
    expect(response.body.pagination.limit).toBe(2);
    expect(response.body.pagination.total).toBe(3);
    expect(response.body.pagination.totalPages).toBe(2);
});
test("should reject invalid pagination values", async () => {
    const token = await registerAndLogin(
        "Test User",
        "invalidpagination@example.com"
    );

    const response = await request(app)
        .get("/tasks?page=0&limit=101")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(400);
});
test("user cannot change task ownership through update", async () => {
    // ARRANGE

   const userA = await registerAndLoginWithDetails(
    "User A",
    "usera@test.com",
    "Password123!"
);

const userB = await registerAndLoginWithDetails(
    "User B",
    "userb@test.com",
    "Password123!"
);

   const createResponse = await request(app)
    .post("/tasks")
    .set("Authorization", `Bearer ${userA.token}`)
    .send({
        title: "My Task"
    });

const taskId = createResponse.body._id;



    // ACT

   
const response = await request(app)
    .put(`/tasks/${taskId}`)
    .set("Authorization", `Bearer ${userA.token}`)
    .send({
        title: "Changed title",
        completed: true,
        user: userB.userId
    });


    // ASSERT

    expect(response.status).toBe(400);
});
    // A protected route should reject requests without a JWT.
    test("should reject unauthenticated request", async () => {

        const response = await request(app)
            .get("/tasks");

        expect(response.status).toBe(401);
    });


    // Authenticated user should be able to create a task.
    test("should create a task", async () => {

        const token = await registerAndLogin(
            "Test User",
            "test@example.com"
        );

        const response = await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn testing"
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe("Learn testing");
        expect(response.body.completed).toBe(false);
    });


    // User should only receive their own tasks.
    test("should get user's tasks", async () => {

        const token = await registerAndLogin(
            "Test User",
            "test@example.com"
        );

        await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Task 1"
            });

        await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Task 2"
            });

        const response = await request(app)
            .get("/tasks")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.data).toHaveLength(2);
        expect(response.body.pagination.total).toBe(2);
    });


    // User should be able to retrieve one of their tasks.
    test("should get a single task", async () => {

        const token = await registerAndLogin(
            "Test User",
            "test@example.com"
        );

        const created = await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Single task"
            });

        const taskId = created.body._id;

        const response = await request(app)
            .get(`/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body._id).toBe(taskId);
        expect(response.body.title).toBe("Single task");
    });


    // User should be able to update their own task.
    test("should update a task", async () => {

        const token = await registerAndLogin(
            "Test User",
            "test@example.com"
        );

        const created = await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Old title"
            });

        const taskId = created.body._id;

        const response = await request(app)
            .put(`/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "New title",
                completed: true
            });

        expect(response.status).toBe(200);
        expect(response.body.title).toBe("New title");
        expect(response.body.completed).toBe(true);
    });


    // User should be able to delete their own task.
    test("should delete a task", async () => {

        const token = await registerAndLogin(
            "Test User",
            "test@example.com"
        );

        const created = await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Delete me"
            });

        const taskId = created.body._id;

        const response = await request(app)
            .delete(`/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Task deleted");
    });


    // A user must not be able to access another user's task.
    test("should not allow access to another user's task", async () => {

        const tokenA = await registerAndLogin(
            "User A",
            "usera@example.com"
        );

        const tokenB = await registerAndLogin(
            "User B",
            "userb@example.com"
        );

        const created = await request(app)
            .post("/tasks")
            .set("Authorization", `Bearer ${tokenA}`)
            .send({
                title: "User A private task"
            });

        const taskId = created.body._id;

        const response = await request(app)
            .get(`/tasks/${taskId}`)
            .set("Authorization", `Bearer ${tokenB}`);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Task not found");
    });

});
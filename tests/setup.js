const mongoose = require("mongoose");
const connectDB = require("../config/db");

// Connect to the separate test database before running tests.
// Atlas connection can take a few seconds, so allow more time.
beforeAll(async () => {
    await connectDB(process.env.TEST_MONGO_URI);
}, 15000);

// Clear test data before every test.
// This keeps tests independent from each other.
beforeEach(async () => {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
});

// Close the database connection after all tests finish.
afterAll(async () => {
    await mongoose.connection.close();
});

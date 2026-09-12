const mongoose = require("mongoose");

require("dotenv").config();

// If no URI is provided, use the normal development database.
// Tests can pass TEST_MONGO_URI to connect to a separate test database.
async function connectDB(uri = process.env.MONGO_URI) {

    try { 

        await mongoose.connect(uri);

        console.log("MongoDB connected");

    } catch(err) {

        console.log("Database connection failed :", err.message);
        process.exit(1);

    }

};

module.exports = connectDB;
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");

const express = require("express");
const protect = require("./middleware/authMiddleware.js");

const taskRoutes = require("./routes/taskRoutes");
const middleware = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(middleware);
app.use("/auth", authRoutes);
app.use("/tasks", protect ,taskRoutes);
app.use(errorHandler);

module.exports = app;
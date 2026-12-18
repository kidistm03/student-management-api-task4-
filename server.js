// Load environment variables
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");

// Import Prisma Client
const prisma = require("./config/prisma");

// Import middleware
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

// Create Express application
const app = express();

// Get port from .env
const PORT = process.env.PORT || 5000;

// Allow server to read JSON data
app.use(express.json());

// Register middleware
app.use(logger);

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API!");
});

// Handle routes that do not exist
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server
async function startServer() {
    try {
        // Connect to PostgreSQL
        await prisma.$connect();
        console.log("Connected to PostgreSQL successfully.");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        await prisma.$disconnect();
        process.exit(1);
    }
}

// Handle application shutdown
process.on("SIGINT", async () => {
    await prisma.$disconnect();
    process.exit(0);
});

process.on("SIGTERM", async () => {
    await prisma.$disconnect();
    process.exit(0);
});

startServer();

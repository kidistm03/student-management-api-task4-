// Load environment variables
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");

// Import Prisma Client
const prisma = require("./config/prisma");

// Import middleware
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

// Import password hashing function
const { hashPassword } = require("./utils/hashPassword");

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

// Global error handler
app.use(errorHandler);

// Create admin account in PostgreSQL
async function createAdmin() {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
        console.log("Admin information is missing from .env");
        return;
    }

    const normalizedEmail = email.toLowerCase();

    // Check whether the admin email already exists
    const existingAdmin = await prisma.user.findUnique({
        where: { email: normalizedEmail }
    });

    if (existingAdmin) {
        console.log("An account with the admin email already exists.");
        return;
    }

    // Hash the admin password
    const hashedPassword = await hashPassword(password);

    // Save admin in PostgreSQL
    await prisma.user.create({
        data: {
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role: "admin"
        }
    });

    console.log("Admin account created successfully.");
}

// Start server
async function startServer() {
    try {
        // Connect to PostgreSQL
        await prisma.$connect();
        console.log("Connected to PostgreSQL successfully.");

        // Create admin account if needed
        await createAdmin();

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

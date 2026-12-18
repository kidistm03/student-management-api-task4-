
const authService = require("../services/authService");
const prisma = require("../config/prisma");

// Register a new user
async function register(req, res, next) {
    try {
        const result = await authService.registerUser(req.body);

        if (!result) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
}

// Login an existing user
async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        const result = await authService.loginUser(email, password);

        if (!result) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });

    } catch (error) {
        next(error);
    }
}

// Get the currently logged-in user
async function getMe(req, res, next) {
    try {
        // Find the user in PostgreSQL using the ID from the JWT
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
                updatedAt: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        next(error);
    }
}

// Logout a user
function logout(req, res) {
    res.status(200).json({
        success: true,
        message: "Logout successful. Please remove your token."
    });
}

module.exports = { register, login, getMe, logout };

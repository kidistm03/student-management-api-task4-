const authService = require("../services/authService");

// Register a new user
async function register(req, res, next) {
    try {
        const result = await authService.registerUser(req.body);

        // Check if email already exists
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

        // Check login details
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
function getMe(req, res) {
    const users = require("../data/users");

    // Find the logged-in user using the ID from the token
    const user = users.find(user => user.id === req.user.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    // Remove the password before sending the user data
    const { password, ...safeUser } = user;

    res.status(200).json({
        success: true,
        data: safeUser
    });
}
function logout(req, res) {
    res.status(200).json({
        success: true,
        message: "Logout successful. Please remove your token."
    });
}

// Export controller functions
module.exports = { register, login, getMe, logout };

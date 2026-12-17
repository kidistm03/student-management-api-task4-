const express = require("express");
const router = express.Router();

// Import authentication controller
const authController = require("../controllers/authController");
const authenticateToken = require("../middleware/authMiddleware");
// Import validation middleware
const {
    validateRegister,
    validateLogin,
    checkValidation
} = require("../middleware/validateAuth");

// Register a new user
router.post(
    "/register",
    validateRegister,
    checkValidation,
    authController.register
);

// Login an existing user
router.post(
    "/login",
    validateLogin,
    checkValidation,
    authController.login
);
router.get("/me", authenticateToken, authController.getMe);
router.post("/logout", authenticateToken, authController.logout);
// Export router
module.exports = router;

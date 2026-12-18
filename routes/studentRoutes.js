const express = require("express");
const router = express.Router();

// Import student controller
const studentController = require("../controllers/studentController");

// Import middleware
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const {
    validateStudent,
    validateStudentPatch,
    checkStudentValidation
} = require("../middleware/validateStudent");

// Get students with optional search and filters
router.get("/", authenticateToken, studentController.getAllStudents);

// Get statistics (admin only)
router.get(
    "/stats",
    authenticateToken,
    authorizeRole("admin"),
    studentController.getStudentStats
);

// Get one student (admin and regular user)
router.get("/:id", authenticateToken, studentController.getStudentById);

// Create student (admin only)
router.post(
    "/",
    authenticateToken,
    authorizeRole("admin"),
    validateStudent,
    checkStudentValidation,
    studentController.createStudent
);

// Update student (admin only)
router.put(
    "/:id",
    authenticateToken,
    authorizeRole("admin"),
    validateStudent,
    checkStudentValidation,
    studentController.updateStudent
);

// Partially update student (admin only)
router.patch(
    "/:id",
    authenticateToken,
    authorizeRole("admin"),
    validateStudentPatch,
    checkStudentValidation,
    studentController.updateStudent
);

// Delete student (admin only)
router.delete(
    "/:id",
    authenticateToken,
    authorizeRole("admin"),
    studentController.deleteStudent
);

module.exports = router;

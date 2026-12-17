const express = require("express");
const router = express.Router();

// Import student controller
const studentController = require("../controllers/studentController");

// Import authentication middleware
const authenticateToken = require("../middleware/authMiddleware");

// Import role authorization middleware
const authorizeRole = require("../middleware/roleMiddleware");
const {
    validateStudent,
    validateStudentPatch,
    checkStudentValidation
} = require("../middleware/validateStudent");

// Get all students (admin and user)
router.get("/", authenticateToken, studentController.getAllStudents);

// Search students (admin and user)
router.get("/search", authenticateToken, studentController.searchStudents);

// Get statistics (admin only)
router.get(
    "/stats",
    authenticateToken,
    authorizeRole("admin"),
    studentController.getStudentStats
);

// Get one student (admin and user)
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
// Partially update a student
// Partially update a student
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

// Export router
module.exports = router;

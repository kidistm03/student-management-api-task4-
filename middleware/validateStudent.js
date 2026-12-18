const { body, validationResult } = require("express-validator");

// Validate student information when creating or fully updating
const validateStudent = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Student name is required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Please provide a valid email")
        .normalizeEmail(),

    body("age")
        .isInt({ min: 1, max: 100 })
        .withMessage("Age must be between 1 and 100")
        .toInt(),

    body("course")
        .trim()
        .notEmpty()
        .withMessage("Course is required"),

    body("gpa")
        .isFloat({ min: 0, max: 4 })
        .withMessage("GPA must be between 0 and 4")
        .toFloat(),

    body("status")
        .optional()
        .isIn(["Active", "Inactive"])
        .withMessage("Status must be Active or Inactive")
];

// Validate only fields provided during a partial update
const validateStudentPatch = [
    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Student name cannot be empty"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Please provide a valid email")
        .normalizeEmail(),

    body("age")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Age must be between 1 and 100")
        .toInt(),

    body("course")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Course cannot be empty"),

    body("gpa")
        .optional()
        .isFloat({ min: 0, max: 4 })
        .withMessage("GPA must be between 0 and 4")
        .toFloat(),

    body("status")
        .optional()
        .isIn(["Active", "Inactive"])
        .withMessage("Status must be Active or Inactive")
];

// Check validation errors
function checkStudentValidation(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
}

module.exports = {
    validateStudent,
    validateStudentPatch,
    checkStudentValidation
};

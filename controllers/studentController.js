const studentService = require("../services/studentService");

// Get all students with optional filters
async function getAllStudents(req, res, next) {
    try {
        const filters = {
            name: req.query.name,
            course: req.query.course,
            status: req.query.status,
            minGpa: req.query.minGpa
        };

        // Get filtered students from PostgreSQL
        const students = await studentService.searchStudents(filters);

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        next(error);
    }
}

// Get one student by ID
async function getStudentById(req, res, next) {
    try {
        const student = await studentService.getStudentById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        next(error);
    }
}

// Create a new student
async function createStudent(req, res, next) {
    try {
        const newStudent = await studentService.createStudent(req.body);

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });
    } catch (error) {
        next(error);
    }
}

// Update an existing student
async function updateStudent(req, res, next) {
    try {
        const updatedStudent = await studentService.updateStudent(
            req.params.id,
            req.body
        );

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: updatedStudent
        });
    } catch (error) {
        next(error);
    }
}

// Delete a student
async function deleteStudent(req, res, next) {
    try {
        const deletedStudent = await studentService.deleteStudent(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: deletedStudent
        });
    } catch (error) {
        next(error);
    }
}

// Search and filter students
async function searchStudents(req, res, next) {
    try {
        const filters = {
            name: req.query.name,
            course: req.query.course,
            status: req.query.status,
            minGpa: req.query.minGpa
        };

        const students = await studentService.searchStudents(filters);

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        next(error);
    }
}

// Get student statistics
async function getStudentStats(req, res, next) {
    try {
        const stats = await studentService.getStudentStats();

        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        next(error);
    }
}

// Export controller functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    searchStudents,
    getStudentStats
};

const studentService = require("../services/studentService");

// Get all students
function getAllStudents(req, res) {
    const students = studentService.getAllStudents();

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
}

// Get one student by ID
function getStudentById(req, res) {
    const id = req.params.id;

    const student = studentService.getStudentById(id);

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
}

// Create a new student
function createStudent(req, res) {
    const studentData = req.body;

    const newStudent = studentService.createStudent(studentData);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });
}

// Update an existing student
function updateStudent(req, res) {
    const id = req.params.id;
    const updatedData = req.body;

    const updatedStudent = studentService.updateStudent(id, updatedData);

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
}

// Delete a student
function deleteStudent(req, res) {
    const id = req.params.id;

    const deletedStudent = studentService.deleteStudent(id);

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
}


 // Search and filter students
function searchStudents(req, res) {
    const filters = {
        name: req.query.name,
        course: req.query.course,
        status: req.query.status
    };

    const students = studentService.searchStudents(filters);

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
}

// Get student statistics
function getStudentStats(req, res) {
    const stats = studentService.getStudentStats();

    res.status(200).json({
        success: true,
        data: stats
    });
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
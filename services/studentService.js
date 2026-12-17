const students = require("../data/students");

// Get all students
function getAllStudents() {
    return students;
}

// Get one student by ID
function getStudentById(id) {
    return students.find(student => student.id === Number(id));
}

// Create a new student
function createStudent(studentData) {
    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        ...studentData
    };

    students.push(newStudent);

    return newStudent;
}

// Update an existing student
function updateStudent(id, updatedData) {
    const student = getStudentById(id);

    if (!student) {
        return null;
    }

    Object.assign(student, updatedData);

    return student;
}


// Delete a student
function deleteStudent(id) {
    const studentIndex = students.findIndex(
        student => student.id === Number(id)
    );

    if (studentIndex === -1) {
        return null;
    }

    const deletedStudent = students.splice(studentIndex, 1);

    return deletedStudent[0];
}

// Search and filter students
function searchStudents(filters) {
    let result = students;

    // Search by student name
    if (filters.name) {
        result = result.filter(student =>
            student.name.toLowerCase().includes(filters.name.toLowerCase())
        );
    }

    // Filter by course
    if (filters.course) {
        result = result.filter(student =>
            student.course.toLowerCase() === filters.course.toLowerCase()
        );
    }

    // Filter by status
    if (filters.status) {
        result = result.filter(student =>
            student.status.toLowerCase() === filters.status.toLowerCase()
        );
    }

    return result;
}

 // Get student statistics
function getStudentStats() {
    const totalStudents = students.length;

    const activeStudents = students.filter(
        student => student.status.toLowerCase() === "active"
    ).length;

    const inactiveStudents = students.filter(
        student => student.status.toLowerCase() === "inactive"
    ).length;

    const averageGPA = totalStudents > 0
        ? students.reduce((total, student) => total + student.gpa, 0) / totalStudents
        : 0;

    return {
        totalStudents,
        activeStudents,
        inactiveStudents,
        averageGPA: Number(averageGPA.toFixed(2))
    };
}


// Export service functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    searchStudents,
    getStudentStats
};

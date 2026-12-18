
const prisma = require("../config/prisma");

// Get all students
async function getAllStudents() {
    return await prisma.student.findMany({
        orderBy: { id: "asc" }
    });
}

// Get one student by ID
async function getStudentById(id) {
    return await prisma.student.findUnique({
        where: { id: Number(id) }
    });
}

// Create a new student
async function createStudent(studentData) {
    return await prisma.student.create({
        data: studentData
    });
}

// Update an existing student
async function updateStudent(id, updatedData) {
    // Check whether the student exists
    const existingStudent = await getStudentById(id);

    if (!existingStudent) {
        return null;
    }

    return await prisma.student.update({
        where: { id: Number(id) },
        data: updatedData
    });
}

// Delete a student
async function deleteStudent(id) {
    // Check whether the student exists
    const existingStudent = await getStudentById(id);

    if (!existingStudent) {
        return null;
    }

    return await prisma.student.delete({
        where: { id: Number(id) }
    });
}

// Search and filter students
async function searchStudents(filters) {
    const where = {};

    // Search by student name
    if (filters.name) {
        where.name = {
            contains: filters.name,
            mode: "insensitive"
        };
    }

    // Filter by course
    if (filters.course) {
        where.course = {
            equals: filters.course,
            mode: "insensitive"
        };
    }

    // Filter by status
    if (filters.status) {
        where.status = {
            equals: filters.status,
            mode: "insensitive"
        };
    }

    // Filter by minimum GPA
    if (filters.minGpa !== undefined) {
        where.gpa = {
            gte: Number(filters.minGpa)
        };
    }

    return await prisma.student.findMany({
        where,
        orderBy: { id: "asc" }
    });
}

// Get student statistics
async function getStudentStats() {
    const totalStudents = await prisma.student.count();

    const activeStudents = await prisma.student.count({
        where: {
            status: {
                equals: "Active",
                mode: "insensitive"
            }
        }
    });

    const inactiveStudents = await prisma.student.count({
        where: {
            status: {
                equals: "Inactive",
                mode: "insensitive"
            }
        }
    });

    const averageResult = await prisma.student.aggregate({
        _avg: {
            gpa: true
        }
    });

    const courseCounts = await prisma.student.groupBy({
        by: ["course"],
        _count: {
            id: true
        },
        orderBy: {
            course: "asc"
        }
    });

    return {
        totalStudents,
        activeStudents,
        inactiveStudents,
        averageGPA: Number(
            (averageResult._avg.gpa || 0).toFixed(2)
        ),
        studentsPerCourse: courseCounts.map(item => ({
            course: item.course,
            count: item._count.id
        }))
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

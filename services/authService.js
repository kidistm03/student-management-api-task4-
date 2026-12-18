
const prisma = require("../config/prisma");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateToken = require("../utils/generateToken");

// Register a new user
async function registerUser(userData) {
    const { name, email, password } = userData;

    // Convert email to lowercase
    const normalizedEmail = email.toLowerCase();

    // Check whether the email already exists in PostgreSQL
    const existingUser = await prisma.user.findUnique({
        where: { email: normalizedEmail }
    });

    if (existingUser) {
        return null;
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Save the new user in PostgreSQL
    const newUser = await prisma.user.create({
        data: {
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role: "user"
        }
    });

    // Generate JWT token
    const token = generateToken(newUser);

    // Remove password before returning user information
    const { password: savedPassword, ...safeUser } = newUser;

    return {
        user: safeUser,
        token
    };
}

// Login an existing user
async function loginUser(email, password) {
    // Find user in PostgreSQL
    const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() }
    });

    if (!user) {
        return null;
    }

    // Compare entered password with stored password hash
    const isPasswordCorrect = await comparePassword(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        return null;
    }

    // Generate JWT token
    const token = generateToken(user);

    // Remove password before returning user information
    const { password: savedPassword, ...safeUser } = user;

    return {
        user: safeUser,
        token
    };
}

module.exports = {
    registerUser,
    loginUser
};

const users = require("../data/users");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateToken = require("../utils/generateToken");

// Register a new user
async function registerUser(userData) {
    const { name, email, password } = userData;

    // Check if email already exists
    const existingUser = users.find(
        user => user.email === email.toLowerCase()
    );

    if (existingUser) {
        return null;
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Create new user
    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "user"
    };

    // Save user
    users.push(newUser);

    // Generate token
    const token = generateToken(newUser);

    // Return user without password
    const { password: savedPassword, ...safeUser } = newUser;

    return {
        user: safeUser,
        token
    };
}

// Login an existing user
async function loginUser(email, password) {
    // Find user by email
    const user = users.find(
        user => user.email === email.toLowerCase()
    );

    if (!user) {
        return null;
    }

    // Compare entered password with stored hash
    const isPasswordCorrect = await comparePassword(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        return null;
    }

    // Generate token
    const token = generateToken(user);

    // Return user without password
    const { password: savedPassword, ...safeUser } = user;

    return {
        user: safeUser,
        token
    };
}

// Export functions
module.exports = {
    registerUser,
    loginUser
};

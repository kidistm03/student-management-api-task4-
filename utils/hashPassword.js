const bcrypt = require("bcryptjs");

// Hash a password
async function hashPassword(password) {
    const hashedPassword = await bcrypt.hash(password, 10);

    return hashedPassword;
}

// Compare a password with its hash
async function comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
}

// Export functions
module.exports = {
    hashPassword,
    comparePassword
};
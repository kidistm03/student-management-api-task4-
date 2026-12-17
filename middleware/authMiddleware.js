const jwt = require("jsonwebtoken");

// Check whether the user is authenticated
function authenticateToken(req, res, next) {
    // Get the authorization header
    const authHeader = req.headers.authorization;

    // Check whether a token was provided
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Access denied. No token provided."
        });
    }

    // Extract the token
    const token = authHeader.split(" ")[1];

    try {
        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information in the request
        req.user = decoded;

        // Allow the request to continue
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
}

// Export middleware
module.exports = authenticateToken;

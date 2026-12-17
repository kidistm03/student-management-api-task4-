// Check whether the user has the required role
 function authorizeRole(...allowedRoles) {
    return (req, res, next) => {

        // Check whether the user has the required role
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access forbidden. You do not have permission."
            });
        }

        // Allow the request to continue
        next();
    };
}

// Export middleware
module.exports = authorizeRole;

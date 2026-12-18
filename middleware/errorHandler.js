function errorHandler(err, req, res, next) {
    // Print the error in the terminal
    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Handle Prisma database errors
    if (err.code === "P2002") {
        statusCode = 409;
        message = "A record with this information already exists.";
    } else if (err.code === "P2025") {
        statusCode = 404;
        message = "The requested record was not found.";
    } else if (err.code === "P2003") {
        statusCode = 400;
        message = "Invalid reference to another record.";
    }

    // Hide internal error details from users
    if (statusCode === 500) {
        message = "Internal Server Error";
    }

    // Send error response
    res.status(statusCode).json({
        success: false,
        message
    });
}

module.exports = errorHandler;

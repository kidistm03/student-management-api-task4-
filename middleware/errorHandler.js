function errorHandler(err, req, res, next) {
    // Print the error in the terminal
    console.error(err.stack);

    // Choose the error status code
    const statusCode = err.statusCode || 500;

    // Send an error response
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
}

module.exports = errorHandler;
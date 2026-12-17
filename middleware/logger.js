function logger(req, res, next) {
    // Get the current date and time
    const time = new Date().toISOString();

    // Print request information in the terminal
    console.log(`${time} - ${req.method} ${req.url}`);

    // Allow the request to continue the next middleware or route handler.
    next();
}

// Export the middleware
module.exports = logger;

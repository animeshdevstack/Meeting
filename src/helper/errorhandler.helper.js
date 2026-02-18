const TryCatch = (func) => (req, res, next) => {
    Promise.resolve(func(req, res, next)).catch(next);
};

const errorhandler = (error, req, res, next) => {
    error.statusCode = error.statusCode || 500;
    error.message = error.message || "Internal Server Error";

    res.status(error.statusCode).json({
        success: false,
        statusCode: error.statusCode,
        status: "error",
        message: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : {}
    });
}

module.exports = { errorhandler, TryCatch };

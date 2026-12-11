
const errorMiddleware = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err.code === 11000) {
        statusCode = 409;
        message = "Email already exists";
    }

    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = "Validation failed";

        const errors = Object.values(err.errors).map(
            item => item.message
        );

        return res.status(statusCode).json({
            success: false,
            message,
            errors
        });
    }

    if (err.name === 'CastError') {
        statusCode = 400;
        message = "Invalid ID";
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(err.errors && { errors: err.errors })
    });
};

module.exports = errorMiddleware;

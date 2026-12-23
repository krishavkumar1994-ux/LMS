import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);

    let statusCode = 500;
    let message = "Internal server error";
    let errors = [];

    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors || [];
    } else if (err?.code === 11000) {
        // MongoDB duplicate key (unique index)
        const field = Object.keys(err.keyValue || {})[0];
        statusCode = 409;
        message = field ? `${field} already exists` : "Duplicate field value entered";
    } else if (err?.name === "ValidationError") {
        // Mongoose schema validation error
        statusCode = 400;
        message = "Validation failed";
        errors = Object.values(err.errors).map((e) => ({
            field: e.path,
            message: e.message,
        }));
    } else if (err?.name === "CastError") {
        // Invalid MongoDB ObjectId or type mismatch
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    return res
        .status(statusCode)
        .json(new ApiResponse(statusCode, message, errors.length ? errors : null));
};

export { errorHandler };
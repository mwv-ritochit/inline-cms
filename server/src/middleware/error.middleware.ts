import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import {
    AppError,
    BadRequest,
    InternalServerError,
    RequestTimeout,
} from "../types/error.types.js";
import { logger } from "../utils/logger.util.js";

export function errorHandler(
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) {
    let responseErr: AppError;

    // If it's already a custom error
    if (err instanceof AppError) {
        responseErr = err;
    }

    // Express-validator error array
    else if (Array.isArray(err) && err[0]?.param && err[0]?.msg) {
        responseErr = new BadRequest("Invalid request parameters", err.map((e) => ({
            message: e.msg,
            param: e.param,
            value: e.value,
        })));
    }

    // Mongoose validation errors
    else if (err instanceof mongoose.Error.ValidationError) {
        responseErr = new BadRequest("Validation failed", Object.values(err.errors).map(e => ({
            message: e.message,
            path: e.path,
            value: e.value,
        })));
    }

    //axios error
    else if (err.isAxiosError) {
        const message = err.response?.data?.message || err.message || "Axios error occurred";
        const statusCode = err.response?.status || 500;
        responseErr = new AppError(message, statusCode);
    }

    // Network timeout from MongoDB
    else if (err.name === "MongoNetworkTimeoutError") {
        responseErr = new RequestTimeout();
    }

    // Generic error with statusCode
    else if (err?.statusCode && typeof err.statusCode === "number") {
        responseErr = new AppError(err.message || "Unknown error", err.statusCode);
    }

    else if (err.name === "BSONError" || err.name === "BSONTypeError") {
        responseErr = new BadRequest("Invalid identifier: " + err.message);
    }

    // Default fallback
    else {
        responseErr = new InternalServerError();
    }

    logger.error(`
        [${req.method}] ${req.originalUrl}
        Status: ${responseErr.statusCode}
        Headers: ${JSON.stringify(req.headers)}
        Query: ${JSON.stringify(req.query)}
        Body: ${JSON.stringify(req.body)}
    `);

    return res.status(responseErr.statusCode).json({
        success: false,
        error: responseErr.name,
        message: responseErr.message,
        ...(responseErr.errors ? { errors: responseErr.errors } : {}),
    });
}

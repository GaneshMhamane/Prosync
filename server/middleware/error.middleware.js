const ApiError = require("../utils/ApiError");
const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  // Log every error
  logger.error(err);

  // ================= ApiError =================
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      statusCode: err.statusCode,
      message: err.message,
      errors: err.errors || [],
      timestamp: err.timestamp,
    });
  }

  // ================= Joi Validation Error =================
  if (err.isJoi) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: "Validation failed",
      errors: err.details.map((item) => ({
        field: item.path.join("."),
        message: item.message,
      })),
      timestamp: new Date().toISOString(),
    });
  }

  // ================= Mongoose Validation Error =================
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: "Validation failed",
      errors: Object.values(err.errors).map((item) => ({
        field: item.path,
        message: item.message,
      })),
      timestamp: new Date().toISOString(),
    });
  }

  // ================= Mongo Duplicate Key =================
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];

    return res.status(409).json({
      success: false,
      statusCode: 409,
      message: `${field} already exists.`,
      timestamp: new Date().toISOString(),
    });
  }

  // ================= Invalid Mongo ObjectId =================
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: `Invalid ${err.path}.`,
      timestamp: new Date().toISOString(),
    });
  }

  // ================= JWT Errors =================
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      statusCode: 401,
      message: "Invalid token.",
      timestamp: new Date().toISOString(),
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      statusCode: 401,
      message: "Token expired.",
      timestamp: new Date().toISOString(),
    });
  }

  // ================= Unknown Error =================
  return res.status(err.statusCode || 500).json({
    success: false,
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
const ApiError = require('../utils/apiError');
const logger = require('../utils/logger');

const notFound = (req, _res, next) => next(new ApiError(404, `Route not found: ${req.originalUrl}`));

const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  logger.error(err.message, { stack: err.stack, details: err.details });
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server Error',
    details: err.details,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = { notFound, errorHandler };

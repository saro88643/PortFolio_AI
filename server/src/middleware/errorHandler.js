const ApiError = require('../utils/apiError');
const { HTTP_STATUS } = require('../config/constants');
const logger = require('../utils/logger');
const env = require('../config/environment');

const errorHandler = (err, req, res, next) => {
  let error = err;

  // Handle Zod Validation Errors
  if (err.name === 'ZodError') {
    const formattedErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    error = ApiError.badRequest('Validation Failed', formattedErrors);
  }

  // Handle Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    error = ApiError.badRequest(`Invalid ${err.path}: ${err.value}`);
  }

  // Handle Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    const keys = Object.keys(err.keyValue || {});
    error = ApiError.conflict(`Duplicate value entered for ${keys.join(', ')} field(s)`);
  }

  // Convert generic Error to ApiError
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, [], false, err.stack);
  }

  const response = {
    success: false,
    statusCode: error.statusCode,
    message: error.message,
    errors: error.errors || [],
    ...(env.NODE_ENV === 'development' && { stack: error.stack }),
  };

  logger.error(`API Error [${req.method} ${req.url}]: ${error.message}`);

  return res.status(error.statusCode).json(response);
};

module.exports = errorHandler;

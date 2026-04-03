const ApiError = require('../utils/ApiError');
const { logError } = require('../utils/logger');

function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

function errorHandler(err, req, res, next) {
  logError('Request failed', { message: err.message, path: req.originalUrl });

  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'MulterError') {
    return res.status(400).json({ message: err.message });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    message: err.message || 'Something went wrong',
    details: err.details || null
  });
}

module.exports = { notFound, errorHandler };

/**
 * Global error handler middleware.
 * Catches all errors thrown or forwarded via next(err).
 */
const errorHandler = (err, req, res, _next) => {
  console.error(`❌ [${req.method}] ${req.originalUrl} →`, err.message);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;

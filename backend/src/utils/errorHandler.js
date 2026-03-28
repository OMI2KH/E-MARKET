module.exports = (err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] Error:`, err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const errors = err.errors || null; // Optional detailed errors

  res.status(statusCode).json({
    status: 'error',
    message,
    errors
  });
};

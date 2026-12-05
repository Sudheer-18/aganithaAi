function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Route not found' });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.statusCode || err.status || 500;
  const message = status === 500 ? 'Internal server error' : err.message || 'Request failed';
  if (process.env.NODE_ENV !== 'production' && status === 500) console.error(err);
  res.status(status).json({ success: false, message });
}

module.exports = { notFound, errorHandler };

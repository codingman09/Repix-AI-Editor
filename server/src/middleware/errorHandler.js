export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    code: err.code || "INTERNAL_ERROR",
    ...(err.details ? { details: err.details } : {}),
    ...(!isProd && statusCode === 500 ? { stack: err.stack } : {}),
  });
}

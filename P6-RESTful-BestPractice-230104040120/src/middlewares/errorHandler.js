function errorHandler(err, req, res, next) {
  console.error("❌ Error caught:", err.message);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  });
}
module.exports = { errorHandler };

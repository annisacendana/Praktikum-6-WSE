function successResponse(res, data, message = "OK", code = 200) {
  res.status(code).json({ success: true, message, data });
}
function errorResponse(res, message = "Error", code = 400) {
  res.status(code).json({ success: false, message });
}
module.exports = { successResponse, errorResponse };

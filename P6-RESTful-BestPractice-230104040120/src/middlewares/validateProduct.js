const { errorResponse } = require("../utils/apiResponse");

function validateProduct(req, res, next) {
  const { name, price } = req.body;
  if (!name) return errorResponse(res, "Field 'name' is required", 400);
  if (price === undefined) return errorResponse(res, "Field 'price' is required", 400);
  if (typeof price !== "number") return errorResponse(res, "Field 'price' must be number", 400);
  next();
}

module.exports = { validateProduct };

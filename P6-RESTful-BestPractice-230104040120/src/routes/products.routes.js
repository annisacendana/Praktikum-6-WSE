const express = require("express");
const router = express.Router();
const data = require("../data/products.data");
const { successResponse, errorResponse } = require("../utils/apiResponse");
const { validateProduct } = require("../middlewares/validateProduct");

// GET all
router.get("/", (req, res) => {
  const products = data.getAll();
  successResponse(res, products, "Products retrieved");
});

// GET by ID
router.get("/:id", (req, res) => {
  const product = data.getById(Number(req.params.id));
  if (!product) return errorResponse(res, "Product not found", 404);
  successResponse(res, product, "Product retrieved");
});

// POST
router.post("/", validateProduct, (req, res) => {
  const newProduct = data.create(req.body);
  successResponse(res, newProduct, "Product created", 201);
});

// PUT
router.put("/:id", validateProduct, (req, res) => {
  const updated = data.update(Number(req.params.id), req.body);
  if (!updated) return errorResponse(res, "Product not found", 404);
  successResponse(res, updated, "Product updated");
});

// PATCH
router.patch("/:id", (req, res) => {
  const updated = data.update(Number(req.params.id), req.body);
  if (!updated) return errorResponse(res, "Product not found", 404);
  successResponse(res, updated, "Product partially updated");
});

// DELETE
router.delete("/:id", (req, res) => {
  const deleted = data.remove(Number(req.params.id));
  if (!deleted) return errorResponse(res, "Product not found", 404);
  successResponse(res, deleted, "Product deleted");
});

// Error simulasi
router.get("/crash/test", () => {
  throw new Error("Simulated internal error");
});

module.exports = router;

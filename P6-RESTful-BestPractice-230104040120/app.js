const express = require("express");
const morgan = require("morgan");
const productRoutes = require("./src/routes/products.routes");
const { errorHandler } = require("./src/middlewares/errorHandler");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morgan("dev"));
app.use("/api/products", productRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use(errorHandler);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint not found" });
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));

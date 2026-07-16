import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/product.routes.js";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

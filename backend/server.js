import express from "express";
import dotenv from "dotenv";
import cors from "cors";


import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import productRoutes
from "./routes/productRoutes.js";
import resourceRoutes
from "./routes/resourceRoutes.js";
import dashboardRoutes
from "./routes/dashboardRoutes.js";


dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
console.log("CORS ENABLED");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);
app.use(
  "/api/products",
  productRoutes
);
app.use(
  "/api/resources",
  resourceRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.use((err, req, res, next) => {
  console.error("ERROR:", err);
  res.status(500).json({
    message: err.message,
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
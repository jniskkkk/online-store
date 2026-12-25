import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import aiRoutes from "./routes/ai.js";

export const app = express();

app.use(cors({ origin: ["http://localhost:5173", "https://mystore-pi-rose.vercel.app"] }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/ai", aiRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status ?? 500).json({ error: "Something went wrong." });
});

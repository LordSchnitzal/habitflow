import express from "express";
import cors from "cors";
import healthRouter from "./routes/health.route";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", healthRouter);

// Simple 404 Handler
app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});

export default app;

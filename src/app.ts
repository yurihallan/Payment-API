import express from "express";
import cors from "cors";
import pool from "./config/database.js";
import paymentRouters from "./routes/payment.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Payment API is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API is running",
  });
});

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() as current_time");

    res.status(200).json({
      status: "ok",
      current_time: result.rows[0].current_time,
    });
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({
      status: "error",
      message: "Database connection failed",
    });
  }
});

app.use("/api/payments", paymentRouters);

app.use(errorMiddleware);

export default app;

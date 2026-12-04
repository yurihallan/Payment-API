import express from "express";
import cors from "cors";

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

export default app;

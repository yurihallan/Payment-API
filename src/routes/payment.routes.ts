import { Router } from "express";
import paymentController from "../controllers/payment.controller.js";

const paymentRouters = Router();

paymentRouters.post("/", (req, res) => paymentController.create(req, res));

paymentRouters.get("/:id", (req, res) => paymentController.findById(req, res));

export default paymentRouters;

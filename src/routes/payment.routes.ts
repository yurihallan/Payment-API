import { Router } from "express";
import paymentController from "../controllers/payment.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  paymentIdSchema,
  paymentCreateSchema,
} from "../validators/payment.validator.js";
import AppError from "../errors/app-error.js";

const paymentRouters = Router();

paymentRouters.post("/", validate(paymentCreateSchema), (req, res) =>
  paymentController.create(req, res),
);

//dinamic router
paymentRouters.get("/:id", validate(paymentIdSchema), (req, res) =>
  paymentController.findById(req, res),
);

export default paymentRouters;

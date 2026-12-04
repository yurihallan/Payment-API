import { Router } from "express";
import paymentController from "../controllers/payment.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  paymentIdSchema,
  paymentCreateSchema,
} from "../validators/payment.validator.js";

const paymentRouters = Router();

paymentRouters.post("/", validate(paymentCreateSchema), (req, res) =>
  paymentController.create(req, res),
);

paymentRouters.get("/:id", validate(paymentIdSchema), (req, res) =>
  paymentController.findById(req, res),
);

export default paymentRouters;

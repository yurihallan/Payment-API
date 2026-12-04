import { Router } from "express";
import paymentController from "../controllers/payment.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  paymentIdSchema,
  paymentCreateSchema,
} from "../validators/payment.validator.js";

const paymentRouters = Router();
/**
 
/**
 * @openapi
 * /api/payments:
 *   post:
 *     summary: Create a new payment
 *     tags:
 *       - Payments
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *               - currency
 *               - method
 *             properties:
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 multipleOf: 0.01
 *                 example: 150.50
 *               currency:
 *                 type: string
 *                 enum:
 *                   - BRL
 *                 example: BRL
 *               method:
 *                 type: string
 *                 enum:
 *                   - pix
 *                 example: pix
 *               description:
 *                 type: string
 *                 maxLength: 255
 *                 example: Payment for order #123
 *     responses:
 *       201:
 *         description: Payment created successfully
 *       400:
 *         description: Validation error
 *       502:
 *         description: Unable to process payment with gateway
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Unable to process payment with gateway
 */

paymentRouters.post("/", validate(paymentCreateSchema), (req, res) =>
  paymentController.create(req, res),
);

/**
 * @openapi
 * /api/payments/{id}:
 *   get:
 *     summary: Retrieve a payment by ID
 *     tags:
 *       - Payments
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique payment identifier (UUID)
 *         schema:
 *           type: string
 *           format: uuid
 *         example: 550e8400-e29b-41d4-a716-446655440000
 *     responses:
 *       200:
 *         description: Payment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   description: Payment information
 *       400:
 *         description: Invalid payment ID format
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Internal server error
 */

//dinamic router
paymentRouters.get("/:id", validate(paymentIdSchema), (req, res) =>
  paymentController.findById(req, res),
);

export default paymentRouters;

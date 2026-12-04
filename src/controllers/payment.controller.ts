import type { Request, Response } from "express";
import paymentService from "../services/payment.service.js";

class PaymentController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { amount, currency, method, description } = req.body;

      if (typeof amount !== "number" || !Number.isFinite(amount)) {
        res.status(400).json({
          error: "Amount must be a valid number",
        });
        return;
      }

      const amountInCents = Math.round(amount * 100);

      if (Math.abs(amount * 100 - amountInCents) > 0.000001) {
        res.status(400).json({
          error: "Amount must have at most two decimal places",
        });
        return;
      }

      if (!Number.isSafeInteger(amountInCents) || amountInCents <= 0) {
        res.status(400).json({
          error: "Amount must be greater than zero",
        });
        return;
      }

      if (currency !== "BRL") {
        res.status(400).json({
          error: "Currency must be BRL",
        });
        return;
      }

      if (method !== "pix") {
        res.status(400).json({
          error: "Payment method must be pix",
        });
        return;
      }

      if (
        description !== undefined &&
        (typeof description !== "string" || description.length > 255)
      ) {
        res.status(400).json({
          error: "Description must be a string with up to 255 characters",
        });
        return;
      }

      const payment = await paymentService.create({
        amountInCents,
        currency,
        method,
        description,
      });

      res.status(201).json({
        data: payment,
      });
    } catch (error) {
      console.error("Payment creation error:", error);

      res.status(502).json({
        error: "Unable to process payment with gateway",
      });
    }
  }

  async findById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id;
      // Validate the ID format (UUID v4)
      if (typeof id !== "string") {
        res.status(400).json({
          error: "Payment ID must be a string",
        });
        return;
      }

      const payment = await paymentService.findById(id);

      if (!payment) {
        res.status(404).json({
          error: "Payment not found",
        });
        return;
      }

      res.status(200).json({
        data: payment,
      });
    } catch (error) {
      console.error("Payment lookup error:", error);

      res.status(500).json({
        error: "Unable to retrieve payment",
      });
    }
  }
}

export default new PaymentController();

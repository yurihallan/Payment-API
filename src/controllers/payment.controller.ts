import type { Request, Response } from "express";
import paymentService from "../services/payment.service.js";

class PaymentController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { amount, currency, method, description } =
        res.locals.validatedData;

      const amountInCents = Math.round(amount * 100);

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
      const { id } = res.locals.validatedData;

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

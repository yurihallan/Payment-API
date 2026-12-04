import { randomUUID } from "node:crypto";
import paymentRepository from "../repositories/payment.repository.js";
import gatewayService from "./gateway.service.js";
import type { CreatePaymentData, Payment } from "../types/payments.type.js";

class PaymentService {
  async create(data: CreatePaymentData): Promise<Payment> {
    if (!Number.isSafeInteger(data.amountInCents) || data.amountInCents <= 0) {
      throw new Error("Invalid payment amount");
    }

    if (data.currency != "BRL") {
      throw new Error("Invalid currency. Only BRL is supported");
    }

    const reference = randomUUID();

    const payment = await paymentRepository.create(data, reference);

    try {
      const gatewayResponse = await gatewayService.createPayment({
        amount: data.amountInCents / 100,
        currency: data.currency,
        reference,
        method: data.method,
        description: data.description,
      });

      return await paymentRepository.updateGatewayData(
        payment.id,
        gatewayResponse.id,
        gatewayResponse.status,
        gatewayResponse.pix_code ?? null,
      );
    } catch (error) {
      try {
        await paymentRepository.updateStatus(payment.id, "failed");
      } catch {
        console.error("Could not update payment status after gateway failure");
      }

      throw error;
    }
  }

  async findById(id: string): Promise<Payment | null> {
    return paymentRepository.findById(id);
  }
}

export default new PaymentService();

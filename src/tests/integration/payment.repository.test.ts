import { beforeEach, afterAll, describe, it, expect } from "vitest";

import pool from "../../config/database.js";
import paymentRepository from "../../repositories/payment.repository.js";

describe("PaymentRepository Integration", () => {
  beforeEach(async () => {
    await pool.query("TRUNCATE TABLE payments RESTART IDENTITY CASCADE");
  });

  afterAll(async () => {
    await pool.end();
  });

  it("should create a payment in the database", async () => {
    const payment = await paymentRepository.create(
      {
        amountInCents: 1500,
        currency: "BRL",
        method: "pix",
        description: "Integration test payment",
      },
      "550e8400-e29b-41d4-a716-446655440000",
    );

    expect(payment).toBeDefined();
    expect(payment.id).toBeDefined();
    expect(payment.amount).toBe("1500");
    expect(payment.currency).toBe("BRL");
    expect(payment.method).toBe("pix");
    expect(payment.status).toBe("pending");
    expect(payment.description).toBe("Integration test payment");
  });
});

import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../repositories/payment.repository.js", () => ({
  default: {
    create: vi.fn(),
    updateGatewayData: vi.fn(),
    updateStatus: vi.fn(),
    findById: vi.fn(),
  },
}));

vi.mock("../../services/gateway.service.js", () => ({
  default: {
    createPayment: vi.fn(),
  },
}));

import paymentService from "../../services/payment.service.js";
import paymentRepository from "../../repositories/payment.repository.js";
import gatewayService from "../../services/gateway.service.js";

describe("PaymentService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should create a payment successfully", async () => {
    const payment = {
      id: "payment-123",
      reference: "reference-123",
      external_id: null,
      amount: "1500",
      currency: "BRL",
      method: "pix" as const,
      status: "pending" as const,
      provider: "mock-gateway",
      description: "Test payment",
      created_at: new Date(),
      updated_at: new Date(),
    };

    const gatewayResponse = {
      id: "gateway-123",
      status: "approved" as const,
      pix_code: "pix-code-123",
    };

    const updatedPayment = {
      ...payment,
      external_id: gatewayResponse.id,
      status: gatewayResponse.status,
    };

    vi.mocked(paymentRepository.create).mockResolvedValue(payment);

    vi.mocked(gatewayService.createPayment).mockResolvedValue(gatewayResponse);

    vi.mocked(paymentRepository.updateGatewayData).mockResolvedValue(
      updatedPayment,
    );

    const result = await paymentService.create({
      amountInCents: 1500,
      currency: "BRL",
      method: "pix",
      description: "Test payment",
    });

    expect(result).toEqual(updatedPayment);

    expect(paymentRepository.create).toHaveBeenCalledOnce();

    expect(gatewayService.createPayment).toHaveBeenCalledOnce();

    expect(paymentRepository.updateGatewayData).toHaveBeenCalledWith(
      payment.id,
      gatewayResponse.id,
      gatewayResponse.status,
      gatewayResponse.pix_code,
    );
  });

  it("should reject zero payment amount", async () => {
    await expect(
      paymentService.create({
        amountInCents: 0,
        currency: "BRL",
        method: "pix",
      }),
    ).rejects.toThrow("Invalid payment amount");

    expect(paymentRepository.create).not.toHaveBeenCalled();
    expect(gatewayService.createPayment).not.toHaveBeenCalled();
  });

  it("should reject negative payment amount", async () => {
    await expect(
      paymentService.create({
        amountInCents: -100,
        currency: "BRL",
        method: "pix",
      }),
    ).rejects.toThrow("Invalid payment amount");
  });

  it("should reject decimal payment amount", async () => {
    await expect(
      paymentService.create({
        amountInCents: 100.5,
        currency: "BRL",
        method: "pix",
      }),
    ).rejects.toThrow("Invalid payment amount");
  });

  it("should reject unsupported currency", async () => {
    await expect(
      paymentService.create({
        amountInCents: 1500,
        currency: "USD",
        method: "pix",
      }),
    ).rejects.toThrow("Invalid currency. Only BRL is supported");

    expect(paymentRepository.create).not.toHaveBeenCalled();
    expect(gatewayService.createPayment).not.toHaveBeenCalled();
  });

  it("should mark payment as failed when gateway fails", async () => {
    const payment = {
      id: "payment-123",
      reference: "reference-123",
      external_id: null,
      amount: "1500",
      currency: "BRL",
      method: "pix" as const,
      status: "pending" as const,
      provider: "mock-gateway",
      description: "Test payment",
      created_at: new Date(),
      updated_at: new Date(),
    };

    const gatewayError = new Error("Gateway unavailable");

    vi.mocked(paymentRepository.create).mockResolvedValue(payment);

    vi.mocked(gatewayService.createPayment).mockRejectedValue(gatewayError);

    vi.mocked(paymentRepository.updateStatus).mockResolvedValue({
      ...payment,
      status: "failed",
    });

    await expect(
      paymentService.create({
        amountInCents: 1500,
        currency: "BRL",
        method: "pix",
      }),
    ).rejects.toThrow("Gateway unavailable");

    expect(paymentRepository.updateStatus).toHaveBeenCalledWith(
      payment.id,
      "failed",
    );
  });

  it("should preserve gateway error when status update fails", async () => {
    const payment = {
      id: "payment-123",
      reference: "reference-123",
      external_id: null,
      amount: "1500",
      currency: "BRL",
      method: "pix" as const,
      status: "pending" as const,
      provider: "mock-gateway",
      description: null,
      created_at: new Date(),
      updated_at: new Date(),
    };

    const gatewayError = new Error("Gateway unavailable");

    vi.mocked(paymentRepository.create).mockResolvedValue(payment);

    vi.mocked(gatewayService.createPayment).mockRejectedValue(gatewayError);

    vi.mocked(paymentRepository.updateStatus).mockRejectedValue(
      new Error("Database unavailable"),
    );

    await expect(
      paymentService.create({
        amountInCents: 1500,
        currency: "BRL",
        method: "pix",
      }),
    ).rejects.toThrow("Gateway unavailable");

    expect(paymentRepository.updateStatus).toHaveBeenCalledWith(
      payment.id,
      "failed",
    );
  });

  it("should find a payment by id", async () => {
    const payment = {
      id: "payment-123",
      reference: "reference-123",
      external_id: null,
      amount: "1500",
      currency: "BRL",
      method: "pix" as const,
      status: "pending" as const,
      provider: "mock-gateway",
      description: null,
      created_at: new Date(),
      updated_at: new Date(),
    };

    vi.mocked(paymentRepository.findById).mockResolvedValue(payment);

    const result = await paymentService.findById("payment-123");

    expect(result).toEqual(payment);

    expect(paymentRepository.findById).toHaveBeenCalledWith("payment-123");
  });
});

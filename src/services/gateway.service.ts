import type {
  GatewayPaymentResponse,
  PaymentMethod,
} from "../types/payments.type.js";

interface CreateGatewayPayment {
  amount: number;
  currency: string;
  reference: string;
  method: PaymentMethod;
  description?: string;
}

class GatewayService {
  private readonly baseUrl = process.env.GATEWAY_BASE_URL;

  private readonly token = process.env.GATEWAY_TOKEN;

  async createPayment(
    data: CreateGatewayPayment,
  ): Promise<GatewayPaymentResponse> {
    if (!this.baseUrl || !this.token) {
      throw new Error("Gateway configuration is missing");
    }

    const response = await fetch(`${this.baseUrl}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10000),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(`Gateway request failed: HTTP ${response.status}`);
    }

    if (
      !result.id ||
      !["pending", "approved", "declined", "failed"].includes(result.status)
    ) {
      throw new Error("Invalid response from gateway");
    }

    return result as GatewayPaymentResponse;
  }
}

export default new GatewayService();

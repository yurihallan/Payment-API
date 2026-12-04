export type PaymentStatus = "pending" | "approved" | "declined" | "failed";

export type PaymentMethod = "pix";

export interface Payment {
  id: string;
  reference: string;
  external_id: string | null;
  amount: string;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  provider: string;
  description: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreatePaymentData {
  amountInCents: number;
  currency: string;
  method: PaymentMethod;
  description?: string;
}

export interface GatewayPaymentResponse {
  id: string;
  status: PaymentStatus;
  amount?: number;
  currency?: string;
  reference?: string;
  method?: string;
  environment?: string;
  simulation?: boolean;
  pix_code?: string;
}

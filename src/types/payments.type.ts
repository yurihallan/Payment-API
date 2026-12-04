export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED";

export interface Payment {
  id: string;
  external_id: string | null;
  amount: string;
  currency: string;
  status: PaymentStatus;
  provider: string;
  description: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreatePaymentRequest {
  amount: number;
  currency: string;
  description?: string;
}

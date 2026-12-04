import pool from "../config/database.js";
import type {
  Payment,
  CreatePaymentData,
  PaymentStatus,
} from "../types/payments.type.js";

class PaymentRepository {
  async create(data: CreatePaymentData, reference: string): Promise<Payment> {
    const query = `
      INSERT INTO payments (reference, amount, currency, method, description)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;

    const values = [
      reference,
      data.amountInCents,
      data.currency,
      data.method,
      data.description || null,
    ];

    const result = await pool.query<Payment>(query, values);
    return result.rows[0];
  }

  async updateGatewayData(
    id: string,
    externalId: string,
    status: PaymentStatus,
    pixCode: string | null,
  ): Promise<Payment> {
    const query = `
      UPDATE payments
      SET external_id = $2, 
      status = $3, 
      pix_code = $4, 
      updated_at = NOW()
      WHERE id = $1
      RETURNING *;
    `;

    const result = await pool.query<Payment>(query, [
      id,
      externalId,
      status,
      pixCode,
    ]);

    if (!result.rows[0]) {
      throw new Error(`Payment with id ${id} not found`);
    }

    return result.rows[0];
  }

  async updateStatus(id: string, status: PaymentStatus): Promise<Payment> {
    const query = `
      UPDATE payments
      SET status = $2,
      updated_at = NOW()
      WHERE id = $1
      RETURNING *;
    `;

    const result = await pool.query<Payment>(query, [id, status]);

    if (!result.rows[0]) {
      throw new Error(`Payment not found`);
    }

    return result.rows[0];
  }

  async findById(id: string): Promise<Payment | null> {
    const result = await pool.query<Payment>(
      `SELECT * FROM payments WHERE id = $1`,
      [id],
    );

    return result.rows[0] ?? null;
  }
}

export default new PaymentRepository();

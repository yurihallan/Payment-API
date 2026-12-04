import pool from "../config/database.js";
import type { Payment, CreatePaymentRequest } from "../types/payments.type.js";

export class PaymentRepository {
  async create(data: CreatePaymentRequest): Promise<Payment> {
    const query = `
            INSERT INTO payments (
                amount,
                currency,
                description
            ) VALUES (
                $1,
                $2,
                $3
            ) RETURNING *;
        `;

    const values = [data.amount, data.currency, data.description];

    const result = await pool.query<Payment>(query, values);
    return result.rows[0];
  }

  async findById(id: string): Promise<Payment | null> {
    const query = `
            SELECT * 
            FROM payments 
            WHERE id = $1;
        `;
    const result = await pool.query<Payment>(query, [id]);
    return result.rows[0] ?? null;
  }
}

export default new PaymentRepository();

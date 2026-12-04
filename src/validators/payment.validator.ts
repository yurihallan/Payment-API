import { z } from "zod";

export const paymentIdSchema = z.object({
  id: z.uuid("Invalid payment ID format"),
});

export const paymentCreateSchema = z.object({
  amount: z
    .number()
    .positive("Amount must be greater than zero")
    .refine(
      (value) => Math.abs(value * 100 - Math.round(value * 100)) < 0.000001,
      "Amount must have at most two decimal places",
    ),

  currency: z.literal("BRL"),

  method: z.literal("pix"),

  description: z
    .string()
    .max(255, "Description must have up to 255 characters")
    .optional(),
});

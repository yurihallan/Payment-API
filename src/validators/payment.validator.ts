import { z } from "zod";

export const paymentIdSchema = z.object({
  id: z.uuid("Invalid payment ID format"),
});

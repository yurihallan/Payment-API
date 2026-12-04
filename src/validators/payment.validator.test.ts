import { paymentIdSchema } from "./payment.validator.js";

const testCases = [
  {
    description: "Valid UUID",
    input: { id: "550e8400-e29b-41d4-a716-446655440000" },
    expected: true,
  },
  {
    description: "Invalid UUID",
    input: { id: "invalid-id" },
    expected: false,
  },
  {
    description: "Empty UUID",
    input: { id: "" },
    expected: false,
  },
];

for (const test of testCases) {
  const result = paymentIdSchema.safeParse(test.input);

  console.log(
    `${test.description}: ${result.success === test.expected ? "Passed" : "Failed"}`,
  );
}

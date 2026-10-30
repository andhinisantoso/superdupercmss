import { z } from "zod";

export const branchExpenseSchema = z.object({
  id: z.string().trim().optional(),
  category: z.enum([
    "Facility & Rent",
    "Marketing",
    "Asset Purchases",
    "Operations",
  ]),
  description: z.string().trim().min(1, "Expense purpose is required.").max(160),
  recipient: z.string().trim().min(1, "Recipient is required.").max(120),
  amount: z.coerce.number().int().positive("Amount must be greater than zero."),
});

import { z } from "zod";

export const productSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  code: z.string().min(1, "Code is required"),
  category: z.enum(["Course Package", "Registration Fee", "Deposit", "Material Fee"]),
  credits: z.coerce.number().min(0),
  duration: z.string().min(1, "Duration is required"),
  price: z.string().min(1, "Price is required"),
  status: z.enum(["Active", "Draft"]),
});

export const voucherSchema = z.object({
  id: z.string().optional(),
  code: z.string().min(1, "Code is required"),
  title: z.string().min(1, "Title is required"),
  type: z.enum(["Percentage (%)", "Fixed Amount (IDR)"]),
  value: z.string().min(1, "Value is required"),
  period: z.string().min(1, "Period is required"),
  status: z.enum(["Active", "Expired"]),
});
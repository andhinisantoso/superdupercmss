import { z } from "zod";

export const studentSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  dob: z.string().min(1, "DOB is required"),
  school: z.string().min(1, "School is required"),
  joinDate: z.string().min(1, "Join date is required"),
  lastEnroll: z.string().min(1, "Last activity date is required"),
  parentName: z.string().min(1, "Parent name is required"),
  parentPhone: z.string().min(1, "Parent phone is required"),
  parentEmail: z.string().email("Invalid email"),
  parentPassword: z.string().min(6, "Password min 6 chars"),
  activeProgram: z.string().min(1),
  creditLeft: z.coerce.number().min(0),
  product: z.string().optional(),
});

export const invoiceSchema = z.object({
  studentId: z.string().min(1),
  date: z.string().min(1),
  product: z.string().min(1),
  type: z.string().min(1),
  status: z.enum(["Paid", "Pending", "Cancelled"]),
  amount: z.string().min(1),
  credits: z.coerce.number().min(0),
});

export const topupSchema = z.object({
  studentId: z.string().min(1),
  product: z.string().min(1),
  credits: z.coerce.number().min(1),
  price: z.string().min(1),
  date: z.string().min(1),
});

export const feedbackSchema = z.object({
  studentId: z.string().min(1),
  type: z.string().min(1),
  teacher: z.string().min(1),
  content: z.string().min(1),
});
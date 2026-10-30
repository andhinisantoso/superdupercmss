import { z } from "zod";

const paymentStatusSchema = z.enum(["Pending Payment", "Success Payment"]);
const dateSchema = z.iso.date();
export const invoiceStatusSchema = z.enum([
  "Paid",
  "Overdue",
  "Pending Payment",
  "Voided",
]);

export const trialSchema = z.object({
  id: z.string().optional(),
  student: z.string().trim().min(1, "Student name is required."),
  age: z.string().trim().min(1, "Age or grade is required."),
  parent: z.string().trim().min(1, "Parent name is required."),
  phone: z.string().trim().min(1, "Phone number is required."),
  email: z.string().trim().email("Enter a valid email address."),
  consultant: z.string().trim().min(1),
  instructor: z.string().trim().min(1),
  program: z.string().trim().min(1),
  date: dateSchema,
  time: z.string().min(1),
  background: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  feedback: z.string().optional().default(""),
  status: z.enum(["Scheduled", "Completed", "Canceled", "Enrolled"]).optional(),
});

export const enrollmentSchema = z.object({
  candidateRef: z.string().optional().default(""),
  parentPhone: z.string().trim().optional().default(""),
  parentPassword: z.string().optional().default(""),
  student: z.string().trim().min(1, "Student name is required."),
  parent: z.string().trim().min(1, "Parent name is required."),
  email: z.string().trim().email("Enter a valid email address."),
  program: z.string().trim().min(1),
  productPackage: z.string().min(1),
  credits: z.coerce.number().int().positive(),
  session: z.string().min(1),
  startDate: dateSchema,
  paymentStatus: paymentStatusSchema,
});

export const rolloverSchema = z.object({
  studentId: z.string().trim().min(1, "Student name is required."),
  productPackage: z.string().min(1),
  creditsAdded: z.coerce.number().int().positive().optional(),
  course: z.string().min(1),
  session: z.string().min(1),
  paymentStatus: paymentStatusSchema,
});

export const updateEnrollmentSchema = enrollmentSchema.extend({
  id: z.string().trim().min(1),
});

export const generateInvoiceSchema = z.object({
  sourceId: z.string().min(1, "Please select an enrollment or rollover source"),
  studentName: z.string().trim().optional().default(""),
  parentName: z.string().trim().optional().default(""),
  program: z.string().trim().optional().default(""),
  package: z.string().trim().optional().default(""),
  session: z.string().trim().optional().default(""),
  manualAmount: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().positive().optional(),
  ),
  inCharge: z.string().min(1),
  invDate: dateSchema,
  dueDate: dateSchema,
  status: invoiceStatusSchema,
  additionalItems: z
    .array(z.enum(["0", "500000", "250000", "150000"]))
    .max(10)
    .default([]),
  discounts: z
    .array(z.enum(["0", "200000", "300000", "0.1"]))
    .max(10)
    .default([]),
})
  .refine((data) => data.dueDate >= data.invDate, {
    path: ["dueDate"],
    message: "Due date must be on or after the invoice date.",
  })
  .refine(
    (data) =>
      data.sourceId !== "manual" ||
      Boolean(data.studentName && data.parentName && data.program && data.manualAmount),
    {
      path: ["studentName"],
      message: "Enter the student, parent, program, and amount for a manual invoice.",
    },
  );

"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

import type { FormState } from "@/lib/types/forms";
import {
  feedbackSchema,
  invoiceSchema,
  studentSchema,
  topupSchema,
} from "@/lib/schemas/students";
import { getCurrentUser } from "@/server/auth/current-user";
import { STUDENTS_BRANCH } from "@/server/data/students-seed";
import { studentsStore } from "@/server/data/students-store";
import type { Student } from "@/lib/types/students";
import { assertCan } from "@/server/policies/can";

function createInvoiceCode() {
  return `INV-${new Date().getFullYear()}-${randomUUID()
    .slice(0, 8)
    .toUpperCase()}`;
}

export async function saveStudentAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();
  assertCan(actor, "students.manage", { branchId: STUDENTS_BRANCH.id });

  const parsed = studentSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Invalid fields",
    };
  }

  const data = parsed.data;

  try {
    if (data.id) {
      studentsStore.update(data.id, {
        name: data.name,
        dob: data.dob,
        school: data.school,
        joinDate: data.joinDate,
        lastEnroll: data.lastEnroll,
        parentName: data.parentName,
        parentEmail: data.parentEmail,
        parentPhone: data.parentPhone,
        parentPassword: data.parentPassword,
        activePrograms: [data.activeProgram],
        creditLeft: data.creditLeft,
      });
    } else {
      const newStudent: Student = {
        id: `std-${randomUUID()}`,
        name: data.name,
        dob: data.dob,
        school: data.school,
        joinDate: data.joinDate,
        lastEnroll: data.lastEnroll,
        parentName: data.parentName,
        parentEmail: data.parentEmail,
        parentPhone: data.parentPhone,
        parentPassword: data.parentPassword,
        creditLeft: data.creditLeft,
        activePrograms: [data.activeProgram],
        attendedCount: 0,
        bookedCount: 0,
        plans: [
          {
            name: data.activeProgram,
            status: "Active",
            progress: "Lesson 1",
            date: data.joinDate,
            logs: [`Enrolled on ${data.joinDate}`],
          },
        ],
        schedules: { upcoming: [], past: [] },
        purchases:
          data.creditLeft > 0
            ? [
                {
                  invoiceCode: createInvoiceCode(),
                  date: data.lastEnroll,
                  name: data.product || "Package",
                  type: "Top-up Credits",
                  status: "Paid",
                  amount: "Calculated",
                  credits: data.creditLeft,
                },
              ]
            : [],
        reports: [],
      };
      studentsStore.create(newStudent);
    }

    revalidatePath("/students");
    return { status: "success", message: "Student saved successfully" };
  } catch (error) {
    console.error("Failed to save student", error);
    return { status: "error", message: "Failed to save student" };
  }
}

export async function createInvoiceAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();
  assertCan(actor, "students.manage", { branchId: STUDENTS_BRANCH.id });

  const parsed = invoiceSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return { status: "error", message: "Invalid invoice data" };
  }

  try {
    const student = studentsStore.getById(parsed.data.studentId);
    if (!student) return { status: "error", message: "Student not found" };

    student.purchases.unshift({
      invoiceCode: createInvoiceCode(),
      date: parsed.data.date,
      name: parsed.data.product,
      type: parsed.data.type,
      status: parsed.data.status,
      amount: parsed.data.amount,
      credits: parsed.data.credits,
    });

    if (parsed.data.status === "Paid" && parsed.data.credits > 0) {
      student.creditLeft += parsed.data.credits;
      student.lastEnroll = parsed.data.date;
    }

    studentsStore.update(student.id, student);
    revalidatePath("/students");
    return { status: "success", message: "Invoice created" };
  } catch (error) {
    console.error("Failed to create student invoice", error);
    return { status: "error", message: "Failed to create invoice" };
  }
}

export async function createTopupAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();
  assertCan(actor, "students.manage", { branchId: STUDENTS_BRANCH.id });

  const parsed = topupSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { status: "error", message: "Invalid top-up data" };
  }

  try {
    const student = studentsStore.getById(parsed.data.studentId);
    if (!student) return { status: "error", message: "Student not found" };

    student.creditLeft += parsed.data.credits;
    student.lastEnroll = parsed.data.date;
    student.purchases.unshift({
      invoiceCode: createInvoiceCode(),
      date: parsed.data.date,
      name: parsed.data.product,
      type: "Top-up Credits",
      status: "Paid",
      amount: parsed.data.price,
      credits: parsed.data.credits,
    });

    studentsStore.update(student.id, student);
    revalidatePath("/students");
    return { status: "success", message: "Top-up applied" };
  } catch (error) {
    console.error("Failed to top up student credits", error);
    return { status: "error", message: "Failed to apply top-up" };
  }
}

export async function createFeedbackAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();
  assertCan(actor, "students.manage", { branchId: STUDENTS_BRANCH.id });

  const parsed = feedbackSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return { status: "error", message: "Invalid feedback data" };
  }

  try {
    const student = studentsStore.getById(parsed.data.studentId);
    if (!student) return { status: "error", message: "Student not found" };

    student.reports.unshift({
      type: parsed.data.type,
      teacher: parsed.data.teacher,
      date: new Date().toISOString().slice(0, 10),
      content: parsed.data.content,
      status: "Sent to Parents 📤",
    });

    studentsStore.update(student.id, student);
    revalidatePath("/students");
    return { status: "success", message: "Feedback sent" };
  } catch (error) {
    console.error("Failed to create student feedback", error);
    return { status: "error", message: "Failed to send feedback" };
  }
}

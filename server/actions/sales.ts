"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

import {
  enrollmentSchema,
  generateInvoiceSchema,
  invoiceStatusSchema,
  rolloverSchema,
  trialSchema,
  updateEnrollmentSchema,
} from "@/lib/schemas/sales";
import type { FormState } from "@/lib/types/forms";
import type { InvoiceStatus, SalesInvoice } from "@/lib/types/sales";
import type { Student } from "@/lib/types/students";
import { getCurrentUser } from "@/server/auth/current-user";
import { refProducts, SALES_BRANCH } from "@/server/data/sales-seed";
import { salesStore } from "@/server/data/sales-store";
import { studentsStore } from "@/server/data/students-store";
import { assertCan } from "@/server/policies/can";

function assertCanManageSales() {
  return getCurrentUser().then((actor) => {
    assertCan(actor, "sales.manage", { branchId: SALES_BRANCH.id });
  });
}

function revalidateSalesRoutes() {
  for (const path of [
    "/sales",
    "/sales/trial",
    "/sales/enrollment",
    "/sales/rollover",
    "/sales/invoice",
  ]) {
    revalidatePath(path);
  }
}

function addSixMonths(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  date.setUTCMonth(date.getUTCMonth() + 6);
  return date.toISOString().slice(0, 10);
}

function formatIdDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00.000Z`));
}

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export async function saveTrialAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageSales();

  const parsed = trialSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the trial details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const trial = {
    ...parsed.data,
    id: parsed.data.id ?? `T-${randomUUID()}`,
    status:
      parsed.data.status ??
      ("Scheduled" as const),
  };
  salesStore.saveTrial(trial);
  revalidateSalesRoutes();
  return { status: "success", message: "Trial saved successfully." };
}

export async function saveEnrollmentAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageSales();

  const parsed = enrollmentSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the enrollment details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const product = refProducts.find(
    (item) => item.id === parsed.data.productPackage,
  );
  if (!product) {
    return { status: "error", message: "The selected package was not found." };
  }

  const date = parsed.data.startDate;
  let student = parsed.data.student;
  let parent = parsed.data.parent;
  let email = parsed.data.email;
  let program = parsed.data.program;
  let studentRecord: Student | null = null;
  if (parsed.data.candidateRef.startsWith("trial_")) {
    const trialId = parsed.data.candidateRef.slice("trial_".length);
    const trial = salesStore.getTrials().find((item) => item.id === trialId);
    if (!trial) {
      return { status: "error", message: "Selected trial candidate not found." };
    }
    student = trial.student;
    parent = trial.parent;
    email = trial.email;
    program = trial.program;
    studentRecord = studentsStore.getAll().find((item) => item.name === student) ?? null;
  } else if (parsed.data.candidateRef.startsWith("student_")) {
    const studentId = parsed.data.candidateRef.slice("student_".length);
    studentRecord = studentsStore.getById(studentId);
    if (!studentRecord) {
      return { status: "error", message: "Selected student not found." };
    }
    student = studentRecord.name;
    parent = studentRecord.parentName;
    email = studentRecord.parentEmail;
    program = studentRecord.activePrograms[0] ?? parsed.data.program;
  } else if (parsed.data.candidateRef) {
    return { status: "error", message: "Invalid enrollment candidate." };
  }

  const enrollment = {
    id: `E-${randomUUID()}`,
    student,
    parent,
    email,
    program,
    package: `${product.name} (${parsed.data.credits} Credits - ${product.price})`,
    session: parsed.data.session,
    date: formatIdDate(date),
    validUntil: formatIdDate(addSixMonths(date)),
    status: parsed.data.paymentStatus,
  };

  salesStore.saveEnrollment(enrollment);
  if (studentRecord) {
    studentsStore.update(studentRecord.id, {
      creditLeft: studentRecord.creditLeft + parsed.data.credits,
      lastEnroll: date,
      activePrograms: [program],
    });
  } else {
    const newStudentId = `std-${randomUUID()}`;
    studentsStore.create({
      id: newStudentId,
      name: student,
      dob: "",
      school: "",
      joinDate: date,
      lastEnroll: date,
      parentName: parent,
      parentEmail: email,
      parentPhone: parsed.data.parentPhone,
      parentPassword: parsed.data.parentPassword || undefined,
      creditLeft: parsed.data.credits,
      activePrograms: [program],
      attendedCount: 0,
      bookedCount: 0,
      plans: [{
        name: `${program} - ${product.name}`,
        status: "Active",
        progress: `0 of ${parsed.data.credits} lessons completed`,
        date: `${formatIdDate(date)} - Present`,
        logs: [`Enrolled on ${formatIdDate(date)}`],
      }],
      schedules: { upcoming: [], past: [] },
      purchases: [],
      reports: [],
    });
  }
  if (parsed.data.candidateRef.startsWith("trial_")) {
    const trialId = parsed.data.candidateRef.slice("trial_".length);
    const trial = salesStore.getTrials().find((item) => item.id === trialId);
    if (trial) salesStore.saveTrial({ ...trial, status: "Enrolled" });
  }

  revalidateSalesRoutes();
  revalidatePath("/students");
  return { status: "success", message: "Student enrolled successfully." };
}

export async function updateEnrollmentAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageSales();

  const parsed = updateEnrollmentSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the enrollment details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const enrollment = salesStore
    .getEnrollments()
    .find((item) => item.id === parsed.data.id);
  if (!enrollment) {
    return { status: "error", message: "Enrollment not found." };
  }
  const product = refProducts.find(
    (item) => item.id === parsed.data.productPackage,
  );
  if (!product) {
    return { status: "error", message: "The selected package was not found." };
  }

  Object.assign(enrollment, {
    student: parsed.data.student,
    parent: parsed.data.parent,
    email: parsed.data.email,
    program: parsed.data.program,
    package: `${product.name} (${parsed.data.credits} Credits - ${product.price})`,
    session: parsed.data.session,
    date: formatIdDate(parsed.data.startDate),
    validUntil: formatIdDate(addSixMonths(parsed.data.startDate)),
    status: parsed.data.paymentStatus,
  });

  revalidateSalesRoutes();
  return { status: "success", message: "Enrollment updated successfully." };
}

export async function processRolloverAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageSales();

  const parsed = rolloverSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the rollover details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const product = refProducts.find(
    (item) => item.id === parsed.data.productPackage,
  );
  if (!product) {
    return { status: "error", message: "The selected package was not found." };
  }
  const student = studentsStore.getById(parsed.data.studentId);
  if (!student) {
    return { status: "error", message: "Selected student not found." };
  }

  const dateAdded = new Date().toISOString().slice(0, 10);
  salesStore.saveRollover({
    id: `R-${randomUUID()}`,
    student: student.name,
    product: `${product.name} (${product.credits} Credits - ${product.price})`,
    course: parsed.data.course,
    creditsAdded: parsed.data.creditsAdded ?? product.credits,
    session: parsed.data.session,
    dateAdded: formatIdDate(dateAdded),
    validUntil: formatIdDate(addSixMonths(dateAdded)),
    status: parsed.data.paymentStatus,
  });
  if (parsed.data.paymentStatus === "Success Payment") {
    studentsStore.update(student.id, {
      creditLeft: student.creditLeft + (parsed.data.creditsAdded ?? product.credits),
      activePrograms: [parsed.data.course],
    });
  }

  revalidateSalesRoutes();
  revalidatePath("/students");
  return { status: "success", message: "Rollover processed successfully." };
}

export async function generateInvoiceAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageSales();

  const parsed = generateInvoiceSchema.safeParse(
    {
      ...Object.fromEntries(formData.entries()),
      additionalItems: formData.getAll("additionalItems"),
      discounts: formData.getAll("discounts"),
    },
  );
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please check the invoice details.",
    };
  }

  const [sourceType, sourceId] = parsed.data.sourceId.split("_", 2);
  const enrollment =
    sourceType === "enroll"
      ? salesStore.getEnrollments().find((item) => item.id === sourceId)
      : undefined;
  const rollover =
    sourceType === "rollover"
      ? salesStore.getRollovers().find((item) => item.id === sourceId)
      : undefined;
  const source = enrollment ?? rollover;
  const isManual = parsed.data.sourceId === "manual";
  if (!isManual && !source) {
    return { status: "error", message: "Selected enrollment or rollover not found." };
  }

  const productText = enrollment?.package ?? rollover?.product ?? "";
  const product = refProducts.find((item) => productText.startsWith(item.name));
  const basePrice = isManual
    ? parsed.data.manualAmount ?? 0
    : Number(product?.price.replace(/[^\d]/g, "") ?? 0);
  if (!basePrice) {
    return { status: "error", message: "Could not determine invoice amount." };
  }

  const additionalTotal = parsed.data.additionalItems.reduce(
    (total, amount) => total + Number(amount),
    0,
  );
  const finalAmount = Math.max(0, parsed.data.discounts.reduce((total, discount) => {
    if (discount === "0.1") return Math.round(total * 0.9);
    return total - Number(discount);
  }, basePrice + additionalTotal));
  const sourceProgram = isManual
    ? parsed.data.program
    : enrollment?.program ?? rollover?.course;
  const sourceTrial = salesStore
    .getTrials()
    .find((trial) => trial.student === source?.student);
  const sourceStudent = studentsStore
    .getAll()
    .find((student) => student.name === source?.student);

  if (!isManual && salesStore.getInvoices().some((invoice) => invoice.sourceId === parsed.data.sourceId)) {
    return { status: "error", message: "An invoice already exists for this source." };
  }

  const invoice: SalesInvoice = {
    id: `INV-${new Date().getUTCFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`,
    sourceId: isManual ? undefined : parsed.data.sourceId,
    invDate: parsed.data.invDate,
    student: isManual ? parsed.data.studentName : source?.student ?? "",
    parent: isManual
      ? parsed.data.parentName
      : enrollment?.parent ?? sourceStudent?.parentName ?? `Parent of ${source?.student ?? ""}`,
    phone: sourceStudent?.parentPhone ?? sourceTrial?.phone ?? "",
    email: enrollment?.email ?? sourceStudent?.parentEmail ?? sourceTrial?.email ?? "",
    program: `${sourceProgram ?? ""}${parsed.data.package ? ` (${parsed.data.package})` : ""}`,
    credits: isManual ? "" : String(product?.credits ?? rollover?.creditsAdded ?? ""),
    term: isManual
      ? "As specified"
      : `${formatIdDate(parsed.data.invDate)} to ${formatIdDate(addSixMonths(parsed.data.invDate))}`,
    session: parsed.data.session,
    inCharge: parsed.data.inCharge,
    amount: formatRupiah(finalAmount),
    rawAmount: finalAmount,
    dueDate: parsed.data.dueDate,
    status: parsed.data.status,
    receiptNo:
      parsed.data.status === "Paid"
        ? `K-STB-R26-${randomUUID().slice(0, 8).toUpperCase()}`
        : undefined,
    paymentDate:
      parsed.data.status === "Paid" ? parsed.data.invDate : undefined,
    paymentMethod: parsed.data.status === "Paid" ? "Bank Payment" : undefined,
  };

  salesStore.saveInvoice(invoice);
  revalidateSalesRoutes();
  return { status: "success", message: "Invoice generated successfully." };
}

export async function updateInvoiceStatusAction(
  invoiceId: string,
  newStatus: InvoiceStatus,
): Promise<FormState> {
  await assertCanManageSales();

  const parsedStatus = invoiceStatusSchema.safeParse(newStatus);
  if (!parsedStatus.success || !invoiceId.trim()) {
    return { status: "error", message: "Invalid invoice status update." };
  }

  const invoice = salesStore.getInvoices().find((item) => item.id === invoiceId);
  if (!invoice) {
    return { status: "error", message: "Invoice not found." };
  }

  invoice.status = parsedStatus.data;
  if (parsedStatus.data === "Paid" && !invoice.receiptNo) {
    invoice.receiptNo = `K-STB-R26-${randomUUID().slice(0, 8).toUpperCase()}`;
    invoice.paymentDate = new Date().toISOString().slice(0, 10);
    invoice.paymentMethod = "Bank Payment";
  } else if (parsedStatus.data !== "Paid") {
    invoice.receiptNo = undefined;
    invoice.paymentDate = undefined;
    invoice.paymentMethod = undefined;
  }

  revalidateSalesRoutes();
  return { status: "success", message: "Invoice status updated." };
}

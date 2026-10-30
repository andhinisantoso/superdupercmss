"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

import { branchExpenseSchema } from "@/lib/schemas/branch";
import type { FormState } from "@/lib/types/forms";
import type { BranchExpense } from "@/lib/types/branch";
import { getCurrentUser } from "@/server/auth/current-user";
import { branchStore } from "@/server/data/branch-store";
import { BRANCH } from "@/server/data/branch-seed";
import { assertCan } from "@/server/policies/can";

async function assertCanManageBranch() {
  const actor = await getCurrentUser();
  assertCan(actor, "branch.manage", { branchId: BRANCH.id });
}

function getJakartaDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

export async function saveBranchExpenseAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  await assertCanManageBranch();

  const parsed = branchExpenseSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the expense details.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existing = parsed.data.id
    ? branchStore.getExpenses().find((item) => item.id === parsed.data.id)
    : undefined;
  if (parsed.data.id && !existing) {
    return { status: "error", message: "Expense record was not found." };
  }
  if (existing?.locked) {
    return {
      status: "error",
      message: "System-locked payroll expenses cannot be changed.",
    };
  }

  const expense: BranchExpense = {
    id: existing?.id ?? randomUUID(),
    category: parsed.data.category,
    description: parsed.data.description,
    recipient: parsed.data.recipient,
    date: existing?.date ?? getJakartaDate(),
    amount: parsed.data.amount,
    status: existing?.status ?? "Paid",
    locked: false,
  };
  branchStore.saveExpense(expense);
  revalidatePath("/branch");

  return {
    status: "success",
    message: existing ? "Branch expense updated." : "Branch expense recorded.",
  };
}

export async function deleteBranchExpenseAction(id: string): Promise<FormState> {
  await assertCanManageBranch();

  const expense = branchStore.getExpenses().find((item) => item.id === id);
  if (!expense) {
    return { status: "error", message: "Expense record was not found." };
  }
  if (expense.locked) {
    return {
      status: "error",
      message: "System-locked payroll expenses cannot be deleted.",
    };
  }

  if (!branchStore.deleteExpense(id)) {
    return { status: "error", message: "Could not delete the expense record." };
  }
  revalidatePath("/branch");

  return { status: "success", message: "Branch expense deleted." };
}

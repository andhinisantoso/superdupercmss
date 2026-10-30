"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

import type { FormState } from "@/lib/types/forms";
import {
  achievementNoteSchema,
  kpiTargetSchema,
} from "@/lib/schemas/performance";
import { getCurrentUser } from "@/server/auth/current-user";
import { PERFORMANCE_BRANCH } from "@/server/data/performance-seed";
import {
  findKpi,
  prependAchievement,
  setKpiTarget,
} from "@/server/data/performance-store";
import { can } from "@/server/policies/can";

function fieldErrorsFrom(error: {
  flatten: () => { fieldErrors: Record<string, string[] | undefined> };
}) {
  return error.flatten().fieldErrors;
}

export async function createAchievementNote(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();

  if (!can(actor, "performance.manage", { branchId: PERFORMANCE_BRANCH.id })) {
    return {
      status: "error",
      message: "You do not have permission to post achievements for this branch.",
    };
  }

  const parsed = achievementNoteSchema.safeParse({
    period: formData.get("period"),
    title: formData.get("title"),
    body: formData.get("body"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  prependAchievement(parsed.data.period, {
    id: randomUUID(),
    title: parsed.data.title,
    body: parsed.data.body,
    authorName: actor.name,
    postedAt: new Date().toISOString().slice(0, 10),
  });

  revalidatePath("/performance");

  return {
    status: "success",
    message: "Achievement note posted successfully.",
  };
}

export async function updateKpiTarget(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const actor = await getCurrentUser();

  if (!can(actor, "performance.manage", { branchId: PERFORMANCE_BRANCH.id })) {
    return {
      status: "error",
      message: "You do not have permission to edit targets for this branch.",
    };
  }

  const parsed = kpiTargetSchema.safeParse({
    period: formData.get("period"),
    kpiId: formData.get("kpiId"),
    target: formData.get("target"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  const kpi = findKpi(parsed.data.period, parsed.data.kpiId);

  if (!kpi || !kpi.editable) {
    return {
      status: "error",
      message: "This metric cannot be edited.",
    };
  }

  const absoluteTarget =
    kpi.unit === "currency"
      ? Math.round(parsed.data.target * 1_000_000)
      : parsed.data.target;

  setKpiTarget(parsed.data.period, parsed.data.kpiId, absoluteTarget);
  revalidatePath("/performance");

  return {
    status: "success",
    message: "Target metric updated.",
  };
}

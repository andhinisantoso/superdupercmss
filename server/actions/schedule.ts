"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  addStudentSchema,
  classSettingsSchema,
  classStudentSelectionSchema,
  updateStudentSchema,
} from "@/lib/schemas/schedule";
import type { FormState } from "@/lib/types/forms";
import type { ClassSchedule, EnrolledStudent } from "@/lib/types/schedule";
import { getCurrentUser } from "@/server/auth/current-user";
import { scheduleStore } from "@/server/data/schedule-store";
import { SCHEDULE_BRANCH } from "@/server/data/schedule-seed";
import { assertCan } from "@/server/policies/can";

function getFieldErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[] | undefined> };
}) {
  return error.flatten().fieldErrors;
}

function parseStudentSelections(value: string) {
  let rawStudents: unknown;
  try {
    rawStudents = JSON.parse(value);
  } catch {
    return { error: "Student selection data is invalid." } as const;
  }

  const parsed = classStudentSelectionSchema.array().max(100).safeParse(rawStudents);
  if (!parsed.success) {
    return { error: "Student selection data is invalid." } as const;
  }

  const selected = parsed.data.filter((student) => student.studentId.length > 0);
  const selectedIds = selected.map((student) => student.studentId);
  if (new Set(selectedIds).size !== selectedIds.length) {
    return { error: "A student can only be added once to a class." } as const;
  }
  return { selected } as const;
}

function buildEnrolledStudents(
  selections: z.infer<typeof classStudentSelectionSchema>[],
  preserveIds: boolean,
): EnrolledStudent[] | null {
  const registeredStudents = scheduleStore.getRegisteredStudents();
  const students: EnrolledStudent[] = [];

  for (const selection of selections) {
    const registered = registeredStudents.find(({ id }) => id === selection.studentId);
    if (!registered) return null;

    students.push({
      id: preserveIds && selection.id ? selection.id : `student-${randomUUID()}`,
      name: registered.name,
      course: selection.course || registered.defaultCourse,
      lesson: selection.lesson || registered.lastLesson,
      notes: "",
      driveLink: registered.driveLink,
      attendance: "Present",
      creditLeft: registered.creditLeft,
    });
  }
  return students;
}

function addWeeks(date: string, weeks: number): string {
  const result = new Date(`${date}T12:00:00.000Z`);
  result.setUTCDate(result.getUTCDate() + weeks * 7);
  return result.toISOString().slice(0, 10);
}

export async function saveClassAction(_previousState: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  await assertCan(user, "schedule.manage", { branchId: SCHEDULE_BRANCH.id });

  const parsed = classSettingsSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the class details.",
      fieldErrors: getFieldErrors(parsed.error),
    };
  }

  const selectionResult = parseStudentSelections(parsed.data.studentsJson);
  if ("error" in selectionResult) return { status: "error", message: selectionResult.error };

  const { id, code, date, startTime, endTime, teacher, room, isRecurring } = parsed.data;
  const existingClass = id ? scheduleStore.getClassById(id) : null;
  if (id && !existingClass) return { status: "error", message: "Class not found." };

  const weeksToGenerate = isRecurring ? 4 : 1;
  const classInstances: ClassSchedule[] = [];
  for (let week = 0; week < weeksToGenerate; week++) {
    const students = buildEnrolledStudents(selectionResult.selected, week === 0 && Boolean(id));
    if (!students) {
      return { status: "error", message: "One or more selected students are no longer available." };
    }

    classInstances.push({
      id: week === 0 && id ? id : `cls-${randomUUID()}`,
      code,
      date: addWeeks(date, week),
      startTime,
      endTime,
      teacher,
      room,
      status: week === 0 && existingClass ? existingClass.status : "Scheduled",
      students,
    });
  }

  try {
    scheduleStore.saveClasses(classInstances, id);
    revalidatePath("/schedule");
    return {
      status: "success",
      message: isRecurring
        ? `Weekly classes created for ${weeksToGenerate} weeks.`
        : "Class saved successfully.",
    };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Schedule conflict:")) {
      return { status: "error", message: error.message.slice("Schedule conflict:".length).trim() };
    }
    console.error("Failed to save scheduled class", error);
    return { status: "error", message: "Failed to save class. Please try again." };
  }
}

export async function deleteClassAction(classId: string): Promise<FormState> {
  const user = await getCurrentUser();
  await assertCan(user, "schedule.manage", { branchId: SCHEDULE_BRANCH.id });

  if (typeof classId !== "string" || !classId.trim()) {
    return { status: "error", message: "A class is required." };
  }
  if (!scheduleStore.getClassById(classId)) {
    return { status: "error", message: "Class not found." };
  }

  try {
    scheduleStore.deleteClass(classId);
    revalidatePath("/schedule");
    return { status: "success", message: "Class deleted." };
  } catch (error) {
    console.error("Failed to delete scheduled class", error);
    return { status: "error", message: "Failed to delete class. Please try again." };
  }
}

export async function addStudentAction(_previousState: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  await assertCan(user, "schedule.manage", { branchId: SCHEDULE_BRANCH.id });

  const parsed = addStudentSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please select a registered student.",
      fieldErrors: getFieldErrors(parsed.error),
    };
  }

  const registered = scheduleStore.getRegisteredStudents().find(({ id }) => id === parsed.data.studentId);
  if (!registered) return { status: "error", message: "The selected student is no longer available." };

  try {
    scheduleStore.addStudent(parsed.data.classId, {
      id: `student-${randomUUID()}`,
      name: registered.name,
      course: registered.defaultCourse,
      lesson: registered.lastLesson,
      notes: "",
      driveLink: registered.driveLink,
      attendance: "Present",
      creditLeft: registered.creditLeft,
    });
    revalidatePath("/schedule");
    return { status: "success", message: "Student added to class." };
  } catch (error) {
    console.error("Failed to add student to class", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to add student. Please try again.",
    };
  }
}

export async function updateStudentAction(formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  await assertCan(user, "schedule.manage", { branchId: SCHEDULE_BRANCH.id });

  const parsed = updateStudentSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { status: "error", message: "Student update is invalid.", fieldErrors: getFieldErrors(parsed.error) };
  }

  const { classId, studentId, field, value } = parsed.data;
  if (field === "name" && value.length === 0) {
    return { status: "error", message: "Student name cannot be empty." };
  }
  if (field === "driveLink" && value) {
    try {
      if (new URL(value).protocol !== "https:") {
        return { status: "error", message: "Drive links must use HTTPS." };
      }
    } catch {
      return { status: "error", message: "Enter a valid Drive link." };
    }
  }

  try {
    scheduleStore.updateStudentField(classId, studentId, field, value);
    revalidatePath("/schedule");
    return { status: "success", message: "Student updated." };
  } catch (error) {
    console.error("Failed to update scheduled student", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to update student. Please try again.",
    };
  }
}

export async function removeStudentAction(classId: string, studentId: string): Promise<FormState> {
  const user = await getCurrentUser();
  await assertCan(user, "schedule.manage", { branchId: SCHEDULE_BRANCH.id });

  if (typeof classId !== "string" || typeof studentId !== "string" || !classId.trim() || !studentId.trim()) {
    return { status: "error", message: "Class and student are required." };
  }

  const cls = scheduleStore.getClassById(classId);
  if (!cls || !cls.students.some(({ id }) => id === studentId)) {
    return { status: "error", message: "Student or class not found." };
  }

  try {
    scheduleStore.removeStudent(classId, studentId);
    revalidatePath("/schedule");
    return { status: "success", message: "Student removed from class." };
  } catch (error) {
    console.error("Failed to remove student from class", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to remove student. Please try again.",
    };
  }
}

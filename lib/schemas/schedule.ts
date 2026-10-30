import { z } from "zod";

export const classStudentSelectionSchema = z.object({
  id: z.string().trim().max(100).optional(),
  studentId: z.string().trim().max(100),
  course: z.string().trim().max(100).optional(),
  lesson: z.string().trim().max(100).optional(),
});

export const classSettingsSchema = z.object({
  id: z.string().trim().max(100).optional(),
  code: z.string().trim().min(1, "Class code is required").max(100),
  date: z.iso.date({ error: "Enter a valid class date." }),
  startTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Enter a valid start time."),
  endTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Enter a valid end time."),
  teacher: z.string().trim().min(1, "Teacher is required").max(100),
  room: z.string().trim().min(1, "Room is required").max(100),
  isRecurring: z.enum(["on"]).optional(),
  studentsJson: z.string().min(1, "Students data is required.").max(20_000),
}).refine((value) => value.startTime < value.endTime, {
  path: ["endTime"],
  message: "End time must be after start time.",
});

export const addStudentSchema = z.object({
  classId: z.string().trim().min(1, "Class ID is required").max(100),
  studentId: z.string().trim().min(1, "Please select a student").max(100),
});

export const updateStudentSchema = z.object({
  classId: z.string().trim().min(1).max(100),
  studentId: z.string().trim().min(1).max(100),
  field: z.enum(["name", "course", "lesson", "attendance", "driveLink", "notes"]),
  value: z.string().trim().max(2000),
});
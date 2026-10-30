import { z } from "zod";

export const performancePeriodSchema = z.enum(["mtd", "q3", "ytd"]);

export const achievementNoteSchema = z.object({
  period: performancePeriodSchema,
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(80, "Title must be 80 characters or fewer."),
  body: z
    .string()
    .trim()
    .min(10, "Details must be at least 10 characters.")
    .max(600, "Details must be 600 characters or fewer."),
});

export const kpiTargetSchema = z.object({
  period: performancePeriodSchema,
  kpiId: z.enum(["revenue", "conversion", "enrollment", "capacity"]),
  target: z.coerce
    .number({ error: "Enter a valid number." })
    .positive("Target must be greater than zero.")
    .finite(),
});

export type AchievementNoteInput = z.infer<typeof achievementNoteSchema>;
export type KpiTargetInput = z.infer<typeof kpiTargetSchema>;

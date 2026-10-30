import { ClassSchedule, ClassStats } from "@/lib/types/schedule";

export function calculateClassStats(cls: ClassSchedule): ClassStats {
  const stats: ClassStats = { total: cls.students.length, present: 0, absent: 0, reschedule: 0 };
  
  for (const student of cls.students) {
    if (student.attendance === "Present") stats.present++;
    if (student.attendance === "Absent") stats.absent++;
    if (student.attendance === "Reschedule") stats.reschedule++;
  }
  
  return stats;
}
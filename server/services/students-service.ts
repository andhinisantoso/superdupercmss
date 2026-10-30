import { Student, StudentsStats } from "@/lib/types/students";

export function calculateStudentsStats(students: Student[]): StudentsStats {
  const stats: StudentsStats = {
    totalEnrolled: students.length,
    activeLearning: 0,
    studentsLowOnCredits: 0,
    activePrograms: 0,
  };

  const programsSet = new Set<string>();

  students.forEach(st => {
    if (st.creditLeft > 0) stats.activeLearning++;
    if (st.creditLeft < 3) stats.studentsLowOnCredits++;
    st.activePrograms.forEach(p => programsSet.add(p));
  });

  stats.activePrograms = programsSet.size;

  return stats;
}
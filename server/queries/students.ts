import { studentsStore } from "../data/students-store";
import { calculateStudentsStats } from "../services/students-service";
import { assertCan } from "../policies/can";
import { getCurrentUser } from "../auth/current-user";
import { STUDENTS_BRANCH } from "../data/students-seed";

export async function getStudents(search?: string, program?: string) {
  const user = await getCurrentUser();
  assertCan(user, "students.read", { branchId: STUDENTS_BRANCH.id });

  let students = studentsStore.getAll();

  if (search || program) {
    const s = search?.toLowerCase() || "";
    students = students.filter(st => {
      const matchSearch = !s || st.name.toLowerCase().includes(s) || st.parentName.toLowerCase().includes(s);
      const matchProgram = !program || program === "ALL" || st.activePrograms.includes(program);
      return matchSearch && matchProgram;
    });
  }

  const stats = calculateStudentsStats(studentsStore.getAll()); // Stats always total
  return { students, stats };
}

export async function getStudentById(id: string) {
  const user = await getCurrentUser();
  assertCan(user, "students.read", { branchId: STUDENTS_BRANCH.id });

  const student = studentsStore.getById(id);
  if (!student) throw new Error("Student not found");
  
  return student;
}
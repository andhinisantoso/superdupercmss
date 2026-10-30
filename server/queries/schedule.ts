import { scheduleStore } from "../data/schedule-store";
import { SCHEDULE_BRANCH } from "../data/schedule-seed";
import { assertCan } from "../policies/can";
import { getCurrentUser } from "../auth/current-user";

export async function getSchedules(type: "upcoming" | "past" = "upcoming", search?: string, teacher?: string, course?: string) {
  const user = await getCurrentUser();
  assertCan(user, "schedule.read", { branchId: SCHEDULE_BRANCH.id });

  let days = scheduleStore.getAll().filter(d => d.type === type);

  // Menerapkan filter pencarian
  if (search || teacher || course) {
    const s = search?.toLowerCase() || "";
    days = days.map(day => {
      const filteredClasses = day.classes.filter(cls => {
        const matchesSearch = !s || cls.code.toLowerCase().includes(s) || cls.teacher.toLowerCase().includes(s) || cls.students.some(st => st.name.toLowerCase().includes(s));
        const matchesTeacher = !teacher || teacher === "ALL" || cls.teacher === teacher;
        const matchesCourse = !course || course === "ALL" || cls.students.some(st => st.course.toLowerCase().includes(course.toLowerCase()));
        
        return matchesSearch && matchesTeacher && matchesCourse;
      });
      return { ...day, classes: filteredClasses };
    }).filter(day => day.classes.length > 0);
  }

  return days;
}

export async function getClassDetails(classId: string) {
  const user = await getCurrentUser();
  assertCan(user, "schedule.read", { branchId: SCHEDULE_BRANCH.id });

  return scheduleStore.getClassById(classId);
}

export async function getRegisteredStudents() {
  const user = await getCurrentUser();
  assertCan(user, "schedule.read", { branchId: SCHEDULE_BRANCH.id });

  return scheduleStore.getRegisteredStudents();
}
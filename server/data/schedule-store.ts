import { randomUUID } from "node:crypto";
import { ClassSchedule, ScheduleDay, RegisteredStudent } from "@/lib/types/schedule";
import type { EnrolledStudent } from "@/lib/types/schedule";

type EditableStudentField = keyof Pick<
  EnrolledStudent,
  "name" | "course" | "lesson" | "attendance" | "driveLink" | "notes"
>;

// Data dummy awal dengan struktur baru
const seedRegisteredStudents: RegisteredStudent[] = [
  { id: "reg-1", name: "Nara Putri", defaultCourse: "Literacy Basics", lastLesson: "Lesson 1", creditLeft: 10, driveLink: "" },
  { id: "reg-2", name: "Bima Pratama", defaultCourse: "Numeracy", lastLesson: "Lesson 2", creditLeft: 8, driveLink: "" },
  { id: "reg-3", name: "Alya Salsabila", defaultCourse: "Conversation A1", lastLesson: "Lesson 3", creditLeft: 12, driveLink: "" },
];

const seedSchedule: ScheduleDay[] = [
  {
    id: "sch-1",
    day: "Tuesday, 27 Oct 2026",
    type: "upcoming",
    classes: [
      { id: "cls-1", code: "Literacy Basics-01", date: "2026-10-27", startTime: "09:00", endTime: "10:00", teacher: "Dewi Lestari", room: "Room 1", status: "Completed", students: [] },
      { id: "cls-2", code: "Numeracy-02", date: "2026-10-27", startTime: "10:30", endTime: "11:30", teacher: "Fajar", room: "Room 2", status: "Ongoing", students: [] },
      {
        id: "cls-3", code: "Conversation A2-01", date: "2026-10-27", startTime: "16:00", endTime: "17:00", teacher: "Maya Lestari", room: "Room 2", status: "Scheduled", 
        students: [
          { id: "s-1", name: "Nara Putri", course: "Conversation A2", lesson: "Meeting 5", notes: "", driveLink: "", attendance: "Present", creditLeft: 10 },
          { id: "s-2", name: "Bima Pratama", course: "Conversation A2", lesson: "Meeting 5", notes: "", driveLink: "", attendance: "Present", creditLeft: 8 }
        ]
      }
    ]
  }
];

const globalStore = global as unknown as {
  scheduleStore: ScheduleDay[];
  registeredStudentsStore: RegisteredStudent[];
};
if (!globalStore.scheduleStore) {
  globalStore.scheduleStore = structuredClone(seedSchedule);
  globalStore.registeredStudentsStore = structuredClone(seedRegisteredStudents);
}

export const scheduleStore = {
  getAll: () => globalStore.scheduleStore,
  getRegisteredStudents: () => globalStore.registeredStudentsStore,
  
  getClassById: (classId: string) => {
    for (const day of globalStore.scheduleStore) {
      const found = day.classes.find(c => c.id === classId);
      if (found) return found;
    }
    return null;
  },

  saveClasses: (classData: ClassSchedule[], replaceClassId?: string) => {
    if (classData.length === 0) return;

    const incomingIds = classData.map(({ id }) => id);
    if (incomingIds.some((id) => !id) || new Set(incomingIds).size !== incomingIds.length) {
      throw new Error("Every scheduled class must have a unique ID.");
    }

    const existingClasses = globalStore.scheduleStore
      .flatMap(({ classes }) => classes)
      .filter(({ id }) => id !== replaceClassId);
    const allClasses = [...existingClasses, ...classData];

    for (let index = existingClasses.length; index < allClasses.length; index++) {
      const current = allClasses[index];
      const conflict = allClasses.slice(0, index).find((other) => {
        if (other.date !== current.date) return false;
        const overlaps = current.startTime < other.endTime && current.endTime > other.startTime;
        return overlaps && (current.teacher === other.teacher || current.room === other.room);
      });

      if (conflict) {
        const resource = conflict.teacher === current.teacher
          ? `Teacher ${current.teacher}`
          : `Room ${current.room}`;
        throw new Error(`Schedule conflict: ${resource} already has a class during this time on ${current.date}.`);
      }
    }

    const nextDays = globalStore.scheduleStore
      .map((day) => ({
        ...day,
        classes: day.classes
          .filter(({ id }) => id !== replaceClassId)
          .map((scheduledClass) => structuredClone(scheduledClass)),
      }))
      .filter(({ classes }) => classes.length > 0);

    for (const scheduledClass of classData) {
      const date = new Date(`${scheduledClass.date}T12:00:00.000Z`);
      const dayName = new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        timeZone: "UTC",
      }).format(date);
      const dateString = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
      const dayLabel = `${dayName}, ${dateString}`;
      let dayGroup = nextDays.find((day) => day.day === dayLabel);

      if (!dayGroup) {
        dayGroup = {
          id: `sch-${randomUUID()}`,
          day: dayLabel,
          type: "upcoming",
          classes: [],
        };
        nextDays.push(dayGroup);
      }

      dayGroup.classes.push(structuredClone(scheduledClass));
    }

    globalStore.scheduleStore = nextDays;
  },

  saveClass: (classData: ClassSchedule) => {
    const normalizedClass = {
      ...classData,
      id: classData.id || `cls-${randomUUID()}`,
    };
    scheduleStore.saveClasses([normalizedClass], classData.id || undefined);
  },

  addStudent: (classId: string, student: EnrolledStudent) => {
    const cls = scheduleStore.getClassById(classId);
    if (!cls) throw new Error("Class not found");
    if (cls.students.some(({ id }) => id === student.id)) {
      throw new Error("Student is already enrolled in this class");
    }
    cls.students.push(student);
  },

  updateStudentField: (
    classId: string,
    studentId: string,
    field: EditableStudentField,
    value: string,
  ) => {
    const cls = scheduleStore.getClassById(classId);
    if (!cls) throw new Error("Class not found");
    const student = cls.students.find(({ id }) => id === studentId);
    if (!student) throw new Error("Student not found");

    if (field === "attendance") {
      if (value !== "Present" && value !== "Absent" && value !== "Reschedule") {
        throw new Error("Invalid attendance status");
      }
      student.attendance = value;
      return;
    }

    student[field] = value;
  },

  removeStudent: (classId: string, studentId: string) => {
    const cls = scheduleStore.getClassById(classId);
    if (!cls) throw new Error("Class not found");
    cls.students = cls.students.filter(({ id }) => id !== studentId);
  },

  deleteClass: (classId: string) => {
    for (const day of globalStore.scheduleStore) {
      day.classes = day.classes.filter(c => c.id !== classId);
    }
    globalStore.scheduleStore = globalStore.scheduleStore.filter(d => d.classes.length > 0);
  }
};
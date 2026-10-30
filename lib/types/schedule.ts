import { FormState } from "./forms";

export interface RegisteredStudent {
  id: string;
  name: string;
  defaultCourse: string;
  lastLesson: string;
  creditLeft: number;
  driveLink: string;
}

export interface EnrolledStudent {
  id: string;
  name: string;
  course: string;
  lesson: string;
  notes: string;
  driveLink: string;
  attendance: "Present" | "Absent" | "Reschedule";
  creditLeft: number;
}

export interface ClassSchedule {
  id: string;
  code: string;
  date: string;
  startTime: string;
  endTime: string;
  teacher: string;
  room: string;
  status: "Scheduled" | "Ongoing" | "Completed";
  students: EnrolledStudent[];
}

export interface ScheduleDay {
  id: string;
  day: string;
  type: "upcoming" | "past";
  classes: ClassSchedule[];
}

export interface ClassStats {
  total: number;
  present: number;
  absent: number;
  reschedule: number;
}
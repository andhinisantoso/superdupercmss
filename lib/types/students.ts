import { FormState } from "./forms";

export interface StudentPlan {
  name: string;
  status: "Active" | "Completed";
  progress: string;
  date: string;
  logs: string[];
}

export interface StudentSchedule {
  title: string;
  date: string;
  teacher: string;
  status: "Booked" | "Attended" | "Reschedule";
}

export interface StudentPurchase {
  invoiceCode: string;
  date: string;
  name: string;
  type: string;
  status: "Paid" | "Pending" | "Cancelled";
  amount: string;
  credits: number;
}

export interface StudentReport {
  type: string;
  teacher: string;
  date: string;
  content: string;
  status: string;
}

export interface Student {
  id: string;
  name: string;
  dob: string;
  school: string;
  joinDate: string;
  lastEnroll: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  parentPassword?: string;
  creditLeft: number;
  activePrograms: string[];
  attendedCount: number;
  bookedCount: number;
  plans: StudentPlan[];
  schedules: {
    upcoming: StudentSchedule[];
    past: StudentSchedule[];
  };
  purchases: StudentPurchase[];
  reports: StudentReport[];
}

export interface StudentsStats {
  totalEnrolled: number;
  activeLearning: number;
  studentsLowOnCredits: number;
  activePrograms: number;
}
import { Student } from "@/lib/types/students";

export const STUDENTS_BRANCH = {
  id: "branch-setiabudi",
} as const;

export const studentsSeed: Student[] = [
  {
    id: "std-101",
    name: "Nathan Wijaya",
    dob: "2012-03-14",
    school: "Jakarta Intercultural School (Grade 7)",
    joinDate: "2026-08-15",
    lastEnroll: "2026-10-28",
    parentName: "Hendra Wijaya",
    parentEmail: "hendra.wijaya@gmail.com",
    parentPhone: "+62 812-8899-1029",
    parentPassword: "NathanPass2026!",
    creditLeft: 10,
    activePrograms: ["Web Dev Advanced"],
    attendedCount: 4,
    bookedCount: 2,
    plans: [
      { name: "Web Dev Advanced Program", status: "Active", progress: "Lesson 4 of 12", date: "Aug 2026 - Present", logs: ["Enrolled on 15 Aug 2026", "Completed Lesson 3 on 21 Oct 2026"] },
      { name: "HTML/CSS Fundamentals", status: "Completed", progress: "12 of 12 Completed", date: "Jun 2026 - Aug 2026", logs: ["Final project submitted on 14 Aug 2026"] }
    ],
    schedules: {
      upcoming: [
        { title: "Web Dev Advanced (Lesson 5)", date: "Thu, 30 Oct 2026 · 15:30", teacher: "Alex", status: "Booked" }
      ],
      past: [
        { title: "Web Dev Advanced (Lesson 4)", date: "Tue, 28 Oct 2026 · 15:30", teacher: "Alex", status: "Attended" }
      ]
    },
    purchases: [
      { invoiceCode: "INV-2026-801", date: "2026-08-15", name: "12 Sessions Regular Pack", type: "Top-up Credits", status: "Paid", amount: "Rp 3.600.000", credits: 12 }
    ],
    reports: [
      { type: "Session Progress Report", teacher: "Alex", date: "28 Oct 2026", content: "Nathan showed great understanding of JavaScript events.", status: "Sent to Parents 📤" }
    ]
  },
  {
    id: "std-102",
    name: "Julian Vance",
    dob: "2011-07-22",
    school: "British School Jakarta (Grade 8)",
    joinDate: "2026-06-10",
    lastEnroll: "2026-10-26",
    parentName: "Robert Vance",
    parentEmail: "robert.vance@yahoo.com",
    parentPhone: "+62 811-9988-2233",
    parentPassword: "JulianVance#99",
    creditLeft: 12,
    activePrograms: ["Fullstack React"],
    attendedCount: 12,
    bookedCount: 1,
    plans: [
      { name: "Fullstack React Masterclass", status: "Active", progress: "Module 3 of 6", date: "Jun 2026 - Present", logs: ["Enrolled on 10 Jun 2026"] }
    ],
    schedules: {
      upcoming: [{ title: "React State Management", date: "Fri, 31 Oct 2026 · 16:00", teacher: "Sarah", status: "Booked" }],
      past: [{ title: "React Components Intro", date: "Mon, 26 Oct 2026 · 16:00", teacher: "Sarah", status: "Attended" }]
    },
    purchases: [
      { invoiceCode: "INV-2026-610", date: "2026-06-10", name: "24 Sessions Intensive Pack", type: "Top-up Credits", status: "Paid", amount: "Rp 6.800.000", credits: 24 }
    ],
    reports: []
  }
];
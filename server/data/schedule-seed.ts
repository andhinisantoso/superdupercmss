import { ScheduleDay, RegisteredStudent } from "@/lib/types/schedule";

export const SCHEDULE_BRANCH = {
  id: "branch-setiabudi",
} as const;

export const courseOptions = [
  "Web Dev Advanced", "Fullstack React", "HTML/CSS Fundamentals", 
  "Python PCB3", "Python Data Science Kids", "Roblox Studio Intro", 
  "Roblox Lua Scripting", "Scratch PCB1", "Scratch Junior"
];

export const lessonOptions = [
  "Lesson 1: Introduction", "Lesson 2: HTML Forms & Inputs", "Lesson 3: Animated Stories", 
  "Lesson 4: Flexbox & Grid Layouts", "Lesson 5: Touched Events & Teleports", 
  "Lesson 6: Pandas DataFrames", "Lesson 8: React Hooks & State", "Lesson 10: OOP & Classes"
];

export const registeredStudentsSeed: RegisteredStudent[] = [
  { id: "reg-101", name: "Nathan Wijaya", defaultCourse: "Web Dev Advanced", lastLesson: "Lesson 4: Flexbox & Grid Layouts", creditLeft: 10, driveLink: "https://drive.google.com/drive/folders/demo-nathan" },
  { id: "reg-102", name: "Julian Vance", defaultCourse: "Fullstack React", lastLesson: "Lesson 8: React Hooks & State", creditLeft: 12, driveLink: "https://drive.google.com/drive/folders/demo-julian" },
  { id: "reg-103", name: "Clara Setya", defaultCourse: "HTML/CSS Fundamentals", lastLesson: "Lesson 2: HTML Forms & Inputs", creditLeft: 8, driveLink: "https://drive.google.com/drive/folders/demo-clara" },
  { id: "reg-104", name: "Hagia Pratama", defaultCourse: "Python PCB3", lastLesson: "Lesson 10: OOP & Classes", creditLeft: 5, driveLink: "https://drive.google.com/drive/folders/demo-hagia" },
];

export const scheduleSeed: ScheduleDay[] = [
  {
    id: "sch-1",
    day: "Wednesday, 28 Oct 2026",
    type: "upcoming",
    classes: [
      {
        id: "cls-1",
        code: "Classroom A - Front-End Web Dev",
        date: "2026-10-28",
        startTime: "13:30",
        endTime: "15:30",
        teacher: "Coach Sarah",
        room: "Room 1",
        status: "Scheduled",
        students: [
          { id: "s1", name: "Nathan Wijaya", course: "Web Dev Advanced", lesson: "Lesson 4: Flexbox & Grid Layouts", notes: "Completed grid exercise with great efficiency.", driveLink: "https://drive.google.com/drive/folders/demo-nathan", attendance: "Present", creditLeft: 10 },
          { id: "s2", name: "Julian Vance", course: "Fullstack React", lesson: "Lesson 8: React Hooks & State", notes: "Needs review on useEffect dependencies.", driveLink: "https://drive.google.com/drive/folders/demo-julian", attendance: "Reschedule", creditLeft: 12 },
        ]
      },
      {
        id: "cls-2",
        code: "Lab 2 - Python PCB Level 3",
        date: "2026-10-28",
        startTime: "15:30",
        endTime: "17:00",
        teacher: "Coach Alex",
        room: "Room 2",
        status: "Ongoing",
        students: [
          { id: "s4", name: "Hagia Pratama", course: "Python PCB3", lesson: "Lesson 10: OOP & Classes", notes: "Understood class inheritance quickly.", driveLink: "https://drive.google.com/drive/folders/demo-hagia", attendance: "Present", creditLeft: 5 },
        ]
      }
    ]
  },
  {
    id: "sch-3",
    day: "Tuesday, 27 Oct 2026",
    type: "past",
    classes: [
      {
        id: "cls-3",
        code: "Room 103 - Scratch Junior Beginners",
        date: "2026-10-27",
        startTime: "14:00",
        endTime: "15:30",
        teacher: "Coach Alex",
        room: "Room 3",
        status: "Completed",
        students: [
          { id: "s8", name: "Budi Santoso", course: "Scratch PCB1", lesson: "Lesson 3: Animated Stories", notes: "Great animation logic.", driveLink: "https://drive.google.com/drive/folders/demo-budi", attendance: "Present", creditLeft: 7 },
        ]
      }
    ]
  }
];
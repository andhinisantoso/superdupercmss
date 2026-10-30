import { DashboardData } from "@/lib/types/dashboard";

export const dashboardSeed: DashboardData = {
  stats: [
    { id: "1", label: "Active students", value: "248", trendText: "vs. last month", trendValue: "↗ 8.2%", isPositive: true, icon: "♙" },
    { id: "2", label: "Invoiced this month", value: "$86.4K", trendText: "vs. last month", trendValue: "↗ 5.4%", isPositive: true, icon: "▧" },
    { id: "3", label: "Sessions delivered", value: "186", trendText: "vs. last week", trendValue: "↗ 12 this week", isPositive: true, icon: "◷" },
    { id: "4", label: "Attendance rate", value: "94.8%", trendText: "vs. last month", trendValue: "↗ 2.1%", isPositive: true, icon: "✓" }
  ],
  performance: [
    { month: "May", retention: 70, churned: 15, newJoins: 35 },
    { month: "Jun", retention: 75, churned: 12, newJoins: 40 },
    { month: "Jul", retention: 72, churned: 18, newJoins: 30 },
    { month: "Aug", retention: 82, churned: 10, newJoins: 45 },
    { month: "Sep", retention: 85, churned: 8, newJoins: 38 },
    { month: "Oct", retention: 90, churned: 6, newJoins: 50 }
  ],
  reminders: [
    { id: "r1", name: "Nathan Wijaya", course: "Python PCB2", branch: "STB", creditsLeft: 1, level: 1 },
    { id: "r2", name: "Hagia Pratama", course: "Python PCB3", branch: "STB", creditsLeft: 1, level: 1 },
    { id: "r3", name: "Carissa Tan", course: "Web Development", branch: "STB", creditsLeft: 2, level: 2 },
    { id: "r4", name: "Julian Vance", course: "Scratch Junior", branch: "STB", creditsLeft: 3, level: 3 }
  ],
  schedule: [
    { date: "26", day: "MON", isToday: false, slots: [
      { id: "s1", time: "14:00 - 15:30", title: "Scratch PCB1", location: "Room 101", coach: "Coach Alex", type: "regular" },
      { id: "s2", time: "16:00 - 17:30", title: "Python PCB2", location: "Lab A", coach: "Coach Sarah", type: "advanced" }
    ]},
    { date: "27", day: "TUE", isToday: false, slots: [
      { id: "s3", time: "15:00 - 16:30", title: "Roblox Dev", location: "Lab B", coach: "Coach Ken", type: "special" }
    ]},
    { date: "28", day: "WED", isToday: true, slots: [
      { id: "s4", time: "13:30 - 15:00", title: "Web Dev Advanced", location: "Lab A", coach: "Coach Sarah", type: "regular" },
      { id: "s5", time: "15:30 - 17:00", title: "Python PCB3", location: "Room 102", coach: "Coach Alex", type: "regular" }
    ]},
    { date: "29", day: "THU", isToday: false, slots: [
      { id: "s6", time: "14:30 - 16:00", title: "App Inventor", location: "Lab B", coach: "Coach Rian", type: "advanced" }
    ]},
    { date: "30", day: "FRI", isToday: false, slots: [
      { id: "s7", time: "14:00 - 15:30", title: "Scratch Junior", location: "Room 101", coach: "Coach Maya", type: "regular" },
      { id: "s8", time: "16:00 - 17:30", title: "Data Science Kids", location: "Lab A", coach: "Coach Ken", type: "special" }
    ]},
    { date: "31", day: "SAT", isToday: false, slots: [
      { id: "s9", time: "09:00 - 10:30", title: "Python Intro", location: "Lab A", coach: "Coach Sarah", type: "special" },
      { id: "s10", time: "11:00 - 12:30", title: "Roblox Studio", location: "Lab B", coach: "Coach Rian", type: "regular" }
    ]},
    { date: "01", day: "SUN", isToday: false, slots: [
      { id: "s11", time: "10:00 - 11:30", title: "AI & Robotics", location: "Lab A", coach: "Coach Alex", type: "advanced" }
    ]}
  ],
  actions: [
    { id: "a1", title: "4 Replacements Pending", description: "Needs schedule assignment", status: "Urgent", icon: "↻" },
    { id: "a2", title: "2 Transfer Requests", description: "Inbound from BSD Branch", status: "Pending", icon: "⇄" },
    { id: "a3", title: "3 Trial Follow-ups", description: "Attended trial this week", status: "Follow-up", icon: "◇" }
  ],
  birthdays: [
    { id: "b1", name: "Clara Setya", details: "Turning 11 · Roblox Dev", when: "Today", icon: "🎉" },
    { id: "b2", name: "Kevin Pratama", details: "Turning 9 · Scratch PCB1", when: "Tomorrow", icon: "🎂" },
    { id: "b3", name: "Arisya Putri", details: "Turning 14 · Python Advanced", when: "31 Oct", icon: "🎈" }
  ],
  systemStatus: [
    { id: "ss1", title: "Tutor Allocation", description: "100% classes assigned", status: "Optimal", icon: "✓" },
    { id: "ss2", title: "Invoice Collection", description: "91% paid on schedule", status: "Good", icon: "▧" },
    { id: "ss3", title: "Feedback Pending", description: "6 reports ready for review", status: "Review", icon: "✎" }
  ],
  recentStudents: [
    { id: "rs1", name: "Nathan Wijaya", studentId: "#STD-9021", course: "Python PCB2", parentName: "Budi Wijaya", creditsUsed: 1, creditsTotal: 12, status: "Low Credit" },
    { id: "rs2", name: "Hagia Pratama", studentId: "#STD-9022", course: "Python PCB3", parentName: "Dewi Pratama", creditsUsed: 1, creditsTotal: 12, status: "Low Credit" },
    { id: "rs3", name: "Carissa Tan", studentId: "#STD-9023", course: "Web Development", parentName: "Michael Tan", creditsUsed: 2, creditsTotal: 12, status: "Renewal Due" },
    { id: "rs4", name: "Julian Vance", studentId: "#STD-9024", course: "Scratch Junior", parentName: "Sarah Vance", creditsUsed: 10, creditsTotal: 12, status: "Active" }
  ]
};
export interface StatMetric {
  id: string;
  label: string;
  value: string;
  trendText: string;
  trendValue: string;
  isPositive: boolean;
  icon: string;
}

export interface ChartData {
  month: string;
  retention: number;
  churned: number;
  newJoins: number;
}

export interface CreditReminder {
  id: string;
  name: string;
  course: string;
  branch: string;
  creditsLeft: number;
  level: 1 | 2 | 3;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  title: string;
  location: string;
  coach: string;
  type: 'regular' | 'advanced' | 'special';
}

export interface DailySchedule {
  date: string;
  day: string;
  isToday: boolean;
  slots: ScheduleSlot[];
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  status: 'Urgent' | 'Pending' | 'Follow-up';
  icon: string;
}

export interface Birthday {
  id: string;
  name: string;
  details: string;
  when: string;
  icon: string;
}

export interface SystemStatus {
  id: string;
  title: string;
  description: string;
  status: 'Optimal' | 'Good' | 'Review';
  icon: string;
}

export interface RecentStudent {
  id: string;
  name: string;
  studentId: string;
  course: string;
  parentName: string;
  creditsUsed: number;
  creditsTotal: number;
  status: 'Low Credit' | 'Renewal Due' | 'Active';
}

export interface DashboardData {
  stats: StatMetric[];
  performance: ChartData[];
  reminders: CreditReminder[];
  schedule: DailySchedule[];
  actions: ActionItem[];
  birthdays: Birthday[];
  systemStatus: SystemStatus[];
  recentStudents: RecentStudent[];
}
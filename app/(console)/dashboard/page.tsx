import { Suspense } from "react";
import { io } from "next/cache";
import { getCurrentUser } from "@/server/auth/current-user";
import { getDashboardData } from "@/server/queries/dashboard";
import { WelcomeBanner } from "@/features/dashboard/components/welcome-banner";
import { DashboardStats } from "@/features/dashboard/components/dashboard-stats";
import { DashboardCharts } from "@/features/dashboard/components/dashboard-charts";
import { DashboardInsights } from "@/features/dashboard/components/dashboard-insights";
import { RecentStudents } from "@/features/dashboard/components/recent-students";
import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton";
import { WeeklySchedule } from "@/features/dashboard/components/weekly-schedule";

async function DashboardContent() {
  const user = await getCurrentUser();
  const data = await getDashboardData();

  await io();
  const todayDateStr = new Intl.DateTimeFormat('en-GB', { 
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
  }).format(new Date());

  return (
    <div className="px-4 pb-10 pt-0">
      <WelcomeBanner userName={user?.name || "Alexandra"} dateString={todayDateStr} />
      <DashboardStats stats={data.stats} />
      <DashboardCharts performance={data.performance} reminders={data.reminders} />
      
      {/* Komponen yang baru disisipkan */}
      <WeeklySchedule schedule={data.schedule} />
      
      <DashboardInsights actions={data.actions} birthdays={data.birthdays} systemStatus={data.systemStatus} />
      <RecentStudents students={data.recentStudents} />
    </div>
  );
  
}

export default function Page() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
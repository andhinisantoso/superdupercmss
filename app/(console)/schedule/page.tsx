import { Suspense } from "react";
import { ScheduleLayout } from "@/features/schedule/components/schedule-layout";
import { Skeleton } from "@/components/ui/skeleton";
import { getRegisteredStudents, getSchedules } from "@/server/queries/schedule";

async function ScheduleContent() {
  const [scheduleDays, registeredStudents] = await Promise.all([
    getSchedules("upcoming"),
    getRegisteredStudents(),
  ]);

  return <ScheduleLayout scheduleDays={scheduleDays} registeredStudents={registeredStudents} />;
}

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-2">
      <Suspense
        fallback={
          <div className="flex gap-6">
            <Skeleton className="h-[600px] flex-1 rounded-[24px]" />
            <Skeleton className="h-[600px] w-[380px] rounded-[24px]" />
          </div>
        }
      >
        <ScheduleContent />
      </Suspense>
    </div>
  );
}

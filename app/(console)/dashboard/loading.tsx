import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton";

export default function Loading() {
  return (
    <div className="p-4 pb-10" role="status" aria-label="Loading dashboard">
      <DashboardSkeleton />
    </div>
  );
}
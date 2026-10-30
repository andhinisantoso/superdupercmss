import { Skeleton } from "@/components/ui/skeleton";

export function PerformanceSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-[188px] rounded-card" />
      <Skeleton className="h-[78px] rounded-panel" />
      <Skeleton className="h-[240px] rounded-card" />
      <Skeleton className="h-[340px] rounded-card" />
      <div className="grid gap-5 xl:grid-cols-[3fr_2fr]">
        <Skeleton className="h-[280px] rounded-card" />
        <Skeleton className="h-[280px] rounded-card" />
      </div>
    </div>
  );
}

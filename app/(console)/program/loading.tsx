import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-6 max-w-[1240px] mx-auto">
      <Skeleton className="h-12 w-1/3 rounded-card" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <Skeleton className="h-[200px] w-full rounded-card" />
        <Skeleton className="h-[200px] w-full rounded-card" />
        <Skeleton className="h-[200px] w-full rounded-card" />
      </div>
    </div>
  );
}
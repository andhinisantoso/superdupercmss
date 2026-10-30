import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-6 max-w-[1240px] mx-auto">
      <Skeleton className="h-24 w-full rounded-card" />
      <Skeleton className="h-[500px] w-full rounded-card" />
    </div>
  );
}
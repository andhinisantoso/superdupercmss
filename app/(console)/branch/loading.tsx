import { Skeleton } from "@/components/ui/skeleton";

export default function BranchLoading() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-48 w-full rounded-card" />
      <Skeleton className="h-24 w-full rounded-card" />
      <Skeleton className="h-80 w-full rounded-card" />
    </div>
  );
}

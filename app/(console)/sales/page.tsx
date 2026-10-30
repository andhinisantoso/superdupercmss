import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SalesPageContent } from "@/features/sales/components/sales-page-content";

async function SalesContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return <SalesPageContent searchParams={params} />;
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="max-w-[1240px] w-full mx-auto px-1">
      <Suspense fallback={<div className="space-y-4"><Skeleton className="h-24 w-full rounded-card"/><Skeleton className="h-[400px] w-full rounded-card"/></div>}>
        <SalesContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
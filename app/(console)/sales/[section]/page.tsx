import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { SalesPageContent } from "@/features/sales/components/sales-page-content";
import type { SalesTab } from "@/lib/types/sales";

const SECTION_TABS: Record<string, SalesTab> = {
  trial: "trial",
  enrollment: "enroll",
  rollover: "rollover",
  invoice: "invoice",
};

async function SalesSectionContent({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ section }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const initialTab = SECTION_TABS[section];

  if (!initialTab) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-[1240px] px-1">
      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-card" />
            <Skeleton className="h-[400px] w-full rounded-card" />
          </div>
        }
      >
        <SalesPageContent
          searchParams={resolvedSearchParams}
          initialTab={initialTab}
        />
      </Suspense>
    </div>
  );
}

export default function SalesSectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-24 w-full rounded-card" />
          <Skeleton className="h-[400px] w-full rounded-card" />
        </div>
      }
    >
      <SalesSectionContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

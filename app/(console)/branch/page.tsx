import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { BranchReport } from "@/features/branch/components/branch-report";
import { getBranchReport } from "@/server/queries/branch";
import type { BranchReportPeriod } from "@/lib/types/branch";

export const metadata: Metadata = {
  title: "Branch",
};

const REPORT_PERIODS: BranchReportPeriod[] = [
  "Oct 2026",
  "Sep 2026",
  "Q3 2026",
];

function parsePeriod(value: string | string[] | undefined): BranchReportPeriod {
  return typeof value === "string" &&
    (REPORT_PERIODS as string[]).includes(value)
    ? (value as BranchReportPeriod)
    : "Oct 2026";
}

function BranchReportSkeleton() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-48 w-full rounded-card" />
      <Skeleton className="h-24 w-full rounded-card" />
      <Skeleton className="h-80 w-full rounded-card" />
    </div>
  );
}

export default function BranchPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<BranchReportSkeleton />}>
      <BranchReportContent searchParams={searchParams} />
    </Suspense>
  );
}

async function BranchReportContent({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  const params = await searchParams;
  const report = await getBranchReport(parsePeriod(params.period));
  return <BranchReport report={report} />;
}

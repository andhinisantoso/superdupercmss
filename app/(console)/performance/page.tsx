import { Suspense } from "react";
import type { Metadata } from "next";


import { getCurrentUser } from "@/server/auth/current-user";
import { getPerformanceOverview } from "@/server/queries/performance";
import {
  PERFORMANCE_PERIODS,
  type PerformancePeriod,
} from "@/lib/types/performance";
import { AchievementNotes } from "@/features/performance/components/achievement-notes";
import { IncentiveTiers } from "@/features/performance/components/incentive-tiers";
import { PerformanceHero } from "@/features/performance/components/performance-hero";
import { PerformanceScorecard } from "@/features/performance/components/performance-scorecard";
import { PerformanceSkeleton } from "@/features/performance/components/performance-skeleton";
import { PerformanceToolbar } from "@/features/performance/components/performance-toolbar";
import { TeachingTeam } from "@/features/performance/components/teaching-team";

export const metadata: Metadata = {
  title: "Performance",
};

function parsePeriod(value: string | string[] | undefined): PerformancePeriod {
  if (
    typeof value === "string" &&
    (PERFORMANCE_PERIODS as string[]).includes(value)
  ) {
    return value as PerformancePeriod;
  }
  return "mtd";
}

export default function PerformancePage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<PerformanceSkeleton />}>
      <PerformanceContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PerformanceContent({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  const params = await searchParams;
  const period = parsePeriod(params.period);
  const actor = await getCurrentUser();
  const overview = await getPerformanceOverview(actor, period);

  return (
    <div className="min-w-0">
      <div className="print-only mb-5 border-b-2 border-primary pb-3">
        <h2 className="m-0 text-2xl font-black text-primary">
          KODECOON ACADEMY INDONESIA
        </h2>
        <p className="m-0 mt-1 text-xs text-slate-600">
          Official Branch Performance &amp; Operations Report —{" "}
          {overview.periodShortLabel}
        </p>
      </div>

      <PerformanceHero overview={overview} />

      <PerformanceToolbar
        period={overview.period}
        branchName={overview.branchName}
      />

      <div className="flex flex-col gap-5">
        <AchievementNotes notes={overview.notes} />

        <PerformanceScorecard overview={overview} />

        <div className="grid gap-5 xl:grid-cols-[3fr_2fr]">
          <TeachingTeam
            branchName={overview.branchName}
            team={overview.team}
          />
          <IncentiveTiers
            tiers={overview.tiers}
            unlockedBonusTotal={overview.unlockedBonusTotal}
          />
        </div>
      </div>
    </div>
  );
}

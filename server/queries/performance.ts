import type { PerformanceOverview, PerformancePeriod } from "@/lib/types/performance";
import type { Actor } from "@/server/auth/current-user";
import { PERFORMANCE_BRANCH } from "@/server/data/performance-seed";
import { getPeriodSeed } from "@/server/data/performance-store";
import { assertCan } from "@/server/policies/can";
import { buildOverview } from "@/server/services/performance-service";

export async function getPerformanceOverview(
  actor: Actor,
  period: PerformancePeriod,
): Promise<PerformanceOverview> {
  assertCan(actor, "performance.read", { branchId: PERFORMANCE_BRANCH.id });

  const seed = getPeriodSeed(period);

  return buildOverview({
    period,
    seed,
    branchName: PERFORMANCE_BRANCH.name,
    managerName: actor.name,
    managerInitials: actor.initials,
    managerRole: "Branch Lead",
  });
}

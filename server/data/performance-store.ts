import { PERFORMANCE_SEED } from "@/server/data/performance-seed";
import type {
  AchievementNote,
  KpiId,
  PerformancePeriod,
  PeriodSeed,
} from "@/lib/types/performance";

// Prototype store. Swap these functions for Drizzle queries against Neon when
// the schema migration lands; the page and actions already depend on this seam.
const store: Record<PerformancePeriod, PeriodSeed> =
  structuredClone(PERFORMANCE_SEED);

export function getPeriodSeed(period: PerformancePeriod): PeriodSeed {
  return store[period];
}

export function findKpi(period: PerformancePeriod, kpiId: KpiId) {
  return store[period].kpis.find((kpi) => kpi.id === kpiId);
}

export function setKpiTarget(
  period: PerformancePeriod,
  kpiId: KpiId,
  target: number,
): boolean {
  const kpi = findKpi(period, kpiId);

  if (!kpi || !kpi.editable) {
    return false;
  }

  kpi.target = target;
  return true;
}

export function prependAchievement(
  period: PerformancePeriod,
  note: AchievementNote,
): void {
  store[period].notes.unshift(note);
}

import type {
  IncentiveTierSeed,
  IncentiveTierView,
  KpiSeed,
  KpiStatus,
  PerformanceOverview,
  PerformancePeriod,
  PeriodSeed,
  ScoredKpi,
} from "@/lib/types/performance";

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

function attainment(actual: number, target: number) {
  return target <= 0 ? 0 : (actual / target) * 100;
}

function statusFor(rate: number): KpiStatus {
  if (rate >= 100) return "exceeded";
  if (rate >= 80) return "on_track";
  return "needs_attention";
}

export function scoreKpi(kpi: KpiSeed): ScoredKpi {
  const rate = round1(attainment(kpi.actual, kpi.target));

  return {
    ...kpi,
    rate,
    weightedScore: round1((kpi.weight * rate) / 100),
    status: statusFor(rate),
  };
}

export function gradeFor(score: number) {
  if (score >= 100) return "A+";
  if (score >= 95) return "A";
  if (score >= 90) return "A-";
  if (score >= 85) return "B+";
  if (score >= 80) return "B";
  if (score >= 75) return "C+";
  if (score >= 70) return "C";
  return "D";
}

function buildTier(tier: IncentiveTierSeed): IncentiveTierView {
  const progress = round1(Math.min(attainment(tier.actual, tier.target), 100));

  return {
    ...tier,
    progress,
    unlocked: tier.actual >= tier.target,
  };
}

interface BuildOverviewInput {
  period: PerformancePeriod;
  seed: PeriodSeed;
  branchName: string;
  managerName: string;
  managerInitials: string;
  managerRole: string;
}

export function buildOverview({
  period,
  seed,
  branchName,
  managerName,
  managerInitials,
  managerRole,
}: BuildOverviewInput): PerformanceOverview {
  const kpis = seed.kpis.map(scoreKpi);
  const tiers = seed.tiers.map(buildTier);

  const totalWeight = kpis.reduce((total, kpi) => total + kpi.weight, 0);
  const weightedTotal = kpis.reduce(
    (total, kpi) => total + kpi.weightedScore,
    0,
  );
  const overallScore =
    totalWeight > 0 ? round1((weightedTotal / totalWeight) * 100) : 0;

  const unlockedBonusTotal = tiers.reduce(
    (total, tier) =>
      tier.unlocked && tier.bonusAmount ? total + tier.bonusAmount : total,
    0,
  );

  return {
    period,
    periodLabel: seed.periodLabel,
    periodShortLabel: seed.periodShortLabel,
    branchName,
    managerName,
    managerInitials,
    managerRole,
    kpis,
    overallScore,
    overallGrade: gradeFor(overallScore),
    notes: seed.notes,
    team: seed.team,
    tiers,
    unlockedBonusTotal,
  };
}

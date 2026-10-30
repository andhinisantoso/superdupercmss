export type PerformancePeriod = "mtd" | "q3" | "ytd";

export const PERFORMANCE_PERIODS: PerformancePeriod[] = ["mtd", "q3", "ytd"];

export type KpiId = "revenue" | "conversion" | "enrollment" | "capacity";

export type KpiUnit = "currency" | "percent" | "count";

export type KpiStatus = "exceeded" | "on_track" | "needs_attention";

export type TierAccent = "success" | "brand" | "warm";

export interface KpiSeed {
  id: KpiId;
  label: string;
  unit: KpiUnit;
  target: number;
  actual: number;
  weight: number;
  editable: boolean;
}

export interface ScoredKpi extends KpiSeed {
  rate: number;
  weightedScore: number;
  status: KpiStatus;
}

export interface AchievementNote {
  id: string;
  title: string;
  body: string;
  authorName: string;
  postedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  hoursDelivered: number;
  hoursTarget: number;
  trialConversion: number;
  remark: string;
}

export interface IncentiveTierSeed {
  id: string;
  label: string;
  unit: "currency" | "count";
  target: number;
  actual: number;
  bonusAmount: number | null;
  accent: TierAccent;
}

export interface PeriodSeed {
  periodLabel: string;
  periodShortLabel: string;
  kpis: KpiSeed[];
  notes: AchievementNote[];
  team: TeamMember[];
  tiers: IncentiveTierSeed[];
}

export interface IncentiveTierView extends IncentiveTierSeed {
  progress: number;
  unlocked: boolean;
}

export interface PerformanceOverview {
  period: PerformancePeriod;
  periodLabel: string;
  periodShortLabel: string;
  branchName: string;
  managerName: string;
  managerInitials: string;
  managerRole: string;
  kpis: ScoredKpi[];
  overallScore: number;
  overallGrade: string;
  notes: AchievementNote[];
  team: TeamMember[];
  tiers: IncentiveTierView[];
  unlockedBonusTotal: number;
}

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  formatCompactRupiah,
  formatNumber,
  formatPercent,
  formatRupiah,
} from "@/lib/format";
import type {
  IncentiveTierView,
  PerformanceOverview,
  TierAccent,
} from "@/lib/types/performance";

const ACCENT_BAR: Record<TierAccent, string> = {
  success: "bg-success",
  brand: "bg-primary",
  warm: "bg-warm",
};

const ACCENT_TEXT: Record<TierAccent, string> = {
  success: "text-success-ink",
  brand: "text-primary",
  warm: "text-warning-ink",
};

export function IncentiveTiers({
  tiers,
  unlockedBonusTotal,
}: Pick<PerformanceOverview, "tiers" | "unlockedBonusTotal">) {
  return (
    <Card className="print:break-inside-avoid">
      <CardHeader>
        <div>
          <CardTitle>Branch Manager Incentive Tranches</CardTitle>
          <CardDescription>
            Quarterly leadership bonus milestones.
          </CardDescription>
        </div>
        <Badge tone="success">
          Total Unlocked: {formatCompactRupiah(unlockedBonusTotal)}
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 pt-1">
        {tiers.map((tier) => (
          <TierRow key={tier.id} tier={tier} />
        ))}
      </CardContent>
    </Card>
  );
}

function TierRow({ tier }: { tier: IncentiveTierView }) {
  const milestone =
    tier.unit === "currency"
      ? formatCompactRupiah(tier.target)
      : `${formatNumber(tier.target)} new enrollments`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-xs font-extrabold text-ink">
          {tier.label} · {milestone}
        </span>
        <span className={`text-[11px] font-extrabold ${ACCENT_TEXT[tier.accent]}`}>
          {tier.unlocked && tier.bonusAmount
            ? `Unlocked (${formatRupiah(tier.bonusAmount)} Bonus)`
            : `${formatPercent(tier.progress)} Progress`}
        </span>
      </div>
      <Progress
        value={tier.progress}
        label={tier.label}
        indicatorClassName={ACCENT_BAR[tier.accent]}
      />
    </div>
  );
}

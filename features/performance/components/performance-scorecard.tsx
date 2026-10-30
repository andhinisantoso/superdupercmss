import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPercent } from "@/lib/format";
import type {
  KpiStatus,
  PerformanceOverview,
  ScoredKpi,
} from "@/lib/types/performance";
import { EditTargetDialog } from "@/features/performance/components/edit-target-dialog";
import {
  formatKpiActual,
  formatKpiTarget,
} from "@/features/performance/lib/kpi-format";

const STATUS_BADGE: Record<
  KpiStatus,
  { tone: "success" | "brand" | "warning"; label: string }
> = {
  exceeded: { tone: "success", label: "Target Exceeded" },
  on_track: { tone: "brand", label: "On Track" },
  needs_attention: { tone: "warning", label: "Needs Attention" },
};

export function PerformanceScorecard({
  overview,
}: {
  overview: PerformanceOverview;
}) {
  return (
    <Card className="print:break-inside-avoid">
      <CardHeader>
        <div>
          <CardTitle>
            Central Manager KPI &amp; Personal Achievement Scorecard
          </CardTitle>
          <CardDescription>
            Evaluation results for {overview.managerName} ·{" "}
            {overview.periodLabel}
          </CardDescription>
        </div>
        <Badge tone="brand">
          Overall Grade: {overview.overallGrade} (
          {formatPercent(overview.overallScore)})
        </Badge>
      </CardHeader>

      <div className="overflow-hidden rounded-panel border border-border print:overflow-visible print:rounded-none print:border-0">
        <Table className="text-[12.5px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Key Achievement Indicator</TableHead>
              <TableHead>Target Metric</TableHead>
              <TableHead>Actual Attainment</TableHead>
              <TableHead>Achievement Rate</TableHead>
              <TableHead>Weight %</TableHead>
              <TableHead>Weighted Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center print:hidden">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {overview.kpis.map((kpi) => (
              <KpiRow key={kpi.id} kpi={kpi} period={overview.period} />
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}

function KpiRow({
  kpi,
  period,
}: {
  kpi: ScoredKpi;
  period: PerformanceOverview["period"];
}) {
  const status = STATUS_BADGE[kpi.status];

  return (
    <TableRow>
      <TableCell className="font-extrabold text-ink">{kpi.label}</TableCell>
      <TableCell>{formatKpiTarget(kpi)}</TableCell>
      <TableCell className="font-extrabold text-primary">
        {formatKpiActual(kpi)}
      </TableCell>
      <TableCell>{formatPercent(kpi.rate)}</TableCell>
      <TableCell>{kpi.weight}%</TableCell>
      <TableCell>
        {kpi.weightedScore.toFixed(1)} / {kpi.weight}
      </TableCell>
      <TableCell>
        <Badge tone={status.tone}>{status.label}</Badge>
      </TableCell>
      <TableCell className="text-center print:hidden">
        {kpi.editable ? (
          <EditTargetDialog period={period} kpi={kpi} />
        ) : (
          <span className="text-[11px] text-muted-foreground">Fixed</span>
        )}
      </TableCell>
    </TableRow>
  );
}

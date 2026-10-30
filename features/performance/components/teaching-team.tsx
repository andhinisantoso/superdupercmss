import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import type { TeamMember } from "@/lib/types/performance";

const AVATAR_STYLES = [
  "bg-primary-soft text-primary",
  "bg-ink-soft text-ink",
  "bg-violet-soft text-violet",
];

export function TeachingTeam({
  branchName,
  team,
}: {
  branchName: string;
  team: TeamMember[];
}) {
  return (
    <Card className="print:break-inside-avoid">
      <CardHeader>
        <div>
          <CardTitle>{branchName} Teaching Team Managed</CardTitle>
          <CardDescription>
            Performance of staff reporting to the Central Manager.
          </CardDescription>
        </div>
        <Badge tone="brand">{team.length} Instructors</Badge>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {team.map((member, index) => {
          const hoursRate = Math.round(
            (member.hoursDelivered / member.hoursTarget) * 100,
          );

          return (
            <div
              key={member.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-secondary p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-black ${AVATAR_STYLES[index % AVATAR_STYLES.length]}`}
                >
                  {member.initials}
                </span>
                <div className="min-w-0">
                  <p className="m-0 truncate text-[13px] font-extrabold text-ink">
                    {member.name}
                  </p>
                  <p className="m-0 mt-0.5 text-[11px] text-muted-foreground">
                    {member.hoursDelivered} / {member.hoursTarget} Teaching Hrs
                    ({hoursRate}%)
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className="m-0 text-[13px] font-extrabold text-primary">
                  {formatPercent(member.trialConversion)} Trial Conversion
                </p>
                <p className="m-0 mt-0.5 text-[11px] font-bold text-success-ink">
                  {member.remark}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionItem, Birthday, SystemStatus } from "@/lib/types/dashboard";

export function DashboardInsights({
  actions,
  birthdays,
  systemStatus
}: {
  actions: ActionItem[];
  birthdays: Birthday[];
  systemStatus: SystemStatus[];
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5 items-stretch">
      {/* Action Needed */}
      <Card className="p-5">
        <div className="mb-4">
          <h3 className="text-sm font-extrabold text-ink">Action Needed</h3>
          <div className="mt-1 text-[11px] text-muted-foreground">Pending tasks & requests</div>
        </div>
        <div className="flex flex-col divide-y divide-border">
          {actions.map((act) => (
            <div key={act.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">{act.icon}</div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-extrabold text-ink">{act.title}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{act.description}</div>
              </div>
              <Badge className="border border-border bg-transparent text-[9px]">{act.status}</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Birthdays */}
      <Card className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-ink">Upcoming Birthdays</h3>
            <div className="mt-1 text-[11px] text-muted-foreground">Students celebrating soon</div>
          </div>
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20">{birthdays.length} this week</Badge>
        </div>
        <div className="flex flex-col gap-2.5">
          {birthdays.map((bday) => (
            <div key={bday.id} className="flex items-center gap-3 rounded-2xl border border-border bg-warm p-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-lg">{bday.icon}</div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold text-ink">{bday.name}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{bday.details}</div>
              </div>
              <div className="whitespace-nowrap text-[9px] font-extrabold text-primary">{bday.when}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* System Status */}
      <Card className="p-5">
        <div className="mb-4">
          <h3 className="text-sm font-extrabold text-ink">System Status</h3>
          <div className="mt-1 text-[11px] text-muted-foreground">Branch health indicators</div>
        </div>
        <div className="flex flex-col divide-y divide-border">
          {systemStatus.map((sys) => (
            <div key={sys.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">{sys.icon}</div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-extrabold text-ink">{sys.title}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{sys.description}</div>
              </div>
              <Badge className="text-[9px]">{sys.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
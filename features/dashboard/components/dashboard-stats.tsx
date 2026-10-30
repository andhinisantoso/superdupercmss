import { Card } from "@/components/ui/card";
import { StatMetric } from "@/lib/types/dashboard";

export function DashboardStats({ stats }: { stats: StatMetric[] }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-5">
      {stats.map((stat) => (
        <Card key={stat.id} className="p-5">
          <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
            <span>{stat.label}</span>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-base text-primary">
              {stat.icon}
            </span>
          </div>
          <div className="my-3 text-3xl font-extrabold tracking-tight text-ink">
            {stat.value}
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <span className="font-extrabold text-success-ink">{stat.trendValue}</span>
            <span>{stat.trendText}</span>
          </div>
        </Card>
      ))}
    </section>
  );
}
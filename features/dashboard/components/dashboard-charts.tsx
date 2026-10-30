"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartData, CreditReminder } from "@/lib/types/dashboard";

export function DashboardCharts({ 
  performance, 
  reminders 
}: { 
  performance: ChartData[], 
  reminders: CreditReminder[] 
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-5 mb-5 items-stretch">
      {/* Chart Card */}
      <Card className="flex flex-col p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-ink">Branch Performance</h3>
            <div className="mt-1 text-[11px] text-muted-foreground">Monthly Metrics: Retention, Churn, and New Joins</div>
          </div>
          <select className="rounded-full border border-border bg-white px-3 py-1.5 text-[10px] text-muted-foreground outline-none">
            <option value="6">Last 6 months</option>
            <option value="3">Last 3 months</option>
          </select>
        </div>
        
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground mb-4">
          <span className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-sm bg-primary" /><strong>Retention</strong></span>
          <span className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-sm bg-danger-soft" /><strong>Churned</strong></span>
          <span className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-sm bg-success-soft" /><strong>New Joins</strong></span>
        </div>

        <div className="relative mt-auto flex h-[220px] w-full items-end justify-between gap-3 border-b border-border pb-6 pt-2">
          {performance.map((data) => (
            <div key={data.month} className="relative flex h-full flex-1 flex-col items-center justify-end">
              <div className="flex h-full w-full items-end justify-center gap-1">
                <div className="w-[28%] rounded-t-sm bg-primary transition-all hover:brightness-90" style={{ height: `${data.retention}%` }} />
                <div className="w-[28%] rounded-t-sm bg-danger-soft transition-all hover:brightness-90" style={{ height: `${data.churned}%` }} />
                <div className="w-[28%] rounded-t-sm bg-success-soft transition-all hover:brightness-90" style={{ height: `${data.newJoins}%` }} />
              </div>
              <span className="absolute -bottom-5 text-[10px] font-bold text-muted-foreground">{data.month}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Reminders Card */}
      <Card className="flex flex-col p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-ink">Credit Reminders</h3>
            <div className="mt-1 text-[11px] text-muted-foreground">Active enrollments with low credits</div>
          </div>
          <Button variant="ghost" className="h-auto p-0 text-[11px] text-primary">View all →</Button>
        </div>
        
        <div className="flex flex-col gap-2.5">
          {reminders.map((rem) => (
            <div key={rem.id} className="flex items-center gap-3 rounded-2xl bg-warm p-3">
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-black ${
                rem.level === 1 ? 'bg-danger-soft text-red-700' : rem.level === 2 ? 'bg-warning-soft text-amber-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {rem.level}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-extrabold text-ink">{rem.name}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{rem.course} · {rem.branch}</div>
              </div>
              <div className={`whitespace-nowrap text-[10px] font-extrabold ${rem.creditsLeft <= 1 ? 'text-red-600' : 'text-ink'}`}>
                {rem.creditsLeft} credit{rem.creditsLeft !== 1 ? 's' : ''} left
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
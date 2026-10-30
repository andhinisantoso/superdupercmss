type SalesStatsProps = {
  stats: { trials: number; enrolls: number; rollovers: number; invoices: number };
  invoiceStats: {
    paidRevenue: number;
    paidCount: number;
    unpaidRevenue: number;
    unpaidCount: number;
  };
  activeTab: "trial" | "enroll" | "rollover" | "invoice";
};

export function SalesStats({ stats, invoiceStats, activeTab }: SalesStatsProps) {
  if (activeTab === "invoice") {
    return (
      <div className="mb-5 grid gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-[18px] border border-emerald-200 bg-emerald-50 p-5">
          <div className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-emerald-500 text-xl text-white">💰</div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-700">Total Revenue (Last 30 Days - Paid)</div>
            <div className="mt-0.5 text-[22px] font-black text-emerald-900">Rp {invoiceStats.paidRevenue.toLocaleString("id-ID")}</div>
            <div className="mt-0.5 text-[11px] font-bold text-emerald-700">{invoiceStats.paidCount} Paid Invoices</div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-[18px] border border-rose-200 bg-rose-50 p-5">
          <div className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-rose-600 text-xl text-white">⏳</div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wide text-rose-700">Unpaid Revenue (Last 30 Days)</div>
            <div className="mt-0.5 text-[22px] font-black text-rose-900">Rp {invoiceStats.unpaidRevenue.toLocaleString("id-ID")}</div>
            <div className="mt-0.5 text-[11px] font-bold text-rose-700">{invoiceStats.unpaidCount} Unpaid Invoices</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-card p-5 rounded-[24px] shadow-card mb-5 border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center text-lg">🎯</div>
        <div>
          <div className="text-lg font-extrabold text-ink">{stats.trials}</div>
          <div className="text-[11px] font-bold text-muted-foreground">Trial Sessions</div>
        </div>
      </div>
      <div className="w-px h-8 bg-border hidden sm:block"></div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-success-soft text-success-ink grid place-items-center text-lg">📝</div>
        <div>
          <div className="text-lg font-extrabold text-ink">{stats.enrolls}</div>
          <div className="text-[11px] font-bold text-muted-foreground">New Enrolments</div>
        </div>
      </div>
      <div className="w-px h-8 bg-border hidden sm:block"></div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-soft text-rose-600 grid place-items-center text-lg">⚠️</div>
        <div>
          <div className="text-lg font-extrabold text-rose-600">{stats.rollovers}</div>
          <div className="text-[11px] font-bold text-muted-foreground">Students Need Rollover</div>
        </div>
      </div>
      <div className="w-px h-8 bg-border hidden md:block"></div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-warning-soft text-amber-700 grid place-items-center text-lg">🧾</div>
        <div>
          <div className="text-lg font-extrabold text-ink">{stats.invoices}</div>
          <div className="text-[11px] font-bold text-muted-foreground">Invoices</div>
        </div>
      </div>
    </div>
  );
}
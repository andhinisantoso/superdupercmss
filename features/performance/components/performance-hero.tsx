import {
  formatCompactMillions,
  formatCompactRupiah,
  formatPercent,
} from "@/lib/format";
import type { PerformanceOverview } from "@/lib/types/performance";

export function PerformanceHero({ overview }: { overview: PerformanceOverview }) {
  const revenue = overview.kpis.find((kpi) => kpi.id === "revenue");
  const enrollment = overview.kpis.find((kpi) => kpi.id === "enrollment");

  if (!revenue || !enrollment) {
    return null;
  }

  return (
    <section className="mb-5 grid gap-6 rounded-card bg-[linear-gradient(135deg,#133242_0%,#0C8C8E_100%)] p-6 text-white shadow-card sm:grid-cols-2 xl:grid-cols-3 print:hidden">
      <div>
        <p className="m-0 text-[11px] font-extrabold tracking-[0.12em] text-cyan-200 uppercase">
          Central Manager
        </p>
        <p className="mt-1 mb-0 text-2xl font-black tracking-tight">
          {overview.managerName}
        </p>
        <p className="mt-1 mb-0 text-xs text-sky-100">
          {overview.managerRole} · {overview.branchName} Branch
        </p>
      </div>

      <div>
        <p className="m-0 text-[11px] font-extrabold tracking-[0.12em] text-cyan-200 uppercase">
          Branch Target Revenue
        </p>
        <p className="mt-1 mb-0 text-[28px] leading-none font-black tracking-tight text-sky-300">
          {formatCompactRupiah(revenue.actual)}{" "}
          <span className="text-[13px] font-bold text-slate-400">
            / {formatCompactMillions(revenue.target)}
          </span>
        </p>
        <p className="mt-1.5 mb-0 text-xs font-bold text-emerald-300">
          {formatPercent(revenue.rate)} Target Achieved
        </p>
      </div>

      <div>
        <p className="m-0 text-[11px] font-extrabold tracking-[0.12em] text-cyan-200 uppercase">
          New Student Enrollment Goal
        </p>
        <p className="mt-1 mb-0 text-[28px] leading-none font-black tracking-tight text-yellow-300">
          {enrollment.actual} / {enrollment.target}
        </p>
        <p className="mt-1.5 mb-0 text-xs font-bold text-emerald-300">
          {formatPercent(enrollment.rate)} Goal{" "}
          {enrollment.status === "exceeded" ? "Exceeded" : "Progress"}
        </p>
      </div>
    </section>
  );
}

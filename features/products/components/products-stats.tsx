import { Card } from "@/components/ui/card";

export function ProductsStats({ prodCount, vouchCount }: { prodCount: number; vouchCount: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-card p-5 rounded-[24px] shadow-card mb-5 border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center text-lg">📦</div>
        <div>
          <div className="text-lg font-extrabold text-ink">{prodCount}</div>
          <div className="text-[11px] font-bold text-muted-foreground">Active Packages & Fees</div>
        </div>
      </div>
      <div className="w-px h-8 bg-border hidden sm:block"></div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-success-soft text-success-ink grid place-items-center text-lg">🏷️</div>
        <div>
          <div className="text-lg font-extrabold text-ink">{vouchCount}</div>
          <div className="text-[11px] font-bold text-muted-foreground">Active Vouchers & Discounts</div>
        </div>
      </div>
      <div className="w-px h-8 bg-border hidden md:block"></div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-warning-soft text-amber-700 grid place-items-center text-lg">⚡</div>
        <div>
          <div className="text-lg font-extrabold text-ink">IDR / Credits</div>
          <div className="text-[11px] font-bold text-muted-foreground">Dynamic Billing Ready</div>
        </div>
      </div>
    </div>
  );
}
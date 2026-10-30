"use client";

import { useRouter } from "next/navigation";
import { useTransition, type ChangeEvent } from "react";
import { MapPin, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import type { PerformancePeriod } from "@/lib/types/performance";
import { AddAchievementDialog } from "@/features/performance/components/add-achievement-dialog";

const PERIOD_OPTIONS: { value: PerformancePeriod; label: string }[] = [
  { value: "mtd", label: "October 2026 (Month to Date)" },
  { value: "q3", label: "Q3 2026 Summary" },
  { value: "ytd", label: "Full Year 2026 To Date" },
];

export function PerformanceToolbar({
  period,
  branchName,
}: {
  period: PerformancePeriod;
  branchName: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handlePeriodChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value as PerformancePeriod;

    startTransition(() => {
      router.push(
        next === "mtd" ? "/performance" : `/performance?period=${next}`,
        { scroll: false },
      );
    });
  }

  return (
    <section className="mb-5 flex flex-col gap-4 rounded-panel bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between print:hidden">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="flex items-center gap-1.5 text-[13px] font-extrabold text-ink">
          <MapPin className="size-4 text-primary" />
          Location:
        </span>
        <NativeSelect
          aria-label="Branch"
          value="current"
          disabled
          className="min-w-[210px]"
        >
          <option value="current">{branchName} Branch (Current)</option>
        </NativeSelect>

        <NativeSelect
          aria-label="Performance period"
          value={period}
          onChange={handlePeriodChange}
          disabled={pending}
          className="min-w-[230px]"
        >
          {PERIOD_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </NativeSelect>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <AddAchievementDialog period={period} />
        <Button type="button" onClick={() => window.print()}>
          <Printer className="size-4" />
          Export Manager Appraisal PDF
        </Button>
      </div>
    </section>
  );
}

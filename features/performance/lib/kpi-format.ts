import {
  formatNumber,
  formatPercent,
  formatRupiah,
} from "@/lib/format";
import type { KpiSeed } from "@/lib/types/performance";

export function formatKpiTarget(kpi: KpiSeed) {
  switch (kpi.unit) {
    case "currency":
      return formatRupiah(kpi.target);
    case "percent":
      return kpi.id === "capacity"
        ? `${formatPercent(kpi.target)} Seat Fill Rate`
        : `${formatPercent(kpi.target)} Conversion`;
    case "count":
      return `${formatNumber(kpi.target)} Students`;
  }
}

export function formatKpiActual(kpi: KpiSeed) {
  switch (kpi.unit) {
    case "currency":
      return formatRupiah(kpi.actual);
    case "percent":
      return kpi.id === "capacity"
        ? `${formatPercent(kpi.actual)} Fill Rate`
        : `${formatPercent(kpi.actual)} Conversion`;
    case "count":
      return `${formatNumber(kpi.actual)} Students`;
  }
}

export function targetInputValue(kpi: KpiSeed) {
  return kpi.unit === "currency" ? kpi.target / 1_000_000 : kpi.target;
}

export function targetInputLabel(kpi: KpiSeed) {
  switch (kpi.unit) {
    case "currency":
      return "Target (million Rp)";
    case "percent":
      return "Target (%)";
    case "count":
      return "Target (students)";
  }
}

export function targetInputStep(kpi: KpiSeed) {
  switch (kpi.unit) {
    case "currency":
      return 0.5;
    case "percent":
      return 0.1;
    case "count":
      return 1;
  }
}

export function targetInputHint(kpi: KpiSeed) {
  if (kpi.unit === "currency") {
    return "Enter millions, e.g. 90 means Rp 90,000,000.";
  }
  if (kpi.unit === "percent") {
    return "Enter a percentage between 0 and 100.";
  }
  return "Enter a whole number of students.";
}

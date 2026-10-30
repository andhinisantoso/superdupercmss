const decimal = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const compact = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
});

export function formatRupiah(value: number) {
  return `Rp ${decimal.format(value)}`;
}

export function formatCompactRupiah(value: number) {
  return `Rp ${compact.format(value / 1_000_000)}M`;
}

export function formatCompactMillions(value: number) {
  return `${compact.format(value / 1_000_000)}M`;
}

export function formatNumber(value: number) {
  return decimal.format(value);
}

export function formatPercent(value: number, digits = 1) {
  return `${value.toFixed(digits)}%`;
}

export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(isoDate));
}

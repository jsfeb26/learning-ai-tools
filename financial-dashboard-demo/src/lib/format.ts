export function formatCurrency(value: number, options?: { digits?: number }) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: options?.digits ?? 0,
    minimumFractionDigits: options?.digits ?? 0,
  });
  return formatter.format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatPercent(value: number, options?: { digits?: number }) {
  const digits = options?.digits ?? 0;
  return `${value.toFixed(digits)}%`;
}

export function getDeltaColor(delta: number): string {
  if (delta > 0) return "text-emerald-600";
  if (delta < 0) return "text-rose-600";
  return "text-zinc-500";
}

export function getTrendIcon(delta: number): "up" | "down" | "flat" {
  if (delta > 0) return "up";
  if (delta < 0) return "down";
  return "flat";
}

export function toMM(amount: number): number {
  // Convert number to millions with 1 decimal precision
  return Math.round((amount / 1_000_000) * 10) / 10;
}

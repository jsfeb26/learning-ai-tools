"use client";

import { clsx } from "clsx";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { getDeltaColor, getTrendIcon } from "@/lib/format";

type Props = {
  label: string;
  value: React.ReactNode;
  delta?: number; // percentage or raw number depending on context
  hint?: string;
  accentFrom?: string; // tailwind color e.g. 'from-indigo-500'
  accentTo?: string; // 'to-fuchsia-500'
};

export function KpiCard({
  label,
  value,
  delta,
  hint,
  accentFrom,
  accentTo,
}: Props) {
  const icon = getTrendIcon(delta ?? 0);
  const deltaColor = getDeltaColor(delta ?? 0);
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-white/20 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur",
        "shadow-sm"
      )}
    >
      <div
        className={clsx(
          "absolute inset-x-0 -top-1 h-1.5 bg-gradient-to-r",
          accentFrom ?? "from-indigo-500",
          accentTo ?? "to-fuchsia-500"
        )}
      />
      <div className="p-5">
        <div className="text-xs font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          {label}
        </div>
        <div className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
          {value}
        </div>
        {(delta !== undefined || hint) && (
          <div className="mt-2 flex items-center gap-2 text-sm">
            {delta !== undefined && (
              <span
                className={clsx("inline-flex items-center gap-1", deltaColor)}
              >
                {icon === "up" && <ArrowUpRight size={16} />}
                {icon === "down" && <ArrowDownRight size={16} />}
                {icon === "flat" && <ArrowRight size={16} />}
                <span>
                  {Math.abs(delta)}
                  {typeof delta === "number"
                    ? Number.isInteger(delta)
                      ? "%"
                      : ""
                    : ""}
                </span>
              </span>
            )}
            {hint && (
              <span className="text-zinc-500 dark:text-zinc-400">{hint}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

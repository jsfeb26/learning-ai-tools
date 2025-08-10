"use client";

import { clsx } from "clsx";
import type { TimeRange } from "@/lib/sampleData";

type Props = {
  value: TimeRange;
  onChange: (value: TimeRange) => void;
  className?: string;
};

const OPTIONS: Array<{ label: string; value: TimeRange }> = [
  { label: "7d", value: "7d" },
  { label: "30d", value: "30d" },
  { label: "90d", value: "90d" },
  { label: "QTD", value: "qtd" },
  { label: "YTD", value: "ytd" },
];

export function TimeRangeToggle({ value, onChange, className }: Props) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1 rounded-full bg-white/70 dark:bg-zinc-900/70 p-1 shadow ring-1 ring-black/5",
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={clsx(
              "px-3 py-1.5 text-sm rounded-full transition-colors",
              active
                ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white"
                : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

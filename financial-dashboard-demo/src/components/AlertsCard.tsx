"use client";

import { AlertTriangle, Info, OctagonAlert } from "lucide-react";
import type { DashboardData } from "@/lib/sampleData";

type Props = {
  alerts: DashboardData["alerts"];
};

export function AlertsCard({ alerts }: Props) {
  const colorFor = (severity: "info" | "warning" | "critical") => {
    switch (severity) {
      case "info":
        return "from-sky-500 to-emerald-500";
      case "warning":
        return "from-amber-500 to-orange-500";
      case "critical":
        return "from-rose-500 to-fuchsia-500";
    }
  };
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/20 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur shadow-sm">
      <div className="absolute inset-x-0 -top-1 h-1.5 bg-gradient-to-r from-rose-500 to-amber-500" />
      <div className="p-5">
        <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Notables
        </h3>
        <ul className="space-y-3">
          {alerts.map((a) => (
            <li
              key={a.id}
              className="rounded-xl border border-white/20 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 p-3"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 h-6 w-6 shrink-0 rounded-full bg-gradient-to-br ${colorFor(
                    a.severity
                  )} flex items-center justify-center text-white`}
                >
                  {a.severity === "warning" && <AlertTriangle size={16} />}
                  {a.severity === "info" && <Info size={16} />}
                  {a.severity === "critical" && <OctagonAlert size={16} />}
                </div>
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">
                    {a.title}
                  </div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    {a.body}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

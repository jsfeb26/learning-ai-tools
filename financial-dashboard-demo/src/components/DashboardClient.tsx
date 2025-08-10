"use client";

import { useMemo, useState } from "react";
import { generateDashboardData, type TimeRange } from "@/lib/sampleData";
import { KpiCard } from "@/components/KpiCard";
import { TimeRangeToggle } from "@/components/TimeRangeToggle";
import { RevenueTrend } from "@/components/Charts/RevenueTrend";
import { ExpensesByDept } from "@/components/Charts/ExpensesByDept";
import { PipelineFunnel } from "@/components/Charts/PipelineFunnel";
import { RunwayGauge } from "@/components/Charts/RunwayGauge";
import { AlertsCard } from "@/components/AlertsCard";
// Icons available if we want to enhance KPI cards later
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";

export default function DashboardClient() {
  const [range, setRange] = useState<TimeRange>("30d");

  const data = useMemo(() => generateDashboardData(range), [range]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
            Spinflux Labs • Series D
          </div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Finance Command Center
          </h1>
        </div>
        <TimeRangeToggle value={range} onChange={setRange} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          label="ARR"
          value={<span>{formatCurrency(data.kpis.arr)}</span>}
          delta={data.deltas.mrr}
          hint="vs last month"
          accentFrom="from-indigo-500"
          accentTo="to-fuchsia-500"
        />
        <KpiCard
          label="MRR"
          value={<span>{formatCurrency(data.kpis.mrr)}</span>}
          delta={data.deltas.mrr}
          hint="vs last month"
          accentFrom="from-sky-500"
          accentTo="to-emerald-500"
        />
        <KpiCard
          label="NRR"
          value={<span>{formatPercent(data.kpis.nrrPercent)}</span>}
          delta={data.deltas.nrrPercent}
          hint="vs last month"
          accentFrom="from-amber-500"
          accentTo="to-rose-500"
        />
        <KpiCard
          label="Gross Margin"
          value={<span>{formatPercent(data.kpis.grossMarginPercent)}</span>}
          delta={data.deltas.grossMarginPercent}
          hint="vs last month"
          accentFrom="from-emerald-500"
          accentTo="to-cyan-500"
        />
        <KpiCard
          label="Runway"
          value={<span>{data.kpis.runwayMonths} mo</span>}
          delta={data.deltas.runwayMonths}
          hint="vs last month"
          accentFrom="from-violet-500"
          accentTo="to-indigo-500"
        />
        <KpiCard
          label="LTV : CAC"
          value={<span>{data.kpis.ltvToCac.toFixed(1)}×</span>}
          delta={data.deltas.ltvToCac}
          hint="vs last month"
          accentFrom="from-fuchsia-500"
          accentTo="to-rose-500"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueTrend data={data.days} />
        </div>
        <div className="lg:col-span-1">
          <RunwayGauge months={data.kpis.runwayMonths} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExpensesByDept data={data.expensesByDept} />
        </div>
        <div className="lg:col-span-1">
          <PipelineFunnel data={data.pipeline} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="relative overflow-hidden rounded-2xl border border-white/20 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur shadow-sm">
            <div className="absolute inset-x-0 -top-1 h-1.5 bg-gradient-to-r from-emerald-500 to-sky-500" />
            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Customer Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-white/20 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 p-4">
                  <div className="mb-1 text-xs uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    Active Customers
                  </div>
                  <div className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {formatNumber(data.kpis.activeCustomers)}
                  </div>
                </div>
                <div className="rounded-xl border border-white/20 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 p-4">
                  <div className="mb-1 text-xs uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    New (avg/day)
                  </div>
                  <div className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {Math.round(
                      data.days.reduce((a, d) => a + d.newCustomers, 0) /
                        data.days.length
                    )}
                  </div>
                </div>
                <div className="rounded-xl border border-white/20 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 p-4">
                  <div className="mb-1 text-xs uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    Churn
                  </div>
                  <div className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {formatPercent(data.kpis.churnRatePercent, { digits: 1 })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <AlertsCard alerts={data.alerts} />
        </div>
      </div>
    </div>
  );
}

"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import type { DashboardData } from "@/lib/sampleData";
import { formatCurrency } from "@/lib/format";

type Props = {
  data: DashboardData["pipeline"];
};

export function PipelineFunnel({ data }: Props) {
  const sorted = [...data].reverse(); // show funnel narrowing down
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/20 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur shadow-sm">
      <div className="absolute inset-x-0 -top-1 h-1.5 bg-gradient-to-r from-sky-500 to-pink-500" />
      <div className="p-5">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Sales Pipeline
          </h3>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sorted}
              layout="vertical"
              margin={{ left: 8, right: 8, top: 10, bottom: 0 }}
            >
              <XAxis
                type="number"
                tickFormatter={(v) => formatCurrency(v)}
                hide
              />
              <YAxis
                type="category"
                dataKey="stage"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#888", fontSize: 12 }}
                width={110}
              />
              <Tooltip
                formatter={(value: number | string, name: string) =>
                  [formatCurrency(Number(value)), name] as [string, string]
                }
                labelClassName="text-zinc-700"
                contentStyle={{
                  background: "rgba(255,255,255,0.95)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="value" radius={8}>
                {sorted.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

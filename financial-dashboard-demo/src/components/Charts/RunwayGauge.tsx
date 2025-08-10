"use client";

import {
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

type Props = {
  months: number; // 0-36
};

export function RunwayGauge({ months }: Props) {
  const max = 36;
  const percent = Math.min(100, Math.max(0, (months / max) * 100));
  const data = [{ name: "runway", value: percent, fill: "url(#rg)" }];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/20 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur shadow-sm">
      <div className="absolute inset-x-0 -top-1 h-1.5 bg-gradient-to-r from-cyan-500 to-violet-500" />
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Cash Runway
        </h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="70%"
              outerRadius="100%"
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" cornerRadius={12} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-center">
          <div className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
            {months} mo
          </div>
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            out of 36 mo target
          </div>
        </div>
      </div>
    </div>
  );
}

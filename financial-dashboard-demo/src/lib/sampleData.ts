import { addDays, format } from "date-fns";

export type TimeRange = "7d" | "30d" | "90d" | "qtd" | "ytd";

export type DayDatum = {
  date: string; // e.g. 'Apr 2'
  revenue: number; // USD per day
  expenses: number; // USD per day
  newCustomers: number;
  churnedCustomers: number;
  cash: number; // USD balance
};

export type DashboardData = {
  days: DayDatum[];
  expensesByDept: Array<{ dept: string; amount: number; color: string }>;
  pipeline: Array<{ stage: string; value: number; color: string }>;
  kpis: {
    mrr: number;
    arr: number;
    nrrPercent: number;
    grossMarginPercent: number;
    ltvToCac: number;
    runwayMonths: number;
    activeCustomers: number;
    churnRatePercent: number;
  };
  deltas: {
    mrr: number;
    nrrPercent: number;
    grossMarginPercent: number;
    runwayMonths: number;
    ltvToCac: number;
    activeCustomers: number;
    churnRatePercent: number;
  };
  alerts: Array<{
    id: string;
    title: string;
    body: string;
    severity: "info" | "warning" | "critical";
  }>;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rangeToDays(range: TimeRange): number {
  switch (range) {
    case "7d":
      return 7;
    case "30d":
      return 30;
    case "90d":
      return 90;
    case "qtd":
      return 92; // approx
    case "ytd":
      // since Jan 1
      const start = new Date(new Date().getFullYear(), 0, 1);
      const today = new Date();
      return Math.max(1, Math.ceil((+today - +start) / (1000 * 60 * 60 * 24)));
  }
}

export function generateDashboardData(range: TimeRange): DashboardData {
  const seedBase = {
    "7d": 7,
    "30d": 30,
    "90d": 90,
    qtd: 110,
    ytd: 365,
  }[range];
  const rand = mulberry32(1337 + seedBase);

  const numDays = rangeToDays(range);
  const today = new Date();
  const startDate = addDays(today, -numDays + 1);

  // Business baseline for "Spinflux Labs" (fake Series D AI fidget spinners for agents)
  const baselineMonthlyRevenue = 1_800_000; // MRR baseline
  const baselineGrossMargin = 76 + Math.round(rand() * 4 - 2); // ~76%
  const baselineNrr = 118 + Math.round(rand() * 4 - 2); // ~118%
  const baselineActiveCustomers = 1250 + Math.round(rand() * 180);
  const baselineChurnRate = 1.9 + rand() * 0.8; // monthly %
  const baselineLtvToCac = 5.2 + rand() * 0.4;

  // Daily series with mild up-trend and noise
  const days: DayDatum[] = [];
  let cash = 42_000_000; // USD cash reserve
  for (let i = 0; i < numDays; i++) {
    const date = addDays(startDate, i);
    const trend = i / numDays;
    const revDailyMean = (baselineMonthlyRevenue / 30) * (1 + trend * 0.08);
    const expensesDailyMean = revDailyMean * (1 - baselineGrossMargin / 100);
    const revenue = Math.max(0, revDailyMean * (0.92 + rand() * 0.18));
    const expenses = Math.max(0, expensesDailyMean * (0.9 + rand() * 0.2));
    const newCustomers = Math.max(0, Math.round(18 + rand() * 22));
    const churnedCustomers = Math.max(0, Math.round(3 + rand() * 8));
    cash += revenue - expenses; // simplistic cash flow accumulation

    days.push({
      date: format(date, "MMM d"),
      revenue,
      expenses,
      newCustomers,
      churnedCustomers,
      cash,
    });
  }

  const last30 = days.slice(-30);
  const revenueLast30 = last30.reduce((a, d) => a + d.revenue, 0);
  const expensesLast30 = last30.reduce((a, d) => a + d.expenses, 0);
  const monthlyBurn = Math.max(0, expensesLast30 - revenueLast30);
  const runwayMonths =
    monthlyBurn > 1
      ? Math.min(36, Math.floor(days.at(-1)!.cash / monthlyBurn))
      : 36;

  const mrr = baselineMonthlyRevenue * (1 + (days.length / 30) * 0.03);
  const arr = mrr * 12;

  const expensesByDept = [
    { dept: "Engineering", base: 0.34, color: "#818CF8" }, // indigo-400
    { dept: "Sales", base: 0.22, color: "#F97316" }, // orange-500
    { dept: "Marketing", base: 0.16, color: "#22C55E" }, // emerald-500
    { dept: "G&A", base: 0.12, color: "#A78BFA" }, // violet-400
    { dept: "R&D", base: 0.16, color: "#06B6D4" }, // cyan-500
  ].map((d) => ({
    dept: d.dept,
    amount: Math.round((expensesLast30 || 1) * (d.base * (0.9 + rand() * 0.2))),
    color: d.color,
  }));

  const pipeline = [
    { stage: "Top of Funnel", color: "#60A5FA", base: 1.0 },
    { stage: "MQL", color: "#34D399", base: 0.55 },
    { stage: "SQL", color: "#FBBF24", base: 0.3 },
    { stage: "Commit", color: "#F472B6", base: 0.18 },
    { stage: "Closed Won", color: "#22D3EE", base: 0.1 },
  ].map((s) => ({
    stage: s.stage,
    value: Math.round(10_000_000 * s.base * (0.9 + rand() * 0.25)),
    color: s.color,
  }));

  const kpis = {
    mrr: Math.round(mrr),
    arr: Math.round(arr),
    nrrPercent: Math.round(baselineNrr + (rand() - 0.5) * 3),
    grossMarginPercent: Math.round(baselineGrossMargin + (rand() - 0.5) * 3),
    ltvToCac: Math.round((baselineLtvToCac + (rand() - 0.5) * 0.2) * 10) / 10,
    runwayMonths,
    activeCustomers: baselineActiveCustomers + Math.round(rand() * 80),
    churnRatePercent:
      Math.round((baselineChurnRate + (rand() - 0.5) * 0.4) * 10) / 10,
  } as const;

  const deltas = {
    mrr: Math.round((rand() - 0.4) * 6), // %
    nrrPercent: Math.round((rand() - 0.5) * 4),
    grossMarginPercent: Math.round((rand() - 0.5) * 2),
    runwayMonths: Math.round((rand() - 0.5) * 2),
    ltvToCac: Math.round((rand() - 0.4) * 10) / 10,
    activeCustomers: Math.round((rand() - 0.4) * 5),
    churnRatePercent: Math.round((rand() - 0.5) * 1),
  } as const;

  const alerts: DashboardData["alerts"] = [
    {
      id: "a1",
      title: "Enterprise renewal at risk: PrismForge Holdings",
      body: "ACV $1.2M expiring in 45 days. Usage down 12% MoM across 3 business units.",
      severity: "warning",
    },
    {
      id: "a2",
      title:
        "Record pipeline: $" +
        (pipeline.reduce((a, p) => a + p.value, 0) / 1_000_000).toFixed(1) +
        "M",
      body: "Top-of-funnel boosted by launch of SpinnerOS 2.0 for agentic workflows.",
      severity: "info",
    },
    {
      id: "a3",
      title: "Gross margin compression",
      body: "COGS up due to temporary GPU marketplace surge; mitigation in progress via reserved capacity.",
      severity: "critical",
    },
  ];

  return {
    days,
    expensesByDept,
    pipeline,
    kpis,
    deltas,
    alerts,
  };
}

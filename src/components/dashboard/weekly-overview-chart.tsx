"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DailyOverviewPoint } from "@/types/habit";

const emptySubscribe = () => () => {};

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: DailyOverviewPoint }>;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-foreground">
        {point.day}, {point.date} {point.isToday ? "(Today)" : ""}
      </p>
      <p className="mt-0.5 text-muted-foreground">
        <span className="font-mono font-semibold text-accent">
          {point.completionRate}%
        </span>{" "}
        ({point.completed}/{point.scheduled} habits)
      </p>
    </div>
  );
}

export function WeeklyOverviewChart({
  data,
}: {
  data: DailyOverviewPoint[];
}) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="h-56 w-full animate-pulse rounded-xl bg-surface-muted/60" />
    );
  }

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--border)"
          />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <Tooltip
            cursor={{ fill: "var(--surface-muted)", opacity: 0.5 }}
            content={<CustomTooltip />}
          />
          <Bar dataKey="completionRate" radius={[6, 6, 0, 0]} maxBarSize={38}>
            {data.map((entry, idx) => (
              <Cell
                key={idx}
                fill="var(--accent)"
                fillOpacity={entry.isToday ? 1 : 0.65}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

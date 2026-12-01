"use client";

import { useState } from "react";
import { Check, Flame, TrendingUp } from "lucide-react";

const PREVIEW_HABITS = [
  { id: "1", name: "Morning 5K Run", meta: "5d / week • Fitness", done: true },
  { id: "2", name: "Deep Work Block", meta: "Daily • Productivity", done: true },
  { id: "3", name: "Revise Lecture Notes", meta: "Mon–Fri • Study", done: false },
  { id: "4", name: "Hydrate 3L Water", meta: "Daily • Health", done: true },
];

const WEEKLY_BARS = [
  { day: "T", pct: 83 },
  { day: "W", pct: 67 },
  { day: "T", pct: 100 },
  { day: "F", pct: 83 },
  { day: "S", pct: 80 },
  { day: "S", pct: 100 },
];

export function HeroPreview() {
  const [habits, setHabits] = useState(PREVIEW_HABITS);

  const completedCount = habits.filter((h) => h.done).length;
  const todayPct = Math.round((completedCount / habits.length) * 100);

  const toggle = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
    );
  };

  return (
    <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border bg-surface p-3 shadow-lg shadow-black/[0.03] dark:shadow-black/30 sm:p-4">
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3 px-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="ml-2 text-xs font-medium text-muted-foreground">
            momentum.app/dashboard
          </span>
        </div>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent-soft-foreground">
          Interactive Preview
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <div className="rounded-xl border border-border bg-background p-4 md:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Today&apos;s Habits</p>
              <p className="text-sm font-semibold text-foreground">
                {completedCount} of {habits.length} completed
              </p>
            </div>
            <span className="font-mono text-sm font-semibold text-accent">
              {todayPct}%
            </span>
          </div>

          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${todayPct}%` }}
            />
          </div>

          <div className="space-y-2">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggle(habit.id)}
                className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2.5 text-left transition-colors hover:bg-surface-muted/60"
              >
                <div className="min-w-0 pr-3">
                  <p
                    className={`truncate text-sm font-medium ${
                      habit.done
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    }`}
                  >
                    {habit.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{habit.meta}</p>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    habit.done
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-background text-transparent"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-background p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-accent" />
                <span>7d Consistency</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-semibold text-foreground">
                86%
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                +4% vs last week
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Flame className="h-3.5 w-3.5 text-amber-500" />
                <span>Current Streak</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-semibold text-foreground">
                12d
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Best: 28 days
              </p>
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-border bg-background p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Weekly Overview
              </span>
              <span className="text-[11px] text-muted-foreground">Scheduled days only</span>
            </div>
            <div className="flex h-28 items-end justify-between gap-2 pt-2">
              {WEEKLY_BARS.map((bar, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-20 w-full items-end rounded-md bg-surface-muted p-0.5">
                    <div
                      className="w-full rounded-sm bg-accent/85 transition-all"
                      style={{ height: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-muted-foreground">{bar.day}</span>
                </div>
              ))}
              <div className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-20 w-full items-end rounded-md bg-surface-muted p-0.5">
                  <div
                    className="w-full rounded-sm bg-accent transition-all duration-300"
                    style={{ height: `${todayPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-foreground">M</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

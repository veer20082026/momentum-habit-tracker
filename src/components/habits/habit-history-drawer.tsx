"use client";

import { useEffect, useMemo } from "react";
import { Check, X } from "lucide-react";
import { useHabits } from "@/context/habit-context";
import {
  formatMonthDay,
  formatShortWeekday,
  getLastNDateKeys,
  parseLocalDateKey,
  toLocalDateKey,
} from "@/lib/date-utils";
import {
  calculateHabit7DayConsistency,
  calculateHabitStreak,
  formatHabitFrequency,
  hasCompletionOnDate,
  isHabitScheduledOnDate,
} from "@/lib/habit-schedule";
import type { Habit } from "@/types/habit";
import { HabitIcon } from "@/components/habit-icon";

interface HabitHistoryDrawerProps {
  habit: Habit | null;
  onClose: () => void;
}

export function HabitHistoryDrawer({ habit, onClose }: HabitHistoryDrawerProps) {
  const { completions, toggleCompletion } = useHabits();

  useEffect(() => {
    if (!habit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [habit, onClose]);

  const todayKey = useMemo(() => toLocalDateKey(), []);
  const last28Keys = useMemo(
    () => getLastNDateKeys(28, parseLocalDateKey(todayKey)),
    [todayKey]
  );

  if (!habit) return null;

  const streak = calculateHabitStreak(habit, completions, todayKey);
  const consistency7d = calculateHabit7DayConsistency(
    habit,
    completions,
    todayKey
  );
  const totalCompletions = completions.filter(
    (c) => c.habitId === habit.id
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-soft-foreground">
              <HabitIcon name={habit.icon} className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="history-drawer-title"
                className="truncate text-base font-semibold text-foreground"
              >
                {habit.name}
              </h2>
              <p className="text-xs text-muted-foreground">
                {habit.category} • {formatHabitFrequency(habit)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close history"
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-[11px] text-muted-foreground">Streak</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                {streak}d
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-[11px] text-muted-foreground">7d Rate</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                {consistency7d}%
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-[11px] text-muted-foreground">Total</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                {totalCompletions}
              </p>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Last 28 days
              </h3>
              <span className="text-xs text-muted-foreground">
                Click any day to toggle
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {last28Keys.map((dateKey) => {
                const done = hasCompletionOnDate(habit.id, dateKey, completions);
                const scheduled = isHabitScheduledOnDate(habit, dateKey, {
                  ignoreActive: true,
                });
                const isToday = dateKey === todayKey;

                return (
                  <button
                    key={dateKey}
                    type="button"
                    onClick={() => toggleCompletion(habit.id, dateKey)}
                    title={`${formatShortWeekday(dateKey)}, ${formatMonthDay(
                      dateKey
                    )}${done ? " — Completed" : scheduled ? " — Scheduled" : " — Rest day"}`}
                    className={`flex flex-col items-center justify-center rounded-lg border py-2 text-center transition-colors ${
                      done
                        ? "border-accent bg-accent text-accent-foreground"
                        : scheduled
                        ? "border-border bg-background text-foreground hover:border-foreground/30"
                        : "border-dashed border-border/70 bg-surface-muted/40 text-muted-foreground hover:border-border"
                    } ${isToday ? "ring-2 ring-accent/40 ring-offset-1 ring-offset-surface" : ""}`}
                  >
                    <span className="text-[10px] opacity-80">
                      {formatShortWeekday(dateKey).slice(0, 2)}
                    </span>
                    <span className="mt-0.5 font-mono text-xs font-medium">
                      {done ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        dateKey.slice(8)
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-4 text-xs leading-relaxed text-muted-foreground">
            Created on <span className="font-mono text-foreground">{habit.createdAt}</span>.
            Solid borders indicate scheduled days; dashed tiles indicate unscheduled rest days.
          </div>
        </div>
      </div>
    </div>
  );
}

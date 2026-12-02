"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Award,
  CalendarCheck,
  Check,
  Flame,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  MOCK_DASHBOARD_STATS,
  MOTIVATIONAL_MESSAGES,
} from "@/data/mock-dashboard";
import type { Habit, HabitInput } from "@/types/habit";
import { useHabits } from "@/context/habit-context";
import { formatLongDate, toLocalDateKey } from "@/lib/date-utils";
import {
  buildWeeklyOverviewData,
  formatHabitFrequency,
  getHabitCompletionsInWeek,
  hasCompletionOnDate,
  isHabitScheduledOnDate,
} from "@/lib/habit-schedule";
import { HabitIcon } from "@/components/habit-icon";
import { WeeklyOverviewChart } from "@/components/dashboard/weekly-overview-chart";
import { HabitFormModal } from "@/components/dashboard/habit-form-modal";

const emptySubscribe = () => () => {};

export function DashboardClient() {
  const {
    habits,
    completions,
    hydrated,
    createHabit,
    updateHabit,
    deleteHabit,
    toggleCompletion,
  } = useHabits();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const todayKey = useSyncExternalStore(
    emptySubscribe,
    () => toLocalDateKey(),
    () => ""
  );

  const formattedDate = useMemo(
    () => (todayKey ? formatLongDate(todayKey) : "Today"),
    [todayKey]
  );

  const todaysHabits = useMemo(() => {
    if (!todayKey) return [];
    return habits.filter((h) => isHabitScheduledOnDate(h, todayKey));
  }, [habits, todayKey]);

  const completedCount = useMemo(() => {
    if (!todayKey) return 0;
    return todaysHabits.filter((h) =>
      hasCompletionOnDate(h.id, todayKey, completions)
    ).length;
  }, [todaysHabits, todayKey, completions]);

  const totalCount = todaysHabits.length;
  const completionPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const weeklyChartData = useMemo(() => {
    if (!todayKey) return [];
    return buildWeeklyOverviewData(habits, completions, todayKey);
  }, [habits, completions, todayKey]);

  const weeklyAvg = useMemo(() => {
    if (weeklyChartData.length === 0) return 0;
    const sum = weeklyChartData.reduce((acc, p) => acc + p.completionRate, 0);
    return Math.round(sum / weeklyChartData.length);
  }, [weeklyChartData]);

  const motivationalMessage = MOTIVATIONAL_MESSAGES[0];

  const handleOpenCreate = () => {
    setEditingHabit(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setModalOpen(true);
  };

  const handleSaveHabit = (data: HabitInput) => {
    if (editingHabit) {
      updateHabit(editingHabit.id, data);
    } else {
      createHabit(data);
    }
    setModalOpen(false);
    setEditingHabit(null);
  };

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <div className="h-16 w-64 animate-pulse rounded-xl bg-surface-muted" />
        <div className="h-28 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl bg-surface-muted"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {formattedDate}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Good evening, Alex
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {motivationalMessage}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-opacity hover:opacity-90 sm:shrink-0"
        >
          <Plus className="h-4 w-4" />
          New Habit
        </button>
      </div>

      {/* Daily Progress Card */}
      <section
        aria-label="Daily progress"
        className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Today&apos;s Progress
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {completedCount} of {totalCount} scheduled habits completed
            </p>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-semibold text-foreground">
              {completionPct}%
            </span>
            <span className="text-xs text-muted-foreground">done</span>
          </div>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </section>

      {/* Statistics Cards */}
      <section
        aria-label="Consistency statistics"
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
            {MOCK_DASHBOARD_STATS.currentStreak}d
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Active daily rhythm</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Longest Streak</span>
            <Award className="h-4 w-4 text-accent" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
            {MOCK_DASHBOARD_STATS.longestStreak}d
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Personal best</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Weekly Consistency</span>
            <TrendingUp className="h-4 w-4 text-accent" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
            {weeklyAvg}%
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Last 7 scheduled days</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Monthly Consistency</span>
            <CalendarCheck className="h-4 w-4 text-accent" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
            {MOCK_DASHBOARD_STATS.monthlyConsistency}%
          </p>
          <p className="mt-1 text-xs text-muted-foreground">30-day rolling average</p>
        </div>
      </section>

      {/* Main Content Grid: Today's Habits + Weekly Overview */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Today's Habits */}
        <section
          aria-label="Today's habits"
          className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-3"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Today&apos;s Habits
              </h2>
              <p className="text-xs text-muted-foreground">
                Mark habits complete or undo anytime today.{" "}
                <Link href="/habits" className="text-accent hover:underline">
                  Manage all
                </Link>
              </p>
            </div>
            <span className="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground">
              {completedCount}/{totalCount}
            </span>
          </div>

          {todaysHabits.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background p-8 text-center">
              <p className="text-sm font-medium text-foreground">
                No habits scheduled for today
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Create a new habit or resume a paused one from My Habits.
              </p>
              <button
                type="button"
                onClick={handleOpenCreate}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Habit
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {todaysHabits.map((habit) => {
                const isDoneToday = hasCompletionOnDate(
                  habit.id,
                  todayKey,
                  completions
                );
                const weekDone =
                  habit.frequency === "weekly_target"
                    ? getHabitCompletionsInWeek(habit.id, todayKey, completions)
                    : null;

                return (
                  <div
                    key={habit.id}
                    className={`group flex items-center justify-between gap-2 rounded-xl border p-3.5 transition-colors ${
                      isDoneToday
                        ? "border-border/70 bg-background/60"
                        : "border-border bg-background hover:border-foreground/20"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isDoneToday
                            ? "border-accent/30 bg-accent-soft text-accent-soft-foreground"
                            : "border-border bg-surface text-muted-foreground"
                        }`}
                      >
                        <HabitIcon name={habit.icon} className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={`truncate text-sm font-medium ${
                              isDoneToday
                                ? "text-muted-foreground line-through"
                                : "text-foreground"
                            }`}
                          >
                            {habit.name}
                          </p>
                          <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                            {habit.category}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {formatHabitFrequency(habit)}
                          {weekDone !== null && habit.weeklyTarget
                            ? ` (${weekDone}/${habit.weeklyTarget} this week)`
                            : ""}
                          {habit.description ? ` • ${habit.description}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(habit)}
                        aria-label={`Edit ${habit.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteHabit(habit.id)}
                        aria-label={`Delete ${habit.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-muted hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompletion(habit.id, todayKey)}
                        aria-label={
                          isDoneToday
                            ? `Undo ${habit.name}`
                            : `Complete ${habit.name}`
                        }
                        className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${
                          isDoneToday
                            ? "border border-border bg-surface text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                            : "bg-accent text-accent-foreground hover:opacity-90"
                        }`}
                      >
                        {isDoneToday ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Undo</span>
                          </>
                        ) : (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Done</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Weekly Overview Chart */}
        <section
          aria-label="Weekly overview"
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Weekly Overview
                </h2>
                <p className="text-xs text-muted-foreground">
                  Daily completion percentage (last 7 days)
                </p>
              </div>
              <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs font-medium text-accent-soft-foreground">
                {weeklyAvg}% avg
              </span>
            </div>

            <div className="mt-5">
              <WeeklyOverviewChart data={weeklyChartData} />
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-border bg-background p-3.5">
            <p className="text-xs font-medium text-foreground">
              Consistency note
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Weekend targets adjust automatically for habits scheduled on
              selected days only, keeping your consistency score fair.
            </p>
          </div>
        </section>
      </div>

      <HabitFormModal
        open={modalOpen}
        editingHabit={editingHabit}
        onClose={() => {
          setModalOpen(false);
          setEditingHabit(null);
        }}
        onSave={handleSaveHabit}
      />
    </div>
  );
}

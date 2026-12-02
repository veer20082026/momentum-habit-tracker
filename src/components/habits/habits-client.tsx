"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Calendar,
  Pause,
  Pencil,
  Play,
  Plus,
  Trash2,
} from "lucide-react";
import { useHabits } from "@/context/habit-context";
import { toLocalDateKey } from "@/lib/date-utils";
import {
  calculateHabit7DayConsistency,
  calculateHabitStreak,
  formatHabitFrequency,
} from "@/lib/habit-schedule";
import type { Habit, HabitCategory, HabitInput } from "@/types/habit";
import { HabitIcon } from "@/components/habit-icon";
import { HabitFormModal } from "@/components/dashboard/habit-form-modal";
import { HabitHistoryDrawer } from "@/components/habits/habit-history-drawer";

const CATEGORIES: ("All" | HabitCategory)[] = [
  "All",
  "Fitness",
  "Study",
  "Health",
  "Productivity",
  "Personal Development",
  "Other",
];

const emptySubscribe = () => () => {};

export function HabitsClient() {
  const {
    habits,
    completions,
    hydrated,
    createHabit,
    updateHabit,
    deleteHabit,
    pauseHabit,
    resumeHabit,
  } = useHabits();

  const [tab, setTab] = useState<"active" | "paused">("active");
  const [categoryFilter, setCategoryFilter] = useState<"All" | HabitCategory>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [historyHabitId, setHistoryHabitId] = useState<string | null>(null);

  const todayKey = useSyncExternalStore(
    emptySubscribe,
    () => toLocalDateKey(),
    () => ""
  );

  const activeCount = useMemo(
    () => habits.filter((h) => h.isActive).length,
    [habits]
  );
  const pausedCount = useMemo(
    () => habits.filter((h) => !h.isActive).length,
    [habits]
  );

  const filteredHabits = useMemo(() => {
    return habits.filter((h) => {
      const matchesTab = tab === "active" ? h.isActive : !h.isActive;
      const matchesCategory =
        categoryFilter === "All" || h.category === categoryFilter;
      return matchesTab && matchesCategory;
    });
  }, [habits, tab, categoryFilter]);

  const historyHabit = useMemo(
    () => habits.find((h) => h.id === historyHabitId) ?? null,
    [habits, historyHabitId]
  );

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
      <div className="space-y-4">
        <div className="h-12 w-56 animate-pulse rounded-xl bg-surface-muted" />
        <div className="h-24 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="h-24 animate-pulse rounded-2xl bg-surface-muted" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            My Habits
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create, schedule, pause, or inspect historical completions for every habit.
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

      {/* Tabs & Category Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-lg border border-border bg-surface p-1">
          <button
            type="button"
            onClick={() => setTab("active")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === "active"
                ? "bg-accent-soft text-accent-soft-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setTab("paused")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === "paused"
                ? "bg-accent-soft text-accent-soft-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Paused ({pausedCount})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? "border-accent bg-accent-soft text-accent-soft-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Habit List */}
      {filteredHabits.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            {tab === "active"
              ? "No active habits match this filter"
              : "No paused habits"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {tab === "active"
              ? "Add a new habit or clear the category filter."
              : "Paused habits keep their history and can be resumed anytime."}
          </p>
          {tab === "active" && (
            <button
              type="button"
              onClick={handleOpenCreate}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground"
            >
              <Plus className="h-3.5 w-3.5" />
              New Habit
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredHabits.map((habit) => {
            const streak = todayKey
              ? calculateHabitStreak(habit, completions, todayKey)
              : 0;
            const consistency7d = todayKey
              ? calculateHabit7DayConsistency(habit, completions, todayKey)
              : 0;

            return (
              <div
                key={habit.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground">
                    <HabitIcon name={habit.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-sm font-semibold text-foreground sm:text-base">
                        {habit.name}
                      </h2>
                      <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {habit.category}
                      </span>
                      {!habit.isActive && (
                        <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-400">
                          Paused
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatHabitFrequency(habit)}
                      {habit.description ? ` • ${habit.description}` : ""}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>
                        7d Consistency:{" "}
                        <strong className="font-mono text-foreground">
                          {consistency7d}%
                        </strong>
                      </span>
                      <span>
                        Streak:{" "}
                        <strong className="font-mono text-foreground">
                          {streak}d
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => setHistoryHabitId(habit.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    History
                  </button>

                  {habit.isActive ? (
                    <button
                      type="button"
                      onClick={() => pauseHabit(habit.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                    >
                      <Pause className="h-3.5 w-3.5" />
                      Pause
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => resumeHabit(habit.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Resume
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(habit)}
                    aria-label={`Edit ${habit.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteHabit(habit.id)}
                    aria-label={`Delete ${habit.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-surface-muted hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <HabitFormModal
        open={modalOpen}
        editingHabit={editingHabit}
        onClose={() => {
          setModalOpen(false);
          setEditingHabit(null);
        }}
        onSave={handleSaveHabit}
      />

      <HabitHistoryDrawer
        habit={historyHabit}
        onClose={() => setHistoryHabitId(null)}
      />
    </div>
  );
}

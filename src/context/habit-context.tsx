"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { INITIAL_MOCK_HABITS } from "@/data/mock-dashboard";
import { addDaysToKey, toLocalDateKey } from "@/lib/date-utils";
import type { Habit, HabitCompletion, HabitInput } from "@/types/habit";

const STORAGE_KEY = "momentum-store-v2";

interface HabitStoreState {
  habits: Habit[];
  completions: HabitCompletion[];
}

interface HabitContextValue {
  habits: Habit[];
  completions: HabitCompletion[];
  hydrated: boolean;
  createHabit: (input: HabitInput) => Habit;
  updateHabit: (id: string, input: HabitInput) => void;
  deleteHabit: (id: string) => void;
  pauseHabit: (id: string) => void;
  resumeHabit: (id: string) => void;
  toggleCompletion: (habitId: string, dateKey: string) => void;
}

function buildSeedState(): HabitStoreState {
  const todayKey = toLocalDateKey();
  const habits: Habit[] = INITIAL_MOCK_HABITS.map((h) => ({
    id: h.id,
    name: h.name,
    description: h.description,
    category: h.category,
    icon: h.icon,
    frequency: h.frequency,
    weeklyTarget: h.weeklyTarget,
    scheduledDays: h.scheduledDays,
    createdAt: addDaysToKey(todayKey, -30),
    isActive: h.isActive,
  }));

  const completions: HabitCompletion[] = [];
  const addRecord = (habitId: string, offsetDays: number) => {
    const dateKey = addDaysToKey(todayKey, offsetDays);
    completions.push({
      id: `seed-${habitId}-${dateKey}`,
      habitId,
      completionDate: dateKey,
      createdAt: new Date().toISOString(),
    });
  };

  // Seed realistic completions over the past 7 days (including today's initial checkoffs)
  const seedOffsets: Record<string, number[]> = {
    "h-1": [-6, -5, -3, -2, -1, 0],
    "h-2": [-6, -5, -4, -3, -2, -1, 0],
    "h-3": [-6, -4, -3, -2, -1],
    "h-4": [-6, -5, -4, -3, -2, -1, 0],
    "h-5": [-5, -3, -2, -1],
    "h-6": [-6, -4, -3, -2, -1],
  };

  for (const [habitId, offsets] of Object.entries(seedOffsets)) {
    for (const offset of offsets) {
      addRecord(habitId, offset);
    }
  }

  return { habits, completions };
}

const SERVER_SNAPSHOT: HabitStoreState = {
  habits: [],
  completions: [],
};

let cachedState: HabitStoreState | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((l) => l());
}

function readState(): HabitStoreState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (cachedState) return cachedState;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as HabitStoreState;
      if (Array.isArray(parsed.habits) && Array.isArray(parsed.completions)) {
        cachedState = parsed;
        return cachedState;
      }
    }
  } catch {
    // Ignore malformed storage and fall back to seed
  }

  cachedState = buildSeedState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedState));
  } catch {
    // Ignore storage quota errors
  }
  return cachedState;
}

function writeState(next: HabitStoreState) {
  cachedState = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  emit();
}

const HabitContext = createContext<HabitContextValue | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    readState,
    () => SERVER_SNAPSHOT
  );
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const createHabit = (input: HabitInput): Habit => {
    const newHabit: Habit = {
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: input.name.trim(),
      description: input.description?.trim() || undefined,
      category: input.category,
      icon: input.icon,
      frequency: input.frequency,
      weeklyTarget:
        input.frequency === "weekly_target" ? input.weeklyTarget ?? 5 : undefined,
      scheduledDays:
        input.frequency === "selected_days"
          ? input.scheduledDays?.length
            ? [...input.scheduledDays].sort((a, b) => a - b)
            : [1, 2, 3, 4, 5]
          : undefined,
      createdAt: toLocalDateKey(),
      isActive: true,
    };

    const current = readState();
    writeState({
      ...current,
      habits: [newHabit, ...current.habits],
    });
    return newHabit;
  };

  const updateHabit = (id: string, input: HabitInput) => {
    const current = readState();
    writeState({
      ...current,
      habits: current.habits.map((h) =>
        h.id === id
          ? {
              ...h,
              name: input.name.trim(),
              description: input.description?.trim() || undefined,
              category: input.category,
              icon: input.icon,
              frequency: input.frequency,
              weeklyTarget:
                input.frequency === "weekly_target"
                  ? input.weeklyTarget ?? 5
                  : undefined,
              scheduledDays:
                input.frequency === "selected_days"
                  ? input.scheduledDays?.length
                    ? [...input.scheduledDays].sort((a, b) => a - b)
                    : [1, 2, 3, 4, 5]
                  : undefined,
            }
          : h
      ),
    });
  };

  const deleteHabit = (id: string) => {
    const current = readState();
    writeState({
      habits: current.habits.filter((h) => h.id !== id),
      completions: current.completions.filter((c) => c.habitId !== id),
    });
  };

  const pauseHabit = (id: string) => {
    const current = readState();
    writeState({
      ...current,
      habits: current.habits.map((h) =>
        h.id === id ? { ...h, isActive: false } : h
      ),
    });
  };

  const resumeHabit = (id: string) => {
    const current = readState();
    writeState({
      ...current,
      habits: current.habits.map((h) =>
        h.id === id ? { ...h, isActive: true } : h
      ),
    });
  };

  const toggleCompletion = (habitId: string, dateKey: string) => {
    const current = readState();
    const exists = current.completions.some(
      (c) => c.habitId === habitId && c.completionDate === dateKey
    );

    if (exists) {
      // Undo completion for this habit & date
      writeState({
        ...current,
        completions: current.completions.filter(
          (c) => !(c.habitId === habitId && c.completionDate === dateKey)
        ),
      });
    } else {
      // Prevent duplicates by filtering first, then appending a single record
      const newRecord: HabitCompletion = {
        id: `c-${habitId}-${dateKey}-${Date.now()}`,
        habitId,
        completionDate: dateKey,
        createdAt: new Date().toISOString(),
      };
      writeState({
        ...current,
        completions: [...current.completions, newRecord],
      });
    }
  };

  return (
    <HabitContext.Provider
      value={{
        habits: state.habits,
        completions: state.completions,
        hydrated,
        createHabit,
        updateHabit,
        deleteHabit,
        pauseHabit,
        resumeHabit,
        toggleCompletion,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) {
    throw new Error("useHabits must be used within a HabitProvider");
  }
  return ctx;
}

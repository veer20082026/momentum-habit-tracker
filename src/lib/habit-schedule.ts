import {
  addDaysToKey,
  formatMonthDay,
  formatShortWeekday,
  getDayOfWeek,
  getLastNDateKeys,
  getMondayWeekStartKey,
  parseLocalDateKey,
  WEEKDAY_LABELS,
} from "@/lib/date-utils";
import type { DailyOverviewPoint, Habit, HabitCompletion } from "@/types/habit";

export function isHabitScheduledOnDate(
  habit: Habit,
  dateKey: string,
  options?: { ignoreActive?: boolean }
): boolean {
  if (!options?.ignoreActive && !habit.isActive) return false;
  if (habit.createdAt && dateKey < habit.createdAt) return false;

  if (habit.frequency === "daily") return true;
  if (habit.frequency === "selected_days") {
    const days = habit.scheduledDays?.length ? habit.scheduledDays : [1, 2, 3, 4, 5];
    return days.includes(getDayOfWeek(dateKey));
  }
  // weekly_target habits can be logged on any day of the week
  return true;
}

export function hasCompletionOnDate(
  habitId: string,
  dateKey: string,
  completions: HabitCompletion[]
): boolean {
  return completions.some(
    (c) => c.habitId === habitId && c.completionDate === dateKey
  );
}

export function getHabitCompletionsInWeek(
  habitId: string,
  referenceDateKey: string,
  completions: HabitCompletion[]
): number {
  const weekStart = getMondayWeekStartKey(referenceDateKey);
  const weekEnd = addDaysToKey(weekStart, 6);
  return completions.filter(
    (c) =>
      c.habitId === habitId &&
      c.completionDate >= weekStart &&
      c.completionDate <= weekEnd
  ).length;
}

export function formatHabitFrequency(habit: Habit): string {
  if (habit.frequency === "daily") return "Every day";
  if (habit.frequency === "weekly_target") {
    return `${habit.weeklyTarget ?? 5}x / week`;
  }
  const days = [...(habit.scheduledDays ?? [1, 2, 3, 4, 5])].sort((a, b) => a - b);
  if (days.length === 5 && days.join(",") === "1,2,3,4,5") {
    return "Mon–Fri";
  }
  if (days.length === 2 && days.join(",") === "0,6") {
    return "Weekends";
  }
  return days
    .map((d) => WEEKDAY_LABELS.find((w) => w.value === d)?.label ?? "")
    .filter(Boolean)
    .join(", ");
}

export function calculateHabitStreak(
  habit: Habit,
  completions: HabitCompletion[],
  todayKey: string
): number {
  const completedDates = new Set(
    completions.filter((c) => c.habitId === habit.id).map((c) => c.completionDate)
  );

  let streak = 0;
  let cursor = todayKey;

  // If today is scheduled and not yet completed, start checking from yesterday
  if (!completedDates.has(cursor)) {
    cursor = addDaysToKey(cursor, -1);
  }

  for (let i = 0; i < 365; i++) {
    if (habit.createdAt && cursor < habit.createdAt) break;

    if (habit.frequency === "weekly_target") {
      if (completedDates.has(cursor)) {
        streak++;
      } else {
        break;
      }
    } else if (isHabitScheduledOnDate(habit, cursor, { ignoreActive: true })) {
      if (completedDates.has(cursor)) {
        streak++;
      } else {
        break;
      }
    }
    cursor = addDaysToKey(cursor, -1);
  }

  return streak;
}

export function calculateHabit7DayConsistency(
  habit: Habit,
  completions: HabitCompletion[],
  todayKey: string
): number {
  const last7Keys = getLastNDateKeys(7, parseLocalDateKey(todayKey));
  const completedDates = new Set(
    completions.filter((c) => c.habitId === habit.id).map((c) => c.completionDate)
  );

  if (habit.frequency === "weekly_target") {
    const target = Math.max(1, habit.weeklyTarget ?? 5);
    const doneCount = last7Keys.filter((k) => completedDates.has(k)).length;
    return Math.min(100, Math.round((doneCount / target) * 100));
  }

  const scheduledKeys = last7Keys.filter((k) =>
    isHabitScheduledOnDate(habit, k, { ignoreActive: true })
  );
  if (scheduledKeys.length === 0) return 0;

  const doneCount = scheduledKeys.filter((k) => completedDates.has(k)).length;
  return Math.round((doneCount / scheduledKeys.length) * 100);
}

export function buildWeeklyOverviewData(
  habits: Habit[],
  completions: HabitCompletion[],
  todayKey: string
): DailyOverviewPoint[] {
  const last7Keys = getLastNDateKeys(7, parseLocalDateKey(todayKey));
  const activeHabits = habits.filter((h) => h.isActive);

  return last7Keys.map((dateKey) => {
    const scheduledHabits = activeHabits.filter((h) =>
      isHabitScheduledOnDate(h, dateKey)
    );
    const scheduled = scheduledHabits.length;
    const completed = scheduledHabits.filter((h) =>
      hasCompletionOnDate(h.id, dateKey, completions)
    ).length;

    const completionRate =
      scheduled > 0 ? Math.round((completed / scheduled) * 100) : 0;

    return {
      day: formatShortWeekday(dateKey),
      date: formatMonthDay(dateKey),
      dateKey,
      completionRate,
      completed,
      scheduled,
      isToday: dateKey === todayKey,
    };
  });
}

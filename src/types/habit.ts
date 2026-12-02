export type HabitCategory =
  | "Fitness"
  | "Study"
  | "Health"
  | "Productivity"
  | "Personal Development"
  | "Other";

export type HabitFrequency = "daily" | "selected_days" | "weekly_target";

export type HabitIconName =
  | "activity"
  | "book"
  | "brain"
  | "code"
  | "droplets"
  | "dumbbell"
  | "flame"
  | "moon"
  | "sparkles"
  | "target";

export interface Habit {
  id: string;
  name: string;
  description?: string;
  category: HabitCategory;
  icon: HabitIconName;
  frequency: HabitFrequency;
  weeklyTarget?: number;
  scheduledDays?: number[]; // 0 = Sun ... 6 = Sat
  createdAt: string; // YYYY-MM-DD
  isActive: boolean;
  /** @deprecated Derived from HabitCompletion records in Phase 2+ */
  completedToday?: boolean;
  /** @deprecated Derived from HabitCompletion records in Phase 2+ */
  streak?: number;
  /** @deprecated Derived from HabitCompletion records in Phase 2+ */
  consistency7d?: number;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  completionDate: string; // Local YYYY-MM-DD
  createdAt: string; // ISO timestamp
}

export interface HabitInput {
  name: string;
  description?: string;
  category: HabitCategory;
  icon: HabitIconName;
  frequency: HabitFrequency;
  weeklyTarget?: number;
  scheduledDays?: number[];
}

export interface DailyOverviewPoint {
  day: string;
  date: string;
  dateKey?: string;
  completionRate: number;
  completed: number;
  scheduled: number;
  isToday?: boolean;
}

export interface DashboardStats {
  currentStreak: number;
  longestStreak: number;
  weeklyConsistency: number;
  monthlyConsistency: number;
}

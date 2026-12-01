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
  createdAt: string;
  isActive: boolean;
  completedToday: boolean;
  streak: number;
  consistency7d: number;
}

export interface DailyOverviewPoint {
  day: string;
  date: string;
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

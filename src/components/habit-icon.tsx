import {
  Activity,
  BookOpen,
  Brain,
  Code2,
  Droplets,
  Dumbbell,
  Flame,
  Moon,
  Sparkles,
  Target,
  type LucideProps,
} from "lucide-react";
import type { HabitIconName } from "@/types/habit";

const ICON_MAP: Record<HabitIconName, React.ComponentType<LucideProps>> = {
  activity: Activity,
  book: BookOpen,
  brain: Brain,
  code: Code2,
  droplets: Droplets,
  dumbbell: Dumbbell,
  flame: Flame,
  moon: Moon,
  sparkles: Sparkles,
  target: Target,
};

export const HABIT_ICON_OPTIONS: { value: HabitIconName; label: string }[] = [
  { value: "activity", label: "Run / Cardio" },
  { value: "dumbbell", label: "Strength" },
  { value: "book", label: "Reading" },
  { value: "code", label: "Coding" },
  { value: "brain", label: "Deep Work" },
  { value: "droplets", label: "Hydration" },
  { value: "moon", label: "Sleep" },
  { value: "target", label: "Focus" },
  { value: "flame", label: "Energy" },
  { value: "sparkles", label: "Mindfulness" },
];

export function HabitIcon({
  name,
  className = "h-4 w-4",
}: {
  name: HabitIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Target;
  return <Icon className={className} />;
}

"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { HABIT_ICON_OPTIONS, HabitIcon } from "@/components/habit-icon";
import { WEEKDAY_LABELS } from "@/lib/date-utils";
import type {
  Habit,
  HabitCategory,
  HabitFrequency,
  HabitIconName,
  HabitInput,
} from "@/types/habit";

const CATEGORIES: HabitCategory[] = [
  "Fitness",
  "Study",
  "Health",
  "Productivity",
  "Personal Development",
  "Other",
];

interface HabitFormModalProps {
  open: boolean;
  editingHabit: Habit | null;
  onClose: () => void;
  onSave: (data: HabitInput) => void;
}

function HabitFormDialogContent({
  editingHabit,
  onClose,
  onSave,
}: Omit<HabitFormModalProps, "open">) {
  const [name, setName] = useState(editingHabit?.name ?? "");
  const [description, setDescription] = useState(
    editingHabit?.description ?? ""
  );
  const [category, setCategory] = useState<HabitCategory>(
    editingHabit?.category ?? "Productivity"
  );
  const [icon, setIcon] = useState<HabitIconName>(
    editingHabit?.icon ?? "target"
  );
  const [frequency, setFrequency] = useState<HabitFrequency>(
    editingHabit?.frequency ?? "daily"
  );
  const [weeklyTarget, setWeeklyTarget] = useState(
    editingHabit?.weeklyTarget ?? 5
  );
  const [scheduledDays, setScheduledDays] = useState<number[]>(
    editingHabit?.scheduledDays?.length
      ? editingHabit.scheduledDays
      : [1, 2, 3, 4, 5]
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const toggleWeekday = (dayValue: number) => {
    setScheduledDays((prev) =>
      prev.includes(dayValue)
        ? prev.filter((d) => d !== dayValue)
        : [...prev, dayValue].sort((a, b) => a - b)
    );
    if (error) setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter a habit name.");
      return;
    }
    if (frequency === "selected_days" && scheduledDays.length === 0) {
      setError("Select at least one day of the week.");
      return;
    }
    onSave({
      name: trimmed,
      description: description.trim(),
      category,
      icon,
      frequency,
      weeklyTarget: frequency === "weekly_target" ? weeklyTarget : undefined,
      scheduledDays: frequency === "selected_days" ? scheduledDays : undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="habit-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2
            id="habit-modal-title"
            className="text-lg font-semibold text-foreground"
          >
            {editingHabit ? "Edit habit" : "Create new habit"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="habit-name"
              className="block text-xs font-medium text-foreground"
            >
              Habit name
            </label>
            <input
              id="habit-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Morning 5K Run"
              className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="habit-description"
              className="block text-xs font-medium text-foreground"
            >
              Description{" "}
              <span className="text-muted-foreground">(optional)</span>
            </label>
            <input
              id="habit-description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 30 minutes at easy pace"
              className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="habit-category"
                className="block text-xs font-medium text-foreground"
              >
                Category
              </label>
              <select
                id="habit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as HabitCategory)}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="habit-frequency"
                className="block text-xs font-medium text-foreground"
              >
                Frequency
              </label>
              <select
                id="habit-frequency"
                value={frequency}
                onChange={(e) => {
                  setFrequency(e.target.value as HabitFrequency);
                  if (error) setError("");
                }}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                <option value="daily">Every day</option>
                <option value="selected_days">Selected days</option>
                <option value="weekly_target">Custom weekly target</option>
              </select>
            </div>
          </div>

          {frequency === "selected_days" && (
            <div>
              <span className="block text-xs font-medium text-foreground">
                Repeat on
              </span>
              <div className="mt-1.5 grid grid-cols-7 gap-1.5">
                {WEEKDAY_LABELS.map((day) => {
                  const selected = scheduledDays.includes(day.value);
                  return (
                    <button
                      key={day.value}
                      type="button"
                      onClick={() => toggleWeekday(day.value)}
                      aria-label={day.label}
                      aria-pressed={selected}
                      className={`h-9 rounded-lg border text-xs font-medium transition-colors ${
                        selected
                          ? "border-accent bg-accent-soft text-accent-soft-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                      }`}
                    >
                      {day.short}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {frequency === "weekly_target" && (
            <div>
              <label
                htmlFor="habit-weekly-target"
                className="block text-xs font-medium text-foreground"
              >
                Days per week ({weeklyTarget}x / week)
              </label>
              <input
                id="habit-weekly-target"
                type="range"
                min={1}
                max={7}
                value={weeklyTarget}
                onChange={(e) => setWeeklyTarget(Number(e.target.value))}
                className="mt-2 w-full accent-accent"
              />
            </div>
          )}

          <div>
            <span className="block text-xs font-medium text-foreground">
              Icon
            </span>
            <div className="mt-1.5 grid grid-cols-5 gap-2">
              {HABIT_ICON_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setIcon(opt.value)}
                  title={opt.label}
                  className={`flex h-10 items-center justify-center rounded-lg border transition-colors ${
                    icon === opt.value
                      ? "border-accent bg-accent-soft text-accent-soft-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  <HabitIcon name={opt.value} className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              {editingHabit ? "Save changes" : "Add habit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function HabitFormModal({
  open,
  editingHabit,
  onClose,
  onSave,
}: HabitFormModalProps) {
  if (!open) return null;

  return (
    <HabitFormDialogContent
      key={editingHabit?.id ?? "new"}
      editingHabit={editingHabit}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

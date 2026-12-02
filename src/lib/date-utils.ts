/**
 * Timezone-safe local date helpers using YYYY-MM-DD keys.
 * Avoids UTC midnight shifts from Date.prototype.toISOString().
 */

export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [yearStr, monthStr, dayStr] = dateKey.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  const day = Number(dayStr);
  return new Date(year, month, day);
}

export function addDaysToKey(dateKey: string, delta: number): string {
  const date = parseLocalDateKey(dateKey);
  date.setDate(date.getDate() + delta);
  return toLocalDateKey(date);
}

export function getLastNDateKeys(count: number, endDate: Date = new Date()): string[] {
  const endKey = toLocalDateKey(endDate);
  const keys: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    keys.push(addDaysToKey(endKey, -i));
  }
  return keys;
}

export function getDayOfWeek(dateKey: string): number {
  return parseLocalDateKey(dateKey).getDay(); // 0 = Sun ... 6 = Sat
}

export function getMondayWeekStartKey(dateKey: string): string {
  const day = getDayOfWeek(dateKey);
  const diffToMonday = day === 0 ? -6 : 1 - day;
  return addDaysToKey(dateKey, diffToMonday);
}

export function formatShortWeekday(dateKey: string): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(
    parseLocalDateKey(dateKey)
  );
}

export function formatMonthDay(dateKey: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(parseLocalDateKey(dateKey));
}

export function formatLongDate(dateKey: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(parseLocalDateKey(dateKey));
}

export const WEEKDAY_LABELS: { value: number; short: string; label: string }[] = [
  { value: 0, short: "S", label: "Sun" },
  { value: 1, short: "M", label: "Mon" },
  { value: 2, short: "T", label: "Tue" },
  { value: 3, short: "W", label: "Wed" },
  { value: 4, short: "T", label: "Thu" },
  { value: 5, short: "F", label: "Fri" },
  { value: 6, short: "S", label: "Sat" },
];

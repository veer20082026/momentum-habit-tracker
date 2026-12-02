import { AppShell } from "@/components/app-shell";
import { HabitsClient } from "@/components/habits/habits-client";

export default function HabitsPage() {
  return (
    <AppShell>
      <HabitsClient />
    </AppShell>
  );
}

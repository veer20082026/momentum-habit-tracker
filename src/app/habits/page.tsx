import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function HabitsPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="My Habits"
        description="Full habit management, custom scheduling, pause/resume controls, and historical completion logs will be wired in Phase 2."
        phase="Coming in Phase 2"
      />
    </AppShell>
  );
}

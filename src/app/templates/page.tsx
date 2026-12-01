import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function TemplatesPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="Habit Templates"
        description="Curated routines for College Students, Runners, Gym Beginners, and Productivity will be added in Phase 5."
        phase="Coming in Phase 5"
      />
    </AppShell>
  );
}

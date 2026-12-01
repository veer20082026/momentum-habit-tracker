import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="Consistency Analytics"
        description="GitHub-style calendar heatmaps, 7-day & 30-day denominator-aware consistency, and habit-level breakdowns are scheduled for Phase 4."
        phase="Coming in Phase 4"
      />
    </AppShell>
  );
}

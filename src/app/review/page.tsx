import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function ReviewPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="Weekly Review"
        description="Automated weekly summaries, best-performing habits, and data-driven consistency insights will be built in Phase 4."
        phase="Coming in Phase 4"
      />
    </AppShell>
  );
}

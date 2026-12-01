import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function SettingsPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="Settings"
        description="Profile, timezone preferences, and account settings will connect to Supabase in Phase 3."
        phase="Coming in Phase 3"
      />
    </AppShell>
  );
}

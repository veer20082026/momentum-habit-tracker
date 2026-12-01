import { AppShell } from "@/components/app-shell";
import { PhasePlaceholder } from "@/components/phase-placeholder";

export default function PricingPage() {
  return (
    <AppShell>
      <PhasePlaceholder
        title="Momentum Plans & Pricing"
        description="Detailed Free vs Momentum Pro comparison and server-enforced plan gating will be completed in Phase 5."
        phase="Coming in Phase 5"
      />
    </AppShell>
  );
}

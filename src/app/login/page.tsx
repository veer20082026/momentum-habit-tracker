import Link from "next/link";
import { MomentumLogo } from "@/components/momentum-logo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
        <MomentumLogo />
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-7 shadow-sm">
          <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-foreground">
            Phase 3 Auth Preview
          </span>
          <h1 className="mt-3 text-xl font-semibold text-foreground">
            Log in to Momentum
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Supabase email &amp; password authentication will be connected in
            Phase 3. In Phase 1, you can explore the dashboard directly.
          </p>

          <div className="mt-6 space-y-2.5">
            <Link
              href="/dashboard"
              className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Continue to Dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

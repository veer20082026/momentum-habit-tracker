import Link from "next/link";
import { LandingNavbar } from "@/components/landing/navbar";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingNavbar />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Momentum respects your privacy. Your habit records, schedules, and
          analytics belong solely to your account and are protected using
          row-level security policies. We never sell personal habit data to
          third parties.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block text-sm font-medium text-accent hover:underline"
        >
          ← Back to home
        </Link>
      </main>
    </div>
  );
}

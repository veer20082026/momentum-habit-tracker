import Link from "next/link";
import { LandingNavbar } from "@/components/landing/navbar";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingNavbar />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          By using Momentum, you agree to use the service responsibly. Free
          plans include up to 5 active habits, while Momentum Pro unlocks
          unlimited habits and advanced analytics.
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

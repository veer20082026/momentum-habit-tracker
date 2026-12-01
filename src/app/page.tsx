import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  FileText,
  Flame,
  Layers,
  Sparkles,
} from "lucide-react";
import { LandingNavbar } from "@/components/landing/navbar";
import { HeroPreview } from "@/components/landing/hero-preview";
import { FaqSection } from "@/components/landing/faq-section";
import { MomentumLogo } from "@/components/momentum-logo";

const FEATURES = [
  {
    icon: CheckCircle2,
    title: "Smart habit tracking",
    description:
      "Track daily routines, specific weekdays, or flexible weekly targets. Pause habits anytime without losing history.",
  },
  {
    icon: BarChart3,
    title: "Consistency analytics",
    description:
      "Measure 7-day and 30-day consistency using your real scheduled days — never penalizing planned rest days.",
  },
  {
    icon: Flame,
    title: "Streak tracking",
    description:
      "Celebrate active streaks and personal bests without the guilt spiral when life gets in the way.",
  },
  {
    icon: CalendarDays,
    title: "Calendar heatmap",
    description:
      "Visualize months of effort at a glance with a clean GitHub-style activity heatmap.",
  },
  {
    icon: FileText,
    title: "Weekly reviews",
    description:
      "Automated weekly summaries highlighting your strongest habits, weekly comparisons, and next-step insights.",
  },
  {
    icon: Layers,
    title: "Personalized templates",
    description:
      "Start in seconds with curated habit stacks for college students, runners, gym beginners, and deep work.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Choose your habits",
    description:
      "Create custom habits or pick a ready-made routine with your preferred schedule and weekly target.",
  },
  {
    step: "02",
    title: "Track your daily progress",
    description:
      "Check off completed habits in one tap from your laptop or phone with instant progress feedback.",
  },
  {
    step: "03",
    title: "Understand your consistency",
    description:
      "See accurate 7-day and 30-day consistency percentages alongside your calendar heatmap.",
  },
  {
    step: "04",
    title: "Improve every week",
    description:
      "Review automated weekly summaries to spot what works and refine your routine sustainably.",
  },
];

const FREE_FEATURES = [
  "Up to 5 active habits",
  "Clean daily habit tracking",
  "Basic streak tracking",
  "7-day consistency analytics",
  "Starter habit templates",
];

const PRO_FEATURES = [
  "Unlimited active habits",
  "Full 30-day & historical analytics",
  "Calendar heatmap & habit breakdowns",
  "Detailed automated weekly reviews",
  "All personalized templates & themes",
  "CSV / JSON data export",
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingNavbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Consistency-first habit tracking</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-[56px] md:leading-[1.08]">
              Build habits. Build momentum.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Momentum helps students, athletes, and ambitious individuals build
              lasting daily routines through accurate consistency percentages,
              weekly progress, and calm, guilt-free analytics.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-opacity hover:opacity-90 sm:w-auto"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#features"
                className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted sm:w-auto"
              >
                Explore Features
              </Link>
            </div>
          </div>

          <HeroPreview />
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="border-t border-border bg-surface py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Features
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Designed for long-term consistency
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Every metric in Momentum is built to reflect real-world progress,
                not fragile all-or-nothing streaks.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-foreground/20"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-t border-border bg-background py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                How it works
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                A simple loop that compounds
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Build consistency one day at a time without overcomplicating your
                routine.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="border-t border-border bg-surface py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Pricing
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Start free, upgrade when you&apos;re ready
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Simple, transparent pricing built for students, athletes, and
                everyday builders.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {/* Free Plan */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-7">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Free</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Everything you need to build your core daily habits.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-semibold tracking-tight text-foreground">
                      ₹0
                    </span>
                    <span className="text-sm text-muted-foreground">/ forever</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {FREE_FEATURES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/dashboard"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
                >
                  Start for Free
                </Link>
              </div>

              {/* Momentum Pro Plan */}
              <div className="relative flex flex-col justify-between rounded-2xl border-2 border-accent bg-background p-7 shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      Momentum Pro
                    </h3>
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-foreground">
                      Early Access
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Unlimited habits, deep analytics, and automated weekly reports.
                  </p>
                  <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-3xl font-semibold tracking-tight text-foreground">
                      ₹49
                    </span>
                    <span className="text-sm text-muted-foreground">
                      / month or ₹399 / year
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-accent">
                    Early-access lifetime offer available at ₹199
                  </p>

                  <ul className="mt-6 space-y-3">
                    {PRO_FEATURES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/pricing"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  Explore Momentum Pro
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <MomentumLogo size="sm" />
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                Build consistency. One day at a time. Designed for people who value
                steady, measurable progress.
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted-foreground"
            >
              <Link href="#how-it-works" className="hover:text-foreground">
                About
              </Link>
              <Link href="#features" className="hover:text-foreground">
                Features
              </Link>
              <Link href="#pricing" className="hover:text-foreground">
                Pricing
              </Link>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms of Service
              </Link>
              <a
                href="mailto:hello@momentum.app"
                className="hover:text-foreground"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
            © 2026 Momentum. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

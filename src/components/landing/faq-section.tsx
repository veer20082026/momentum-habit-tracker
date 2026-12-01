"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How is Momentum different from a normal streak tracker?",
    a: "Most habit apps reset your progress to zero when you miss a single day. Momentum emphasizes 7-day and 30-day consistency percentages, scheduled-day denominators, and weekly improvement — so one busy day never erases weeks of effort.",
  },
  {
    q: "What happens if I schedule a habit for 4 or 5 days a week?",
    a: "Unscheduled days are never counted as missed habits. If you schedule running 5 days a week and complete 4 sessions, your consistency is accurately calculated as 4 / 5 = 80%.",
  },
  {
    q: "Is the Free plan enough to get started?",
    a: "Yes. The Free plan includes up to 5 active habits, daily tracking, basic streaks, 7-day analytics, and starter templates — completely free with no time limit.",
  },
  {
    q: "Can I use Momentum on my phone and laptop?",
    a: "Yes. Momentum is built with a responsive web interface that adapts cleanly to desktop, tablet, and mobile screens, with fast check-ins and readable charts everywhere.",
  },
  {
    q: "Can I pause a habit without deleting its history?",
    a: "Yes. You can pause any habit during exams, travel, or recovery weeks and resume it later while keeping all your historical completions intact.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Everything you need to know about building consistency with Momentum.
          </p>
        </div>

        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-muted/40 sm:px-6"
                >
                  <span className="text-sm font-medium text-foreground sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

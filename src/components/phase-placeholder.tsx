import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PhasePlaceholder({
  title,
  description,
  phase,
}: {
  title: string;
  description: string;
  phase: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-12">
      <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-foreground">
        {phase}
      </span>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

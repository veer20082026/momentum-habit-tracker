"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CheckSquare,
  CreditCard,
  FileText,
  LayoutDashboard,
  Layers,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { MomentumLogo } from "@/components/momentum-logo";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Habits", href: "/habits", icon: CheckSquare },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Weekly Review", href: "/review", icon: FileText },
  { label: "Templates", href: "/templates", icon: Layers },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Pricing", href: "/pricing", icon: CreditCard },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Dashboard">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-accent-soft text-accent-soft-foreground"
                : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-surface">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <MomentumLogo href="/" size="sm" />
          <ThemeToggle />
        </div>

        {renderNavLinks()}

        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent-soft-foreground">
                AM
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  Alex Morgan
                </p>
                <p className="truncate text-xs text-muted-foreground">Free Plan</p>
              </div>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 rounded-md bg-accent-soft px-2 py-1 text-[11px] font-medium text-accent-soft-foreground hover:opacity-85"
            >
              Pro
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur-md lg:hidden">
          <MomentumLogo href="/" size="sm" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-border bg-surface shadow-xl">
              <div className="flex h-14 items-center justify-between border-b border-border px-4">
                <MomentumLogo href="/" size="sm" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderNavLinks(() => setDrawerOpen(false))}
              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent-soft-foreground">
                    AM
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      Alex Morgan
                    </p>
                    <p className="truncate text-xs text-muted-foreground">Free Plan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

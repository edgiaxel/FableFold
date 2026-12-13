"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChartIcon, BookOpenIcon, BookmarkIcon, SlidersIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  matches: (pathname: string) => boolean;
  icon: (active: boolean) => React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Library",
    matches: (pathname) => pathname === "/" || pathname.startsWith("/stories"),
    icon: () => <BookOpenIcon className="h-5 w-5" />,
  },
  {
    href: "/bookmarks",
    label: "Bookmarks",
    matches: (pathname) => pathname.startsWith("/bookmarks"),
    icon: (active) => <BookmarkIcon className="h-5 w-5" filled={active} />,
  },
  {
    href: "/stats",
    label: "Stats",
    matches: (pathname) => pathname.startsWith("/stats"),
    icon: () => <BarChartIcon className="h-5 w-5" />,
  },
  {
    href: "/settings",
    label: "Settings",
    matches: (pathname) => pathname.startsWith("/settings"),
    icon: () => <SlidersIcon className="h-5 w-5" />,
  },
];

export function LibraryShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Fablefold
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = item.matches(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 border-b-2 px-3.5 text-sm transition-colors",
                    active
                      ? "border-[var(--accent-solid)] font-semibold text-[var(--accent-text)]"
                      : "border-transparent font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {item.icon(active)}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-4 pb-28 pt-6 outline-none sm:px-6 md:pb-14 md:pt-8"
      >
        {children}
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4">
          {NAV_ITEMS.map((item) => {
            const active = item.matches(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-1.5 text-xs transition-colors",
                  active
                    ? "font-semibold text-[var(--accent-text)]"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-0.5 bg-[var(--accent-solid)]"
                  />
                ) : null}
                {item.icon(active)}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

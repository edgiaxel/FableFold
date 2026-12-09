import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-dvh flex-col items-center justify-center bg-[var(--bg-page)] px-4 py-12 text-center text-[var(--text-primary)] outline-none"
    >
      <div className="w-full max-w-md rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
          404
        </p>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          The story or chapter you requested is unavailable or has not been published.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-5 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
          >
            Return to Library
          </Link>
        </div>
      </div>
    </main>
  );
}

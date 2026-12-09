import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-10 text-center">
      <h2 className="font-serif text-xl font-medium text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
      {actionLabel && actionHref ? (
        <div className="mt-5">
          <Link
            href={actionHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : actionLabel && onAction ? (
        <div className="mt-5">
          <button
            type="button"
            onClick={onAction}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
          >
            {actionLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default function LibraryLoading() {
  return (
    <div role="status" aria-live="polite" className="space-y-6 py-4">
      <p className="text-sm font-medium text-[var(--text-secondary)]">
        Loading your library...
      </p>
      <div className="h-40 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="h-32 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        <div className="h-32 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        <div className="h-32 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}

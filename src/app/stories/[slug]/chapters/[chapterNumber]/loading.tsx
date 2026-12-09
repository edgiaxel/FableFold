export default function ReaderLoading() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-2xl px-6 py-12 text-sm text-[var(--text-secondary)]"
    >
      <p role="status" aria-live="polite">
        Loading chapter...
      </p>
      <div className="mt-6 space-y-4">
        <div className="h-8 w-2/3 rounded bg-[var(--bg-surface)]" />
        <div className="h-4 w-full rounded bg-[var(--bg-surface)]" />
        <div className="h-4 w-11/12 rounded bg-[var(--bg-surface)]" />
        <div className="h-4 w-5/6 rounded bg-[var(--bg-surface)]" />
      </div>
    </main>
  );
}

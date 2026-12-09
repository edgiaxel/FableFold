export default function RootLoading() {
  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-[var(--bg-page)] px-4 text-sm text-[var(--text-secondary)]"
    >
      <p role="status" aria-live="polite">
        Opening Fablefold...
      </p>
    </main>
  );
}

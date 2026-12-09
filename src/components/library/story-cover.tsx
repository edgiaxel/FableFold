import { sanitizeSafeUrl } from "@/lib/reader/blocks";
import { cn } from "@/lib/utils";

interface StoryCoverProps {
  title: string;
  coverUrl: string | null;
  genres: string[];
  priority?: boolean;
  className?: string;
}

export function StoryCover({
  title,
  coverUrl,
  genres,
  priority = false,
  className,
}: StoryCoverProps) {
  const safeUrl = sanitizeSafeUrl(coverUrl, ["https:"]);
  const primaryGenre = genres[0]?.trim() || "Story";

  if (safeUrl) {
    return (
      <div
        className={cn(
          "relative aspect-[2/3] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]",
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={safeUrl}
          alt={`${title} cover`}
          width={400}
          height={600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-sm border border-[var(--border-subtle)]"
      />
      <p className="relative z-10 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
        {primaryGenre}
      </p>
      <p className="relative z-10 font-serif text-lg font-medium leading-snug text-[var(--text-primary)] line-clamp-4">
        {title}
      </p>
      <div aria-hidden="true" className="relative z-10 h-0.5 w-8 bg-[var(--accent-solid)]" />
    </div>
  );
}

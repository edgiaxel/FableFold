import Link from "next/link";
import { StoryCover } from "@/components/library/story-cover";
import type { StorySummary } from "@/lib/data/stories";
import { formatCompletionStatus } from "@/lib/utils";

interface ContinueReadingHeroProps {
  story: StorySummary;
}

export function ContinueReadingHero({ story }: ContinueReadingHeroProps) {
  if (!story.progress) {
    return null;
  }

  const pct = Math.min(100, Math.max(0, Math.round(story.progress.chapterProgress * 100)));
  const readerHref = `/stories/${story.slug}/chapters/${story.progress.chapterNumber}`;

  return (
    <section
      aria-labelledby="continue-reading-heading"
      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[140px_1fr] sm:gap-6">
        <div className="mx-auto w-36 sm:mx-0 sm:w-full">
          <StoryCover
            title={story.title}
            coverUrl={story.cover_url}
            genres={story.genres}
            priority
          />
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <p
              id="continue-reading-heading"
              className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]"
            >
              Continue Reading
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
              {story.title}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
              Chapter {story.progress.chapterNumber}: {story.progress.chapterTitle}
            </p>
            {story.synopsis ? (
              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {story.synopsis}
              </p>
            ) : null}
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                <span>
                  {story.chapterCount} {story.chapterCount === 1 ? "chapter" : "chapters"} ·{" "}
                  {formatCompletionStatus(story.completion_status)}
                </span>
                <span>{pct}% through chapter</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Reading progress for ${story.title}`}
                className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]"
              >
                <div
                  className="h-full bg-[var(--accent-solid)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={readerHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
              >
                Continue Chapter {story.progress.chapterNumber}
              </Link>
              <Link
                href={`/stories/${story.slug}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
              >
                Story details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

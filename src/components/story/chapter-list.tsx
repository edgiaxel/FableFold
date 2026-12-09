import Link from "next/link";
import type { ChapterSummary } from "@/lib/data/stories";
import { estimateReadingMinutes } from "@/lib/reader/blocks";
import { cn } from "@/lib/utils";

interface ChapterListProps {
  storySlug: string;
  chapters: ChapterSummary[];
  currentChapterId?: string | null;
}

export function ChapterList({
  storySlug,
  chapters,
  currentChapterId,
}: ChapterListProps) {
  return (
    <ol className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      {chapters.map((chapter) => {
        const isCurrent = currentChapterId === chapter.id;
        const minutes = estimateReadingMinutes(chapter.word_count);

        return (
          <li key={chapter.id}>
            <Link
              href={`/stories/${storySlug}/chapters/${chapter.chapter_number}`}
              className={cn(
                "flex min-h-[56px] items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface)]",
                isCurrent && "bg-[var(--bg-surface)]",
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Chapter {chapter.chapter_number}
                  </span>
                  {isCurrent ? (
                    <span className="rounded-sm bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-on-solid)]">
                      Current
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 font-serif text-base font-medium text-[var(--text-primary)] sm:text-lg">
                  {chapter.title}
                </p>
              </div>

              <span className="shrink-0 text-xs font-medium text-[var(--text-muted)]">
                {minutes} min
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

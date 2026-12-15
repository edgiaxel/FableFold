import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, CompassIcon } from "@/components/icons";
import { StoryCover } from "@/components/library/story-cover";
import { ChapterList } from "@/components/story/chapter-list";
import { EmptyState } from "@/components/ui/empty-state";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getStoryBySlug } from "@/lib/data/stories";
import { estimateReadingMinutes } from "@/lib/reader/blocks";
import { formatCompletionStatus, formatShortDate } from "@/lib/utils";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { supabase, user } = await requireAuthenticatedUser(`/stories/${slug}`);
  const details = await getStoryBySlug(supabase, slug, user.id);

  if (!details) {
    return { title: "Story Not Found" };
  }

  return {
    title: details.story.title,
    description: details.story.synopsis || undefined,
  };
}

export default async function StoryDetailsPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const { supabase, user } = await requireAuthenticatedUser(`/stories/${slug}`);
  const details = await getStoryBySlug(supabase, slug, user.id);

  if (!details) {
    notFound();
  }

  const { story, chapters, totalWordCount, progress, hasCompanion } = details;
  const totalMinutes = estimateReadingMinutes(totalWordCount);
  const firstChapter = chapters[0] ?? null;

  const primaryActionHref = progress
    ? `/stories/${story.slug}/chapters/${progress.chapterNumber}`
    : firstChapter
      ? `/stories/${story.slug}/chapters/${firstChapter.chapter_number}`
      : null;

  const primaryActionLabel = progress
    ? `Continue Reading (Chapter ${progress.chapterNumber})`
    : firstChapter
      ? `Start Reading (Chapter ${firstChapter.chapter_number})`
      : null;

  const progressPct = progress
    ? Math.min(100, Math.max(0, Math.round(progress.chapterProgress * 100)))
    : 0;

  return (
    <div className="space-y-10">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Back to Library</span>
        </Link>
      </div>

      <section
        aria-labelledby="story-title"
        className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:gap-8"
      >
        <div className="mx-auto w-44 md:mx-0 md:w-full">
          <StoryCover
            title={story.title}
            coverUrl={story.cover_url}
            genres={story.genres}
            priority
          />
        </div>

        <div className="space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <span>{formatCompletionStatus(story.completion_status)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {chapters.length} {chapters.length === 1 ? "Chapter" : "Chapters"}
              </span>
              <span aria-hidden="true">·</span>
              <span>{totalMinutes} min read</span>
              {story.published_at ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Published {formatShortDate(story.published_at)}</span>
                </>
              ) : null}
            </div>

            <h1
              id="story-title"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {story.title}
            </h1>
          </div>

          {story.genres.length > 0 || story.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {story.genres.map((genre) => (
                <span
                  key={`genre-${genre}`}
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--accent-text)]"
                >
                  {genre}
                </span>
              ))}
              {story.tags.map((tag) => (
                <span
                  key={`tag-${tag}`}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {story.synopsis ? (
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {story.synopsis}
            </p>
          ) : null}

          {progress ? (
            <div className="max-w-md rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <span>
                  Reading Chapter {progress.chapterNumber}: {progress.chapterTitle}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Chapter progress"
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]"
              >
                <div
                  className="h-full bg-[var(--accent-solid)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          ) : null}

          {primaryActionHref && primaryActionLabel ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={primaryActionHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--accent-solid)] px-6 py-2.5 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
              >
                {primaryActionLabel}
              </Link>

              {hasCompanion ? (
                <Link
                  href={`/stories/${story.slug}/guide`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <CompassIcon className="h-4 w-4" />
                  <span>Story Guide &amp; Map</span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="chapters-heading" className="space-y-4">
        <h2
          id="chapters-heading"
          className="font-serif text-2xl font-semibold text-[var(--text-primary)]"
        >
          Chapters
        </h2>

        {chapters.length === 0 ? (
          <EmptyState
            title="No chapters published yet"
            description="Chapters for this story will appear here once they are published."
            actionLabel="Return to Library"
            actionHref="/"
          />
        ) : (
          <ChapterList
            storySlug={story.slug}
            chapters={chapters}
            currentChapterId={progress?.chapterId}
          />
        )}
      </section>
    </div>
  );
}

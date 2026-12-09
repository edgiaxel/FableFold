"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SearchIcon } from "@/components/icons";
import { ContinueReadingHero } from "@/components/library/continue-reading-hero";
import { StoryCover } from "@/components/library/story-cover";
import { EmptyState } from "@/components/ui/empty-state";
import type { LibraryOverview, StorySummary } from "@/lib/data/stories";
import { estimateReadingMinutes } from "@/lib/reader/blocks";
import { cn, formatCompletionStatus, formatShortDate } from "@/lib/utils";

interface LibraryBrowserProps {
  overview: LibraryOverview;
}

const STATUS_FILTERS = [
  { value: "all", label: "All statuses" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "hiatus", label: "On hiatus" },
] as const;

function StoryCatalogItem({
  story,
  priorityCover = false,
}: {
  story: StorySummary;
  priorityCover?: boolean;
}) {
  const readingMinutes = estimateReadingMinutes(story.totalWordCount);

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--border-strong)]">
      <Link href={`/stories/${story.slug}`} className="group block">
        <div className="flex gap-4">
          <div className="w-20 shrink-0 sm:w-24">
            <StoryCover
              title={story.title}
              coverUrl={story.cover_url}
              genres={story.genres}
              priority={priorityCover}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-secondary)]">
              <span>{formatCompletionStatus(story.completion_status)}</span>
              {story.genres[0] ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--accent-text)]">{story.genres[0]}</span>
                </>
              ) : null}
            </div>

            <h3 className="font-serif text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
              {story.title}
            </h3>

            {story.synopsis ? (
              <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {story.synopsis}
              </p>
            ) : null}

            <p className="pt-1 text-xs text-[var(--text-muted)]">
              {story.chapterCount} {story.chapterCount === 1 ? "chapter" : "chapters"} ·{" "}
              {readingMinutes} min read
            </p>
          </div>
        </div>
      </Link>

      {story.progress ? (
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs">
          <span className="truncate font-medium text-[var(--text-secondary)]">
            Chapter {story.progress.chapterNumber} ({Math.round(story.progress.chapterProgress * 100)}%)
          </span>
          <Link
            href={`/stories/${story.slug}/chapters/${story.progress.chapterNumber}`}
            className="inline-flex min-h-[44px] shrink-0 items-center px-2 font-semibold text-[var(--accent-text)] hover:underline"
          >
            Resume
          </Link>
        </div>
      ) : null}
    </article>
  );
}

export function LibraryBrowser({ overview }: LibraryBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const hasActiveFilter =
    searchQuery.trim() !== "" || selectedGenre !== "all" || selectedStatus !== "all";

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return overview.allStories.filter((story) => {
      if (selectedStatus !== "all" && story.completion_status !== selectedStatus) {
        return false;
      }
      if (selectedGenre !== "all" && !story.genres.includes(selectedGenre)) {
        return false;
      }
      if (query) {
        const haystack = [story.title, story.synopsis, ...story.genres, ...story.tags]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [overview.allStories, searchQuery, selectedGenre, selectedStatus]);

  function clearFilters() {
    setSearchQuery("");
    setSelectedGenre("all");
    setSelectedStatus("all");
  }

  if (overview.allStories.length === 0) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            Personal Library
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Your shelf is ready for published stories.
          </p>
        </header>

        <EmptyState
          title="No published stories yet"
          description="Published stories stored in your Supabase library will appear here as soon as they are imported and marked published."
        />
      </div>
    );
  }

  const recentReadShelf = overview.recentlyRead.filter(
    (item) => item.id !== overview.continueReading?.id,
  );

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Personal Library
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {overview.allStories.length}{" "}
            {overview.allStories.length === 1 ? "story" : "stories"} available to read.
          </p>
        </div>
      </header>

      {overview.continueReading && !hasActiveFilter ? (
        <ContinueReadingHero story={overview.continueReading} />
      ) : null}

      {recentReadShelf.length > 0 && !hasActiveFilter ? (
        <section aria-labelledby="recently-read-heading" className="space-y-3">
          <h2
            id="recently-read-heading"
            className="font-serif text-xl font-semibold text-[var(--text-primary)]"
          >
            Recently Read
          </h2>
          <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            {recentReadShelf.slice(0, 4).map((story) => {
              const progress = story.progress;
              if (!progress) {
                return null;
              }
              return (
                <div
                  key={story.id}
                  className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/stories/${story.slug}`}
                      className="inline-flex min-h-[44px] items-center font-serif text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)]"
                    >
                      {story.title}
                    </Link>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Chapter {progress.chapterNumber}: {progress.chapterTitle} ·{" "}
                      {Math.round(progress.chapterProgress * 100)}% complete
                    </p>
                  </div>
                  <Link
                    href={`/stories/${story.slug}/chapters/${progress.chapterNumber}`}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
                  >
                    Continue
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {overview.recentlyAdded.length > 0 && !hasActiveFilter ? (
        <section aria-labelledby="recently-added-heading" className="space-y-3">
          <h2
            id="recently-added-heading"
            className="font-serif text-xl font-semibold text-[var(--text-primary)]"
          >
            Recently Added
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {overview.recentlyAdded.slice(0, 3).map((story, idx) => (
              <Link
                key={story.id}
                href={`/stories/${story.slug}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-semibold text-[var(--text-primary)]">
                    {story.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {story.genres[0] || "Story"} · Added{" "}
                    {formatShortDate(story.published_at ?? story.created_at)}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[var(--accent-text)]">
                  {idx === 0 && !overview.continueReading ? "Newest" : `${story.chapterCount} ch.`}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="all-stories-heading" className="space-y-4">
        <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="all-stories-heading"
              className="font-serif text-2xl font-semibold text-[var(--text-primary)]"
            >
              All Stories
            </h2>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <label htmlFor="library-search" className="sr-only">
                  Search stories by title, genre, or tag
                </label>
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  id="library-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search stories..."
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              <div>
                <label htmlFor="status-filter" className="sr-only">
                  Filter by completion status
                </label>
                <select
                  id="status-filter"
                  value={selectedStatus}
                  onChange={(event) => setSelectedStatus(event.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] sm:w-auto"
                >
                  {STATUS_FILTERS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {overview.availableGenres.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by genre">
              <button
                type="button"
                aria-pressed={selectedGenre === "all"}
                onClick={() => setSelectedGenre("all")}
                className={cn(
                  "min-h-[44px] rounded-md border px-3.5 text-sm font-medium transition-colors",
                  selectedGenre === "all"
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]",
                )}
              >
                All genres
              </button>
              {overview.availableGenres.map((genre) => {
                const active = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedGenre(genre)}
                    className={cn(
                      "min-h-[44px] rounded-md border px-3.5 text-sm font-medium transition-colors",
                      active
                        ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]",
                    )}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {filteredStories.length === 0 ? (
          <EmptyState
            title="No matching stories"
            description="No published stories matched your active search or filters."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStories.map((story, idx) => (
              <StoryCatalogItem
                key={story.id}
                story={story}
                priorityCover={!overview.continueReading && idx === 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

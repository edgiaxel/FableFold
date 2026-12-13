import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import {
  formatHourLabel,
  formatReadingDuration,
  type ReadingAnalyticsSummary,
} from "@/lib/reader/analytics";
import { formatShortDate } from "@/lib/utils";

interface ReadingStatsViewProps {
  summary: ReadingAnalyticsSummary;
}

export function ReadingStatsView({ summary }: ReadingStatsViewProps) {
  if (summary.totalActiveSeconds === 0 && summary.chaptersStarted === 0) {
    return (
      <EmptyState
        title="No reading activity recorded yet"
        description="Open a chapter and spend a few moments reading. Your active reading time, streaks, preferred hours, and pace will appear here."
        actionLabel="Browse Library"
        actionHref="/"
      />
    );
  }

  const maxDailySeconds = summary.dailySeries.reduce(
    (max, day) => Math.max(max, day.activeSeconds),
    0,
  );
  const firstDate = summary.dailySeries[0]?.date;
  const lastDate = summary.dailySeries[summary.dailySeries.length - 1]?.date;

  return (
    <div className="space-y-8">
      <section aria-label="Reading summary" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Time Read
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {formatReadingDuration(summary.totalActiveSeconds)}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Today {formatReadingDuration(summary.todaySeconds)} · 7d{" "}
            {formatReadingDuration(summary.last7DaysSeconds)}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Reading Habit
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {summary.currentStreakDays}{" "}
            <span className="font-sans text-base font-medium text-[var(--text-secondary)]">
              {summary.currentStreakDays === 1 ? "day" : "days"}
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Best streak {summary.longestStreakDays}d · {summary.activeDaysCount} active{" "}
            {summary.activeDaysCount === 1 ? "day" : "days"}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Chapters Finished
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {summary.chaptersCompleted}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            {summary.chaptersStarted} opened · ~{summary.estimatedWordsRead.toLocaleString()} words
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            {summary.estimatedWpm ? "Reading Pace" : "Sessions"}
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {summary.estimatedWpm ? `${summary.estimatedWpm} wpm` : summary.totalSessions}
          </p>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            {summary.totalSessions} {summary.totalSessions === 1 ? "session" : "sessions"} · avg{" "}
            {formatReadingDuration(summary.avgSessionSeconds)}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="daily-activity-heading"
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="daily-activity-heading"
              className="font-serif text-xl font-semibold text-[var(--text-primary)]"
            >
              Last 28 Days
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Active reading time per day (idle time paused automatically).
            </p>
          </div>
          <span className="text-xs font-medium text-[var(--text-muted)]">
            30d total: {formatReadingDuration(summary.last30DaysSeconds)}
          </span>
        </div>

        <div
          className="mt-5 flex h-28 items-end gap-1 sm:gap-1.5"
          role="img"
          aria-label="Daily active reading time over the last 28 days"
        >
          {summary.dailySeries.map((day) => {
            const heightPct =
              maxDailySeconds > 0 && day.activeSeconds > 0
                ? Math.max(8, Math.round((day.activeSeconds / maxDailySeconds) * 100))
                : 0;

            return (
              <div
                key={day.date}
                title={`${day.date}: ${formatReadingDuration(day.activeSeconds)}`}
                className="flex h-full flex-1 flex-col justify-end"
              >
                {heightPct > 0 ? (
                  <div
                    className="w-full rounded-t-sm bg-[var(--accent-solid)] transition-opacity hover:opacity-85"
                    style={{ height: `${heightPct}%` }}
                  />
                ) : (
                  <div className="h-[2px] w-full rounded-full bg-[var(--border-subtle)]" />
                )}
              </div>
            );
          })}
        </div>

        {firstDate && lastDate ? (
          <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>{formatShortDate(`${firstDate}T00:00:00Z`)}</span>
            <span>Today</span>
          </div>
        ) : null}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="time-of-day-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="time-of-day-heading"
              className="font-serif text-xl font-semibold text-[var(--text-primary)]"
            >
              When You Read
            </h2>
            {summary.peakHour !== null ? (
              <span className="text-xs font-medium text-[var(--accent-text)]">
                Peak: {formatHourLabel(summary.peakHour)}
              </span>
            ) : null}
          </div>

          <div className="mt-4 space-y-3.5">
            {summary.timeOfDay.map((bucket) => (
              <div key={bucket.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-primary)]">
                    {bucket.label}{" "}
                    <span className="font-normal text-[var(--text-muted)]">
                      ({bucket.hoursLabel})
                    </span>
                  </span>
                  <span className="font-medium text-[var(--text-secondary)]">
                    {formatReadingDuration(bucket.seconds)} · {bucket.percentage}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-solid)]"
                    style={{ width: `${bucket.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="top-genres-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
        >
          <h2
            id="top-genres-heading"
            className="font-serif text-xl font-semibold text-[var(--text-primary)]"
          >
            Genres Read Most
          </h2>

          {summary.topGenres.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              Genre distribution will appear once you spend time reading tagged stories.
            </p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {summary.topGenres.slice(0, 6).map((genre) => (
                <div key={genre.genre} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      {genre.genre}{" "}
                      <span className="font-normal text-[var(--text-muted)]">
                        ({genre.storyCount} {genre.storyCount === 1 ? "story" : "stories"})
                      </span>
                    </span>
                    <span className="font-medium text-[var(--text-secondary)]">
                      {formatReadingDuration(genre.activeSeconds)} · {genre.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-solid)]"
                      style={{ width: `${genre.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section
        aria-labelledby="top-stories-heading"
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      >
        <h2
          id="top-stories-heading"
          className="font-serif text-xl font-semibold text-[var(--text-primary)]"
        >
          Most-Read Stories
        </h2>

        {summary.topStories.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            No story reading time recorded yet.
          </p>
        ) : (
          <ol className="mt-4 divide-y divide-[var(--border-subtle)]">
            {summary.topStories.map((story) => (
              <li key={story.storyId}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="flex flex-col gap-1.5 py-3.5 transition-colors hover:bg-[var(--bg-surface)]/60 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-md sm:px-2"
                >
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base font-medium text-[var(--text-primary)] sm:text-lg">
                      {story.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {story.chaptersCompleted} / {story.totalChapters}{" "}
                      {story.totalChapters === 1 ? "chapter" : "chapters"} finished ·{" "}
                      {story.sessionsCount}{" "}
                      {story.sessionsCount === 1 ? "session" : "sessions"} · Last read{" "}
                      {formatShortDate(`${story.lastActiveDate}T00:00:00Z`)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[var(--accent-text)]">
                    {formatReadingDuration(story.activeSeconds)}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

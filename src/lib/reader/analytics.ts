export interface DailyActivityInput {
  storyId: string;
  activityDate: string; // YYYY-MM-DD
  activeSeconds: number;
  sessionsCount: number;
  hourlySeconds: number[];
}

export interface ChapterReadInput {
  storyId: string;
  chapterId: string;
  activeSeconds: number;
  maxProgress: number;
  completedAt: string | null;
  lastReadAt: string;
  wordCount: number;
}

export interface AnalyticsStoryMeta {
  id: string;
  title: string;
  slug: string;
  genres: string[];
  chapterCount: number;
  totalWordCount: number;
}

export interface DailyActivityBucket {
  date: string;
  activeSeconds: number;
  minutes: number;
}

export interface TimeOfDayBucket {
  key: "night" | "morning" | "afternoon" | "evening";
  label: string;
  hoursLabel: string;
  seconds: number;
  percentage: number;
}

export interface TopStoryMetric {
  storyId: string;
  title: string;
  slug: string;
  genres: string[];
  activeSeconds: number;
  sessionsCount: number;
  chaptersCompleted: number;
  totalChapters: number;
  lastActiveDate: string;
}

export interface TopGenreMetric {
  genre: string;
  activeSeconds: number;
  percentage: number;
  storyCount: number;
}

export interface ReadingAnalyticsSummary {
  totalActiveSeconds: number;
  todaySeconds: number;
  last7DaysSeconds: number;
  last30DaysSeconds: number;
  totalSessions: number;
  avgSessionSeconds: number;
  activeDaysCount: number;
  currentStreakDays: number;
  longestStreakDays: number;
  chaptersStarted: number;
  chaptersCompleted: number;
  estimatedWordsRead: number;
  estimatedWpm: number | null;
  peakHour: number | null;
  dailySeries: DailyActivityBucket[];
  timeOfDay: TimeOfDayBucket[];
  topStories: TopStoryMetric[];
  topGenres: TopGenreMetric[];
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value: string): boolean {
  if (!DATE_RE.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function addDaysIsoDate(isoDate: string, deltaDays: number): string {
  const base = new Date(`${isoDate}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + deltaDays);
  return base.toISOString().slice(0, 10);
}

export function formatReadingDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  if (safe < 60) {
    return safe === 0 ? "0m" : "<1m";
  }
  const totalMinutes = Math.round(safe / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) {
    return `${minutes}m`;
  }
  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
}

export function formatHourLabel(hour: number): string {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  if (normalized === 0) return "12 AM";
  if (normalized < 12) return `${normalized} AM`;
  if (normalized === 12) return "12 PM";
  return `${normalized - 12} PM`;
}

export function computeStreaks(
  activeDates: Iterable<string>,
  referenceDate: string,
): { currentStreakDays: number; longestStreakDays: number } {
  const dateSet = new Set(Array.from(activeDates).filter(isValidIsoDate));
  if (dateSet.size === 0) {
    return { currentStreakDays: 0, longestStreakDays: 0 };
  }

  const sorted = Array.from(dateSet).sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;

  for (const day of sorted) {
    if (prev && addDaysIsoDate(prev, 1) === day) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longest) {
      longest = run;
    }
    prev = day;
  }

  let current = 0;
  let cursor = dateSet.has(referenceDate)
    ? referenceDate
    : dateSet.has(addDaysIsoDate(referenceDate, -1))
      ? addDaysIsoDate(referenceDate, -1)
      : null;

  while (cursor && dateSet.has(cursor)) {
    current += 1;
    cursor = addDaysIsoDate(cursor, -1);
  }

  return { currentStreakDays: current, longestStreakDays: longest };
}

export function buildReadingAnalyticsSummary(params: {
  dailyRows: DailyActivityInput[];
  chapterReads: ChapterReadInput[];
  stories: AnalyticsStoryMeta[];
  todayDate: string;
  trailingDays?: number;
}): ReadingAnalyticsSummary {
  const { dailyRows, chapterReads, stories, todayDate } = params;
  const trailingDays = Math.max(7, Math.min(90, params.trailingDays ?? 28));
  const storyMap = new Map(stories.map((s) => [s.id, s]));

  let totalActiveSeconds = 0;
  let todaySeconds = 0;
  let last7DaysSeconds = 0;
  let last30DaysSeconds = 0;
  let totalSessions = 0;

  const sevenDaysAgo = addDaysIsoDate(todayDate, -6);
  const thirtyDaysAgo = addDaysIsoDate(todayDate, -29);

  const secondsByDate = new Map<string, number>();
  const hourlyTotals = new Array<number>(24).fill(0);
  const storyStats = new Map<
    string,
    { activeSeconds: number; sessionsCount: number; lastActiveDate: string }
  >();

  for (const row of dailyRows) {
    const secs = Math.max(0, Math.floor(row.activeSeconds));
    const sessions = Math.max(0, Math.floor(row.sessionsCount));
    totalActiveSeconds += secs;
    totalSessions += sessions;

    if (row.activityDate === todayDate) {
      todaySeconds += secs;
    }
    if (row.activityDate >= sevenDaysAgo && row.activityDate <= todayDate) {
      last7DaysSeconds += secs;
    }
    if (row.activityDate >= thirtyDaysAgo && row.activityDate <= todayDate) {
      last30DaysSeconds += secs;
    }

    if (secs > 0) {
      secondsByDate.set(
        row.activityDate,
        (secondsByDate.get(row.activityDate) ?? 0) + secs,
      );
    }

    for (let h = 0; h < 24; h += 1) {
      const hourVal = Number(row.hourlySeconds[h] ?? 0);
      if (Number.isFinite(hourVal) && hourVal > 0) {
        hourlyTotals[h] += Math.floor(hourVal);
      }
    }

    if (secs > 0 || sessions > 0) {
      const current = storyStats.get(row.storyId) ?? {
        activeSeconds: 0,
        sessionsCount: 0,
        lastActiveDate: row.activityDate,
      };
      current.activeSeconds += secs;
      current.sessionsCount += sessions;
      if (row.activityDate > current.lastActiveDate) {
        current.lastActiveDate = row.activityDate;
      }
      storyStats.set(row.storyId, current);
    }
  }

  const { currentStreakDays, longestStreakDays } = computeStreaks(
    secondsByDate.keys(),
    todayDate,
  );

  const dailySeries: DailyActivityBucket[] = [];
  for (let offset = trailingDays - 1; offset >= 0; offset -= 1) {
    const date = addDaysIsoDate(todayDate, -offset);
    const activeSeconds = secondsByDate.get(date) ?? 0;
    dailySeries.push({
      date,
      activeSeconds,
      minutes: Math.round(activeSeconds / 60),
    });
  }

  const totalHourlySeconds = hourlyTotals.reduce((sum, v) => sum + v, 0);
  let peakHour: number | null = null;
  let peakHourSeconds = 0;
  for (let h = 0; h < 24; h += 1) {
    if (hourlyTotals[h] > peakHourSeconds) {
      peakHourSeconds = hourlyTotals[h];
      peakHour = h;
    }
  }

  const sumHours = (hours: number[]) =>
    hours.reduce((sum, h) => sum + hourlyTotals[h], 0);
  const bucketDefs: Array<{
    key: TimeOfDayBucket["key"];
    label: string;
    hoursLabel: string;
    seconds: number;
  }> = [
    {
      key: "morning",
      label: "Morning",
      hoursLabel: "6 AM – 12 PM",
      seconds: sumHours([6, 7, 8, 9, 10, 11]),
    },
    {
      key: "afternoon",
      label: "Afternoon",
      hoursLabel: "12 PM – 5 PM",
      seconds: sumHours([12, 13, 14, 15, 16]),
    },
    {
      key: "evening",
      label: "Evening",
      hoursLabel: "5 PM – 10 PM",
      seconds: sumHours([17, 18, 19, 20, 21]),
    },
    {
      key: "night",
      label: "Late Night",
      hoursLabel: "10 PM – 6 AM",
      seconds: sumHours([22, 23, 0, 1, 2, 3, 4, 5]),
    },
  ];

  const timeOfDay: TimeOfDayBucket[] = bucketDefs.map((bucket) => ({
    ...bucket,
    percentage:
      totalHourlySeconds > 0
        ? Math.round((bucket.seconds / totalHourlySeconds) * 100)
        : 0,
  }));

  let chaptersStarted = 0;
  let chaptersCompleted = 0;
  let estimatedWordsRead = 0;
  let paceWords = 0;
  let paceSeconds = 0;
  const completedByStory = new Map<string, number>();

  for (const read of chapterReads) {
    chaptersStarted += 1;
    const progress = Math.min(1, Math.max(0, read.maxProgress));
    const wordCount = Math.max(0, read.wordCount);
    estimatedWordsRead += Math.round(wordCount * progress);

    if (read.completedAt || progress >= 0.9) {
      chaptersCompleted += 1;
      completedByStory.set(
        read.storyId,
        (completedByStory.get(read.storyId) ?? 0) + 1,
      );
      if (read.activeSeconds >= 15 && wordCount > 0) {
        paceWords += wordCount;
        paceSeconds += read.activeSeconds;
      }
    }
  }

  let estimatedWpm: number | null = null;
  if (paceSeconds >= 30 && paceWords > 0) {
    const rawWpm = Math.round(paceWords / (paceSeconds / 60));
    if (rawWpm >= 40 && rawWpm <= 1000) {
      estimatedWpm = rawWpm;
    }
  }

  const topStories: TopStoryMetric[] = Array.from(storyStats.entries())
    .map(([storyId, stat]) => {
      const meta = storyMap.get(storyId);
      if (!meta) {
        return null;
      }
      return {
        storyId,
        title: meta.title,
        slug: meta.slug,
        genres: meta.genres,
        activeSeconds: stat.activeSeconds,
        sessionsCount: stat.sessionsCount,
        chaptersCompleted: completedByStory.get(storyId) ?? 0,
        totalChapters: meta.chapterCount,
        lastActiveDate: stat.lastActiveDate,
      };
    })
    .filter((item): item is TopStoryMetric => item !== null)
    .sort((a, b) => b.activeSeconds - a.activeSeconds);

  const genreTotals = new Map<string, { seconds: number; stories: Set<string> }>();
  for (const storyMetric of topStories) {
    if (storyMetric.activeSeconds <= 0) {
      continue;
    }
    for (const rawGenre of storyMetric.genres) {
      const genre = rawGenre.trim();
      if (!genre) {
        continue;
      }
      const entry = genreTotals.get(genre) ?? { seconds: 0, stories: new Set<string>() };
      entry.seconds += storyMetric.activeSeconds;
      entry.stories.add(storyMetric.storyId);
      genreTotals.set(genre, entry);
    }
  }

  const totalGenreSeconds = Array.from(genreTotals.values()).reduce(
    (sum, g) => sum + g.seconds,
    0,
  );
  const topGenres: TopGenreMetric[] = Array.from(genreTotals.entries())
    .map(([genre, entry]) => ({
      genre,
      activeSeconds: entry.seconds,
      percentage:
        totalGenreSeconds > 0
          ? Math.round((entry.seconds / totalGenreSeconds) * 100)
          : 0,
      storyCount: entry.stories.size,
    }))
    .sort((a, b) => b.activeSeconds - a.activeSeconds);

  return {
    totalActiveSeconds,
    todaySeconds,
    last7DaysSeconds,
    last30DaysSeconds,
    totalSessions,
    avgSessionSeconds:
      totalSessions > 0 ? Math.round(totalActiveSeconds / totalSessions) : 0,
    activeDaysCount: secondsByDate.size,
    currentStreakDays,
    longestStreakDays,
    chaptersStarted,
    chaptersCompleted,
    estimatedWordsRead,
    estimatedWpm,
    peakHour,
    dailySeries,
    timeOfDay,
    topStories,
    topGenres,
  };
}

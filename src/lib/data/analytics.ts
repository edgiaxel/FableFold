import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import {
  addDaysIsoDate,
  buildReadingAnalyticsSummary,
  isValidIsoDate,
  type AnalyticsStoryMeta,
  type ChapterReadInput,
  type DailyActivityInput,
  type ReadingAnalyticsSummary,
} from "@/lib/reader/analytics";
import { clamp01 } from "@/lib/reader/position";

export interface RecordReadingActivityInput {
  storyId: string;
  chapterId: string;
  activityDate?: string;
  hour: number;
  seconds: number;
  sessionInc?: number;
  chapterProgress: number;
}

export async function recordReadingActivity(
  supabase: SupabaseClient<Database>,
  input: RecordReadingActivityInput,
): Promise<void> {
  const safeSeconds = Math.min(300, Math.max(0, Math.floor(input.seconds)));
  const safeHour = Math.min(23, Math.max(0, Math.floor(input.hour)));
  const safeSessionInc = input.sessionInc && input.sessionInc > 0 ? 1 : 0;
  const safeProgress = clamp01(input.chapterProgress);
  const safeDate =
    input.activityDate && isValidIsoDate(input.activityDate)
      ? input.activityDate
      : new Date().toISOString().slice(0, 10);

  if (safeSeconds === 0 && safeSessionInc === 0 && safeProgress === 0) {
    return;
  }

  const { error } = await supabase.rpc("record_reading_activity", {
    p_story_id: input.storyId,
    p_chapter_id: input.chapterId,
    p_activity_date: safeDate,
    p_hour: safeHour,
    p_seconds: safeSeconds,
    p_session_inc: safeSessionInc,
    p_chapter_progress: safeProgress,
  });

  if (error) {
    throw new Error(`Failed to record reading activity: ${error.message}`);
  }
}

export async function getReadingAnalyticsSummary(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<ReadingAnalyticsSummary> {
  const [dailyRes, chapterReadsRes, storiesRes, chaptersRes] = await Promise.all([
    supabase
      .from("reading_activity_daily")
      .select("story_id, activity_date, active_seconds, sessions_count, hourly_seconds")
      .eq("user_id", userId)
      .order("activity_date", { ascending: false }),
    supabase
      .from("chapter_reads")
      .select("story_id, chapter_id, active_seconds, max_progress, completed_at, last_read_at")
      .eq("user_id", userId),
    supabase
      .from("stories")
      .select("id, title, slug, genres")
      .eq("publication_status", "published"),
    supabase
      .from("chapters")
      .select("id, story_id, word_count")
      .not("published_at", "is", null),
  ]);

  if (dailyRes.error) {
    throw new Error(`Failed to load daily reading activity: ${dailyRes.error.message}`);
  }
  if (chapterReadsRes.error) {
    throw new Error(`Failed to load chapter read stats: ${chapterReadsRes.error.message}`);
  }
  if (storiesRes.error) {
    throw new Error(`Failed to load stories for analytics: ${storiesRes.error.message}`);
  }
  if (chaptersRes.error) {
    throw new Error(`Failed to load chapters for analytics: ${chaptersRes.error.message}`);
  }

  const chapterWordMap = new Map<string, number>();
  const storyChaptersCount = new Map<string, number>();
  const storyWordsCount = new Map<string, number>();

  for (const ch of chaptersRes.data ?? []) {
    const words = ch.word_count || 0;
    chapterWordMap.set(ch.id, words);
    storyChaptersCount.set(ch.story_id, (storyChaptersCount.get(ch.story_id) ?? 0) + 1);
    storyWordsCount.set(ch.story_id, (storyWordsCount.get(ch.story_id) ?? 0) + words);
  }

  const stories: AnalyticsStoryMeta[] = (storiesRes.data ?? []).map((story) => ({
    id: story.id,
    title: story.title,
    slug: story.slug,
    genres: story.genres ?? [],
    chapterCount: storyChaptersCount.get(story.id) ?? 0,
    totalWordCount: storyWordsCount.get(story.id) ?? 0,
  }));

  const dailyRows: DailyActivityInput[] = (dailyRes.data ?? []).map((row) => ({
    storyId: row.story_id,
    activityDate: row.activity_date,
    activeSeconds: row.active_seconds,
    sessionsCount: row.sessions_count,
    hourlySeconds: Array.isArray(row.hourly_seconds) ? row.hourly_seconds : [],
  }));

  const chapterReads: ChapterReadInput[] = (chapterReadsRes.data ?? []).map((row) => ({
    storyId: row.story_id,
    chapterId: row.chapter_id,
    activeSeconds: row.active_seconds,
    maxProgress: Number(row.max_progress),
    completedAt: row.completed_at,
    lastReadAt: row.last_read_at,
    wordCount: chapterWordMap.get(row.chapter_id) ?? 0,
  }));

  const utcToday = new Date().toISOString().slice(0, 10);
  const utcTomorrow = addDaysIsoDate(utcToday, 1);
  const latestActivityDate = dailyRows[0]?.activityDate;
  const todayDate = latestActivityDate === utcTomorrow ? utcTomorrow : utcToday;

  return buildReadingAnalyticsSummary({
    dailyRows,
    chapterReads,
    stories,
    todayDate,
  });
}

import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { StoryProgressSummary } from "@/lib/data/progress";
import type { BookmarkRow, ChapterRow, Database, Json, StoryRow } from "@/lib/types/database";

export type { StoryProgressSummary };

export interface ChapterSummary {
  id: string;
  story_id: string;
  chapter_number: number;
  title: string;
  word_count: number;
  published_at: string | null;
}

export interface StorySummary {
  id: string;
  title: string;
  slug: string;
  synopsis: string;
  cover_url: string | null;
  genres: string[];
  tags: string[];
  completion_status: string;
  published_at: string | null;
  created_at: string;
  chapterCount: number;
  totalWordCount: number;
  firstChapterNumber: number | null;
  progress: StoryProgressSummary | null;
}

export interface LibraryOverview {
  continueReading: StorySummary | null;
  recentlyRead: StorySummary[];
  recentlyAdded: StorySummary[];
  allStories: StorySummary[];
  availableGenres: string[];
}

export interface StoryDetailsData {
  story: StoryRow;
  chapters: ChapterSummary[];
  totalWordCount: number;
  progress: StoryProgressSummary | null;
  hasCompanion: boolean;
}

export interface StoryGuidePageData {
  story: StoryRow;
  chapters: ChapterSummary[];
  progress: StoryProgressSummary | null;
  rawCompanionData: Json | null;
}

export interface ChapterReadingData {
  story: StoryRow;
  chapter: ChapterRow;
  chapters: ChapterSummary[];
  previousChapterNumber: number | null;
  nextChapterNumber: number | null;
  savedProgress: {
    chapterId: string;
    blockIndex: number;
    positionOffset: number;
    chapterProgress: number;
  } | null;
  storyProgress: StoryProgressSummary | null;
  chapterBookmarks: Pick<
    BookmarkRow,
    "id" | "block_index" | "position_offset" | "excerpt" | "note" | "created_at"
  >[];
  rawCompanionData: Json | null;
}

export async function getLibraryOverview(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<LibraryOverview> {
  const [storiesRes, chaptersRes, progressRes] = await Promise.all([
    supabase
      .from("stories")
      .select(
        "id, title, slug, synopsis, cover_url, genres, tags, publication_status, completion_status, created_at, published_at, updated_at",
      )
      .eq("publication_status", "published")
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("chapters")
      .select("id, story_id, chapter_number, title, word_count, published_at")
      .not("published_at", "is", null)
      .order("chapter_number", { ascending: true }),
    supabase
      .from("reading_progress")
      .select("story_id, chapter_id, block_index, position_offset, chapter_progress, updated_at")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false }),
  ]);

  if (storiesRes.error) {
    throw new Error(`Failed to load stories: ${storiesRes.error.message}`);
  }
  if (chaptersRes.error) {
    throw new Error(`Failed to load chapters: ${chaptersRes.error.message}`);
  }
  if (progressRes.error) {
    throw new Error(`Failed to load reading progress: ${progressRes.error.message}`);
  }

  const chaptersByStory = new Map<string, ChapterSummary[]>();
  const chapterById = new Map<string, ChapterSummary>();

  for (const ch of chaptersRes.data ?? []) {
    chapterById.set(ch.id, ch);
    const list = chaptersByStory.get(ch.story_id) ?? [];
    list.push(ch);
    chaptersByStory.set(ch.story_id, list);
  }

  const progressByStory = new Map<string, StoryProgressSummary>();
  for (const prog of progressRes.data ?? []) {
    const ch = chapterById.get(prog.chapter_id);
    if (!ch) {
      continue;
    }
    progressByStory.set(prog.story_id, {
      chapterId: prog.chapter_id,
      chapterNumber: ch.chapter_number,
      chapterTitle: ch.title,
      blockIndex: prog.block_index,
      positionOffset: Number(prog.position_offset),
      chapterProgress: Number(prog.chapter_progress),
      updatedAt: prog.updated_at,
    });
  }

  const genreSet = new Set<string>();
  const allStories: StorySummary[] = (storiesRes.data ?? []).map((story) => {
    const storyChapters = chaptersByStory.get(story.id) ?? [];
    const totalWordCount = storyChapters.reduce((sum, ch) => sum + (ch.word_count || 0), 0);
    for (const genre of story.genres ?? []) {
      if (genre.trim()) {
        genreSet.add(genre.trim());
      }
    }

    return {
      id: story.id,
      title: story.title,
      slug: story.slug,
      synopsis: story.synopsis,
      cover_url: story.cover_url,
      genres: story.genres ?? [],
      tags: story.tags ?? [],
      completion_status: story.completion_status,
      published_at: story.published_at,
      created_at: story.created_at,
      chapterCount: storyChapters.length,
      totalWordCount,
      firstChapterNumber: storyChapters[0]?.chapter_number ?? null,
      progress: progressByStory.get(story.id) ?? null,
    };
  });

  const storyMap = new Map(allStories.map((s) => [s.id, s]));
  const recentlyRead: StorySummary[] = [];

  for (const prog of progressRes.data ?? []) {
    const story = storyMap.get(prog.story_id);
    if (story && story.progress && story.chapterCount > 0) {
      recentlyRead.push(story);
    }
  }

  const continueReading = recentlyRead[0] ?? null;
  const recentlyAdded = allStories.slice(0, 6);
  const availableGenres = Array.from(genreSet).sort((a, b) => a.localeCompare(b));

  return {
    continueReading,
    recentlyRead,
    recentlyAdded,
    allStories,
    availableGenres,
  };
}

export const getStoryBySlug = cache(async function getStoryBySlug(
  supabase: SupabaseClient<Database>,
  slug: string,
  userId: string,
): Promise<StoryDetailsData | null> {
  const { data: story, error: storyError } = await supabase
    .from("stories")
    .select("*")
    .eq("slug", slug)
    .eq("publication_status", "published")
    .maybeSingle();

  if (storyError) {
    throw new Error(`Failed to load story: ${storyError.message}`);
  }
  if (!story) {
    return null;
  }

  const [chaptersRes, progressRes, companionRes] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, story_id, chapter_number, title, word_count, published_at")
      .eq("story_id", story.id)
      .not("published_at", "is", null)
      .order("chapter_number", { ascending: true }),
    supabase
      .from("reading_progress")
      .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
      .eq("user_id", userId)
      .eq("story_id", story.id)
      .maybeSingle(),
    supabase
      .from("story_companions")
      .select("story_id")
      .eq("story_id", story.id)
      .maybeSingle(),
  ]);

  if (chaptersRes.error) {
    throw new Error(`Failed to load chapters: ${chaptersRes.error.message}`);
  }
  if (progressRes.error) {
    throw new Error(`Failed to load progress: ${progressRes.error.message}`);
  }

  const chapters = chaptersRes.data ?? [];
  const totalWordCount = chapters.reduce((sum, ch) => sum + (ch.word_count || 0), 0);

  let progress: StoryProgressSummary | null = null;
  if (progressRes.data) {
    const matched = chapters.find((ch) => ch.id === progressRes.data?.chapter_id);
    if (matched) {
      progress = {
        chapterId: matched.id,
        chapterNumber: matched.chapter_number,
        chapterTitle: matched.title,
        blockIndex: progressRes.data.block_index,
        positionOffset: Number(progressRes.data.position_offset),
        chapterProgress: Number(progressRes.data.chapter_progress),
        updatedAt: progressRes.data.updated_at,
      };
    }
  }

  return {
    story,
    chapters,
    totalWordCount,
    progress,
    hasCompanion: Boolean(!companionRes.error && companionRes.data),
  };
});

export const getStoryGuideData = cache(async function getStoryGuideData(
  supabase: SupabaseClient<Database>,
  slug: string,
  userId: string,
): Promise<StoryGuidePageData | null> {
  const { data: story, error: storyError } = await supabase
    .from("stories")
    .select("*")
    .eq("slug", slug)
    .eq("publication_status", "published")
    .maybeSingle();

  if (storyError) {
    throw new Error(`Failed to load story: ${storyError.message}`);
  }
  if (!story) {
    return null;
  }

  const [chaptersRes, progressRes, companionRes] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, story_id, chapter_number, title, word_count, published_at")
      .eq("story_id", story.id)
      .not("published_at", "is", null)
      .order("chapter_number", { ascending: true }),
    supabase
      .from("reading_progress")
      .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
      .eq("user_id", userId)
      .eq("story_id", story.id)
      .maybeSingle(),
    supabase
      .from("story_companions")
      .select("data")
      .eq("story_id", story.id)
      .maybeSingle(),
  ]);

  if (chaptersRes.error) {
    throw new Error(`Failed to load chapters: ${chaptersRes.error.message}`);
  }
  if (progressRes.error) {
    throw new Error(`Failed to load progress: ${progressRes.error.message}`);
  }

  const chapters = chaptersRes.data ?? [];
  let progress: StoryProgressSummary | null = null;
  if (progressRes.data) {
    const matched = chapters.find((ch) => ch.id === progressRes.data?.chapter_id);
    if (matched) {
      progress = {
        chapterId: matched.id,
        chapterNumber: matched.chapter_number,
        chapterTitle: matched.title,
        blockIndex: progressRes.data.block_index,
        positionOffset: Number(progressRes.data.position_offset),
        chapterProgress: Number(progressRes.data.chapter_progress),
        updatedAt: progressRes.data.updated_at,
      };
    }
  }

  return {
    story,
    chapters,
    progress,
    rawCompanionData: companionRes.error ? null : (companionRes.data?.data ?? null),
  };
});

export const getChapterForReading = cache(async function getChapterForReading(
  supabase: SupabaseClient<Database>,
  slug: string,
  chapterNumber: number,
  userId: string,
): Promise<ChapterReadingData | null> {
  if (!Number.isInteger(chapterNumber) || chapterNumber < 1) {
    return null;
  }

  const { data: story, error: storyError } = await supabase
    .from("stories")
    .select("*")
    .eq("slug", slug)
    .eq("publication_status", "published")
    .maybeSingle();

  if (storyError) {
    throw new Error(`Failed to load story: ${storyError.message}`);
  }
  if (!story) {
    return null;
  }

  const [chaptersRes, currentChapterRes, progressRes, companionRes, bookmarksRes] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, story_id, chapter_number, title, word_count, published_at")
      .eq("story_id", story.id)
      .not("published_at", "is", null)
      .order("chapter_number", { ascending: true }),
    supabase
      .from("chapters")
      .select("*")
      .eq("story_id", story.id)
      .eq("chapter_number", chapterNumber)
      .not("published_at", "is", null)
      .maybeSingle(),
    supabase
      .from("reading_progress")
      .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
      .eq("user_id", userId)
      .eq("story_id", story.id)
      .maybeSingle(),
    supabase
      .from("story_companions")
      .select("data")
      .eq("story_id", story.id)
      .maybeSingle(),
    supabase
      .from("bookmarks")
      .select("id, chapter_id, block_index, position_offset, excerpt, note, created_at")
      .eq("user_id", userId)
      .eq("story_id", story.id)
      .order("created_at", { ascending: false }),
  ]);

  if (chaptersRes.error) {
    throw new Error(`Failed to load chapter list: ${chaptersRes.error.message}`);
  }
  if (currentChapterRes.error) {
    throw new Error(`Failed to load chapter: ${currentChapterRes.error.message}`);
  }
  if (progressRes.error) {
    throw new Error(`Failed to load reading progress: ${progressRes.error.message}`);
  }
  if (bookmarksRes.error) {
    throw new Error(`Failed to load chapter bookmarks: ${bookmarksRes.error.message}`);
  }

  const chapter = currentChapterRes.data;
  if (!chapter) {
    return null;
  }

  const chapters = chaptersRes.data ?? [];
  const currentIdx = chapters.findIndex((c) => c.id === chapter.id);
  const previousChapterNumber =
    currentIdx > 0 ? chapters[currentIdx - 1].chapter_number : null;
  const nextChapterNumber =
    currentIdx >= 0 && currentIdx < chapters.length - 1
      ? chapters[currentIdx + 1].chapter_number
      : null;

  const chapterBookmarks = (bookmarksRes.data ?? [])
    .filter((b) => b.chapter_id === chapter.id)
    .map(({ id, block_index, position_offset, excerpt, note, created_at }) => ({
      id,
      block_index,
      position_offset,
      excerpt,
      note,
      created_at,
    }));

  const matchedProgressChapter = progressRes.data
    ? chapters.find((c) => c.id === progressRes.data?.chapter_id) ?? null
    : null;

  const storyProgress: StoryProgressSummary | null =
    progressRes.data && matchedProgressChapter
      ? {
          chapterId: progressRes.data.chapter_id,
          chapterNumber: matchedProgressChapter.chapter_number,
          chapterTitle: matchedProgressChapter.title,
          blockIndex: progressRes.data.block_index,
          positionOffset: Number(progressRes.data.position_offset),
          chapterProgress: Number(progressRes.data.chapter_progress),
          updatedAt: progressRes.data.updated_at,
        }
      : null;

  return {
    story,
    chapter,
    chapters,
    previousChapterNumber,
    nextChapterNumber,
    savedProgress:
      storyProgress && storyProgress.chapterId === chapter.id
        ? {
            chapterId: storyProgress.chapterId,
            blockIndex: storyProgress.blockIndex,
            positionOffset: storyProgress.positionOffset,
            chapterProgress: storyProgress.chapterProgress,
          }
        : null,
    storyProgress,
    chapterBookmarks,
    rawCompanionData: companionRes.error ? null : (companionRes.data?.data ?? null),
  };
});

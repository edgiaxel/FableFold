import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import {
  clamp01,
  evaluateProgressUpdate,
  type ProgressSaveDecision,
} from "@/lib/reader/position";

export interface StoryProgressSummary {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  blockIndex: number;
  positionOffset: number;
  chapterProgress: number;
  updatedAt: string;
}

export interface UpsertProgressInput {
  storyId: string;
  chapterId: string;
  blockIndex: number;
  positionOffset: number;
  chapterProgress: number;
  force?: boolean;
}

export interface UpsertProgressResult {
  updated: boolean;
  reason: ProgressSaveDecision["reason"];
  progress: StoryProgressSummary | null;
}

interface ChapterOrderRow {
  id: string;
  chapter_number: number;
  title: string;
}

interface ProgressRowShape {
  chapter_id: string;
  block_index: number;
  position_offset: number;
  chapter_progress: number;
  updated_at: string;
}

function toStoryProgressSummary(
  row: ProgressRowShape,
  chapter: ChapterOrderRow,
): StoryProgressSummary {
  return {
    chapterId: row.chapter_id,
    chapterNumber: chapter.chapter_number,
    chapterTitle: chapter.title,
    blockIndex: row.block_index,
    positionOffset: Number(row.position_offset),
    chapterProgress: Number(row.chapter_progress),
    updatedAt: row.updated_at,
  };
}

export async function getReadingProgressForStory(
  supabase: SupabaseClient<Database>,
  userId: string,
  storyId: string,
): Promise<StoryProgressSummary | null> {
  const { data: progressRow, error: progressError } = await supabase
    .from("reading_progress")
    .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
    .eq("user_id", userId)
    .eq("story_id", storyId)
    .maybeSingle();

  if (progressError) {
    throw new Error(`Failed to load reading progress: ${progressError.message}`);
  }
  if (!progressRow) {
    return null;
  }

  const { data: chapter, error: chapterError } = await supabase
    .from("chapters")
    .select("id, chapter_number, title")
    .eq("id", progressRow.chapter_id)
    .eq("story_id", storyId)
    .not("published_at", "is", null)
    .maybeSingle();

  if (chapterError) {
    throw new Error(`Failed to load chapter metadata: ${chapterError.message}`);
  }
  if (!chapter) {
    return null;
  }

  return toStoryProgressSummary(progressRow, chapter);
}

export async function upsertReadingProgress(
  supabase: SupabaseClient<Database>,
  userId: string,
  input: UpsertProgressInput,
): Promise<UpsertProgressResult> {
  const safeBlockIndex = Math.max(0, Math.floor(input.blockIndex));
  const safeOffset = clamp01(input.positionOffset);
  const safeProgress = clamp01(input.chapterProgress);

  const [chaptersRes, existingRes] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, chapter_number, title")
      .eq("story_id", input.storyId)
      .not("published_at", "is", null)
      .order("chapter_number", { ascending: true }),
    supabase
      .from("reading_progress")
      .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
      .eq("user_id", userId)
      .eq("story_id", input.storyId)
      .maybeSingle(),
  ]);

  if (chaptersRes.error) {
    throw new Error(`Failed to load chapters for progress check: ${chaptersRes.error.message}`);
  }
  if (existingRes.error) {
    throw new Error(`Failed to load current reading progress: ${existingRes.error.message}`);
  }

  const chapters = chaptersRes.data ?? [];
  const incomingIndex = chapters.findIndex((c) => c.id === input.chapterId);
  if (incomingIndex < 0) {
    throw new Error("Target chapter was not found or is not published.");
  }

  const incomingChapter = chapters[incomingIndex];
  const existingRow = existingRes.data;
  const savedIndex = existingRow
    ? chapters.findIndex((c) => c.id === existingRow.chapter_id)
    : -1;

  const existingSummary =
    existingRow && savedIndex >= 0
      ? toStoryProgressSummary(existingRow, chapters[savedIndex])
      : null;

  const decision = evaluateProgressUpdate(
    existingRow && savedIndex >= 0
      ? {
          chapterIndex: savedIndex,
          blockIndex: existingRow.block_index,
          positionOffset: Number(existingRow.position_offset),
          chapterProgress: Number(existingRow.chapter_progress),
        }
      : null,
    {
      chapterIndex: incomingIndex,
      blockIndex: safeBlockIndex,
      positionOffset: safeOffset,
      chapterProgress: safeProgress,
    },
    { force: input.force },
  );

  if (!decision.allowed) {
    return {
      updated: false,
      reason: decision.reason,
      progress: existingSummary,
    };
  }

  const { data, error } = await supabase
    .from("reading_progress")
    .upsert(
      {
        user_id: userId,
        story_id: input.storyId,
        chapter_id: input.chapterId,
        block_index: safeBlockIndex,
        position_offset: safeOffset,
        chapter_progress: safeProgress,
      },
      { onConflict: "user_id,story_id" },
    )
    .select("chapter_id, block_index, position_offset, chapter_progress, updated_at")
    .single();

  if (error) {
    throw new Error(`Failed to save reading progress: ${error.message}`);
  }

  return {
    updated: true,
    reason: decision.reason,
    progress: toStoryProgressSummary(data, incomingChapter),
  };
}

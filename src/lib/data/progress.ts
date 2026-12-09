import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import { clamp01 } from "@/lib/reader/position";

export interface UpsertProgressInput {
  storyId: string;
  chapterId: string;
  blockIndex: number;
  positionOffset: number;
  chapterProgress: number;
}

export async function upsertReadingProgress(
  supabase: SupabaseClient<Database>,
  userId: string,
  input: UpsertProgressInput,
) {
  const safeBlockIndex = Math.max(0, Math.floor(input.blockIndex));
  const safeOffset = clamp01(input.positionOffset);
  const safeProgress = clamp01(input.chapterProgress);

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
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to save reading progress: ${error.message}`);
  }

  return data;
}

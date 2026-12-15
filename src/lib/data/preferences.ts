import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import {
  DEFAULT_READER_PREFERENCES,
  parseReaderPreferences,
  type ReaderPreferences,
} from "@/lib/reader/preferences";

export async function getUserPreferences(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<ReaderPreferences> {
  const { data, error } = await supabase
    .from("reader_preferences")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load preferences: ${error.message}`);
  }

  if (!data) {
    return { ...DEFAULT_READER_PREFERENCES };
  }

  return parseReaderPreferences(data);
}

export async function upsertUserPreferences(
  supabase: SupabaseClient<Database>,
  userId: string,
  input: unknown,
): Promise<ReaderPreferences> {
  const validated = parseReaderPreferences(input);

  const { data, error } = await supabase
    .from("reader_preferences")
    .upsert(
      {
        user_id: userId,
        theme: validated.theme,
        font_family: validated.fontFamily,
        font_size: validated.fontSize,
        font_weight: validated.fontWeight,
        line_height: validated.lineHeight,
        letter_spacing: validated.letterSpacing,
        text_align: validated.textAlign,
        reading_width: validated.readingWidth,
        reading_mode: validated.readingMode,
        page_style: validated.pageStyle,
        atmosphere_intensity: validated.atmosphereIntensity,
        auto_scroll_wpm: validated.autoScrollWpm,
        auto_scroll_adaptive: validated.autoScrollAdaptive,
        auto_open_summary: validated.autoOpenSummary,
        auto_advance_chapter: validated.autoAdvanceChapter,
      },
      { onConflict: "user_id" },
    )
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to save preferences: ${error.message}`);
  }

  return parseReaderPreferences(data);
}

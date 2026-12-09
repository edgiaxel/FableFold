import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import { clamp01 } from "@/lib/reader/position";

export interface BookmarkWithContext {
  id: string;
  storyId: string;
  storyTitle: string;
  storySlug: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  blockIndex: number;
  positionOffset: number;
  excerpt: string;
  note: string | null;
  createdAt: string;
}

export interface CreateBookmarkInput {
  storyId: string;
  chapterId: string;
  blockIndex: number;
  positionOffset: number;
  excerpt: string;
  note?: string | null;
}

export async function getUserBookmarks(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<BookmarkWithContext[]> {
  const { data: rows, error } = await supabase
    .from("bookmarks")
    .select("id, story_id, chapter_id, block_index, position_offset, excerpt, note, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load bookmarks: ${error.message}`);
  }

  if (!rows || rows.length === 0) {
    return [];
  }

  const storyIds = Array.from(new Set(rows.map((r) => r.story_id)));
  const chapterIds = Array.from(new Set(rows.map((r) => r.chapter_id)));

  const [storiesRes, chaptersRes] = await Promise.all([
    supabase.from("stories").select("id, title, slug").in("id", storyIds),
    supabase.from("chapters").select("id, chapter_number, title").in("id", chapterIds),
  ]);

  if (storiesRes.error) {
    throw new Error(`Failed to load bookmark stories: ${storiesRes.error.message}`);
  }
  if (chaptersRes.error) {
    throw new Error(`Failed to load bookmark chapters: ${chaptersRes.error.message}`);
  }

  const storyMap = new Map((storiesRes.data ?? []).map((s) => [s.id, s]));
  const chapterMap = new Map((chaptersRes.data ?? []).map((c) => [c.id, c]));

  const bookmarks: BookmarkWithContext[] = [];
  for (const row of rows) {
    const story = storyMap.get(row.story_id);
    const chapter = chapterMap.get(row.chapter_id);
    if (!story || !chapter) {
      continue;
    }

    bookmarks.push({
      id: row.id,
      storyId: row.story_id,
      storyTitle: story.title,
      storySlug: story.slug,
      chapterId: row.chapter_id,
      chapterNumber: chapter.chapter_number,
      chapterTitle: chapter.title,
      blockIndex: row.block_index,
      positionOffset: Number(row.position_offset),
      excerpt: row.excerpt,
      note: row.note,
      createdAt: row.created_at,
    });
  }

  return bookmarks;
}

export async function createBookmark(
  supabase: SupabaseClient<Database>,
  userId: string,
  input: CreateBookmarkInput,
) {
  const safeNote = input.note ? input.note.trim().slice(0, 600) : null;
  const safeExcerpt = input.excerpt.trim().slice(0, 260);

  const { data, error } = await supabase
    .from("bookmarks")
    .insert({
      user_id: userId,
      story_id: input.storyId,
      chapter_id: input.chapterId,
      block_index: Math.max(0, Math.floor(input.blockIndex)),
      position_offset: clamp01(input.positionOffset),
      excerpt: safeExcerpt,
      note: safeNote || null,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create bookmark: ${error.message}`);
  }

  return data;
}

export async function updateBookmarkNote(
  supabase: SupabaseClient<Database>,
  userId: string,
  bookmarkId: string,
  note: string | null,
) {
  const safeNote = note ? note.trim().slice(0, 600) : null;

  const { data, error } = await supabase
    .from("bookmarks")
    .update({ note: safeNote || null })
    .eq("id", bookmarkId)
    .eq("user_id", userId)
    .select()
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to update bookmark: ${error.message}`);
  }

  return data;
}

export async function deleteBookmark(
  supabase: SupabaseClient<Database>,
  userId: string,
  bookmarkId: string,
) {
  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", bookmarkId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Failed to delete bookmark: ${error.message}`);
  }
}

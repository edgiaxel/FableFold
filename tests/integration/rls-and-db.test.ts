import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Database } from "@/lib/types/database";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

const shouldRun = Boolean(SUPABASE_URL && PUBLISHABLE_KEY && SECRET_KEY);

describe.skipIf(!shouldRun)("Supabase RLS and database integration", () => {
  let adminClient: SupabaseClient<Database>;
  let anonClient: SupabaseClient<Database>;
  let userAClient: SupabaseClient<Database>;
  let userBClient: SupabaseClient<Database>;

  let userAId = "";
  let userBId = "";
  let publishedStoryId = "";
  let draftStoryId = "";
  let publishedChapter1Id = "";
  let draftChapterId = "";

  const runSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const userAEmail = `fablefold-a-${runSuffix}@example.com`;
  const userBEmail = `fablefold-b-${runSuffix}@example.com`;
  const testPassword = `TestPass!${runSuffix}`;

  beforeAll(async () => {
    adminClient = createClient<Database>(SUPABASE_URL!, SECRET_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    anonClient = createClient<Database>(SUPABASE_URL!, PUBLISHABLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const [uA, uB] = await Promise.all([
      adminClient.auth.admin.createUser({
        email: userAEmail,
        password: testPassword,
        email_confirm: true,
      }),
      adminClient.auth.admin.createUser({
        email: userBEmail,
        password: testPassword,
        email_confirm: true,
      }),
    ]);

    if (uA.error || !uA.data.user) {
      throw new Error(`Failed creating test user A: ${uA.error?.message}`);
    }
    if (uB.error || !uB.data.user) {
      throw new Error(`Failed creating test user B: ${uB.error?.message}`);
    }

    userAId = uA.data.user.id;
    userBId = uB.data.user.id;

    const [pubStoryRes, draftStoryRes] = await Promise.all([
      adminClient
        .from("stories")
        .insert({
          title: `RLS Integration Published ${runSuffix}`,
          slug: `rls-pub-${runSuffix}`,
          synopsis: "Temporary integration test story.",
          genres: ["Mystery"],
          tags: ["test"],
          publication_status: "published",
          completion_status: "ongoing",
          published_at: new Date().toISOString(),
        })
        .select()
        .single(),
      adminClient
        .from("stories")
        .insert({
          title: `RLS Integration Draft ${runSuffix}`,
          slug: `rls-draft-${runSuffix}`,
          synopsis: "Hidden draft story.",
          publication_status: "draft",
          completion_status: "ongoing",
        })
        .select()
        .single(),
    ]);

    if (pubStoryRes.error || !pubStoryRes.data) {
      throw new Error(`Failed creating published story: ${pubStoryRes.error?.message}`);
    }
    if (draftStoryRes.error || !draftStoryRes.data) {
      throw new Error(`Failed creating draft story: ${draftStoryRes.error?.message}`);
    }

    publishedStoryId = pubStoryRes.data.id;
    draftStoryId = draftStoryRes.data.id;

    const [ch1Res, chDraftRes] = await Promise.all([
      adminClient
        .from("chapters")
        .insert({
          story_id: publishedStoryId,
          chapter_number: 1,
          title: "Published Opening",
          content_markdown: "Ordinary prose paragraph.",
          word_count: 3,
          published_at: new Date().toISOString(),
        })
        .select()
        .single(),
      adminClient
        .from("chapters")
        .insert({
          story_id: publishedStoryId,
          chapter_number: 2,
          title: "Unpublished Draft Chapter",
          content_markdown: "Hidden draft prose.",
          word_count: 3,
          published_at: null,
        })
        .select()
        .single(),
    ]);

    if (ch1Res.error || !ch1Res.data) {
      throw new Error(`Failed creating published chapter: ${ch1Res.error?.message}`);
    }
    if (chDraftRes.error || !chDraftRes.data) {
      throw new Error(`Failed creating draft chapter: ${chDraftRes.error?.message}`);
    }

    publishedChapter1Id = ch1Res.data.id;
    draftChapterId = chDraftRes.data.id;

    userAClient = createClient<Database>(SUPABASE_URL!, PUBLISHABLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    userBClient = createClient<Database>(SUPABASE_URL!, PUBLISHABLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const [signInA, signInB] = await Promise.all([
      userAClient.auth.signInWithPassword({ email: userAEmail, password: testPassword }),
      userBClient.auth.signInWithPassword({ email: userBEmail, password: testPassword }),
    ]);

    if (signInA.error) {
      throw new Error(`User A sign-in failed: ${signInA.error.message}`);
    }
    if (signInB.error) {
      throw new Error(`User B sign-in failed: ${signInB.error.message}`);
    }
  });

  afterAll(async () => {
    if (!adminClient) {
      return;
    }
    await Promise.allSettled([
      publishedStoryId
        ? adminClient.from("stories").delete().eq("id", publishedStoryId)
        : Promise.resolve(),
      draftStoryId
        ? adminClient.from("stories").delete().eq("id", draftStoryId)
        : Promise.resolve(),
      userAId ? adminClient.auth.admin.deleteUser(userAId) : Promise.resolve(),
      userBId ? adminClient.auth.admin.deleteUser(userBId) : Promise.resolve(),
    ]);
  });

  it("blocks unauthenticated reads and writes across all tables", async () => {
    const [stories, chapters, progress, bookmarks, prefs] = await Promise.all([
      anonClient.from("stories").select("id"),
      anonClient.from("chapters").select("id"),
      anonClient.from("reading_progress").select("id"),
      anonClient.from("bookmarks").select("id"),
      anonClient.from("reader_preferences").select("user_id"),
    ]);

    expect(stories.data ?? []).toHaveLength(0);
    expect(chapters.data ?? []).toHaveLength(0);
    expect(progress.data ?? []).toHaveLength(0);
    expect(bookmarks.data ?? []).toHaveLength(0);
    expect(prefs.data ?? []).toHaveLength(0);

    const writeAttempt = await anonClient.from("stories").insert({
      title: "Anon Attack",
      slug: `anon-${runSuffix}`,
    });
    expect(writeAttempt.error).not.toBeNull();
  });

  it("exposes published stories and chapters to authenticated users while hiding drafts", async () => {
    const { data: stories, error: storiesErr } = await userAClient
      .from("stories")
      .select("id")
      .in("id", [publishedStoryId, draftStoryId]);

    expect(storiesErr).toBeNull();
    expect(stories?.map((s) => s.id)).toEqual([publishedStoryId]);

    const { data: chapters, error: chaptersErr } = await userAClient
      .from("chapters")
      .select("id")
      .eq("story_id", publishedStoryId);

    expect(chaptersErr).toBeNull();
    expect(chapters?.map((c) => c.id)).toEqual([publishedChapter1Id]);
  });

  it("enforces owner isolation and published-chapter checks for reading_progress", async () => {
    // Reject progress pointing to an unpublished chapter
    const draftProgress = await userAClient.from("reading_progress").upsert(
      {
        user_id: userAId,
        story_id: publishedStoryId,
        chapter_id: draftChapterId,
        block_index: 0,
        position_offset: 0,
        chapter_progress: 0,
      },
      { onConflict: "user_id,story_id" },
    );
    expect(draftProgress.error).not.toBeNull();

    // Allow progress on published chapter
    const upsertRes = await userAClient
      .from("reading_progress")
      .upsert(
        {
          user_id: userAId,
          story_id: publishedStoryId,
          chapter_id: publishedChapter1Id,
          block_index: 4,
          position_offset: 0.25,
          chapter_progress: 0.5,
        },
        { onConflict: "user_id,story_id" },
      )
      .select()
      .single();

    expect(upsertRes.error).toBeNull();
    expect(upsertRes.data?.block_index).toBe(4);

    // User B cannot see or overwrite User A's progress
    const userBRead = await userBClient
      .from("reading_progress")
      .select("*")
      .eq("user_id", userAId);
    expect(userBRead.data ?? []).toHaveLength(0);

    const userBMutate = await userBClient
      .from("reading_progress")
      .update({ block_index: 99 })
      .eq("id", upsertRes.data!.id)
      .select();
    expect(userBMutate.data ?? []).toHaveLength(0);
  });

  it("enforces owner isolation for bookmarks CRUD and reader_preferences", async () => {
    const created = await userAClient
      .from("bookmarks")
      .insert({
        user_id: userAId,
        story_id: publishedStoryId,
        chapter_id: publishedChapter1Id,
        block_index: 2,
        position_offset: 0.1,
        excerpt: "Ordinary prose paragraph.",
        note: "Initial note",
      })
      .select()
      .single();

    expect(created.error).toBeNull();
    const bookmarkId = created.data!.id;

    // User B cannot view, update, or delete User A's bookmark
    const userBView = await userBClient.from("bookmarks").select("*").eq("id", bookmarkId);
    expect(userBView.data ?? []).toHaveLength(0);

    const userBDelete = await userBClient
      .from("bookmarks")
      .delete()
      .eq("id", bookmarkId)
      .select();
    expect(userBDelete.data ?? []).toHaveLength(0);

    // User A updates and deletes own bookmark
    const updated = await userAClient
      .from("bookmarks")
      .update({ note: "Edited note" })
      .eq("id", bookmarkId)
      .select()
      .single();
    expect(updated.error).toBeNull();
    expect(updated.data?.note).toBe("Edited note");

    const deleted = await userAClient.from("bookmarks").delete().eq("id", bookmarkId);
    expect(deleted.error).toBeNull();

    // Reader preferences upsert and isolation
    const prefUpsert = await userAClient
      .from("reader_preferences")
      .upsert(
        {
          user_id: userAId,
          theme: "sepia",
          font_family: "dyslexic",
          font_size: 20,
        },
        { onConflict: "user_id" },
      )
      .select()
      .single();
    expect(prefUpsert.error).toBeNull();
    expect(prefUpsert.data?.theme).toBe("sepia");

    const userBPrefRead = await userBClient
      .from("reader_preferences")
      .select("*")
      .eq("user_id", userAId);
    expect(userBPrefRead.data ?? []).toHaveLength(0);
  });
});

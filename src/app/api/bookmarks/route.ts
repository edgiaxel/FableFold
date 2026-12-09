import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createBookmark } from "@/lib/data/bookmarks";
import { isValidUuid } from "@/lib/utils";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Payload must be an object." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  if (!isValidUuid(record.storyId) || !isValidUuid(record.chapterId)) {
    return NextResponse.json({ error: "Valid storyId and chapterId are required." }, { status: 400 });
  }

  const blockIndex = Number(record.blockIndex ?? 0);
  const positionOffset = Number(record.positionOffset ?? 0);
  const excerpt = typeof record.excerpt === "string" ? record.excerpt : "";
  const note = typeof record.note === "string" ? record.note : null;

  if (!Number.isFinite(blockIndex) || !Number.isFinite(positionOffset)) {
    return NextResponse.json({ error: "Invalid numeric bookmark location." }, { status: 400 });
  }

  try {
    const bookmark = await createBookmark(supabase, user.id, {
      storyId: record.storyId,
      chapterId: record.chapterId,
      blockIndex,
      positionOffset,
      excerpt,
      note,
    });
    return NextResponse.json({ bookmark }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not create bookmark.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

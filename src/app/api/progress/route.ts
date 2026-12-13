import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getReadingProgressForStory,
  upsertReadingProgress,
} from "@/lib/data/progress";
import { isValidUuid } from "@/lib/utils";

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const storyId = searchParams.get("storyId");

  if (!isValidUuid(storyId)) {
    return NextResponse.json({ error: "Valid storyId is required." }, { status: 400 });
  }

  try {
    const progress = await getReadingProgressForStory(supabase, user.id, storyId);
    return NextResponse.json({ progress });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not load reading progress.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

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
  const chapterProgress = Number(record.chapterProgress ?? 0);
  const force = record.force === true;

  if (!Number.isFinite(blockIndex) || !Number.isFinite(positionOffset) || !Number.isFinite(chapterProgress)) {
    return NextResponse.json({ error: "Invalid numeric reading position values." }, { status: 400 });
  }

  try {
    const result = await upsertReadingProgress(supabase, user.id, {
      storyId: record.storyId,
      chapterId: record.chapterId,
      blockIndex,
      positionOffset,
      chapterProgress,
      force,
    });
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not save reading progress.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

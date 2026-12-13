import { NextResponse } from "next/server";
import { recordReadingActivity } from "@/lib/data/analytics";
import { createClient } from "@/lib/supabase/server";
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
    return NextResponse.json(
      { error: "Valid storyId and chapterId are required." },
      { status: 400 },
    );
  }

  const seconds = Number(record.seconds ?? 0);
  const hour = Number(record.hour ?? 0);
  const sessionInc = Number(record.sessionInc ?? 0);
  const chapterProgress = Number(record.chapterProgress ?? 0);
  const activityDate =
    typeof record.activityDate === "string" ? record.activityDate : undefined;

  if (
    !Number.isFinite(seconds) ||
    !Number.isFinite(hour) ||
    !Number.isFinite(sessionInc) ||
    !Number.isFinite(chapterProgress)
  ) {
    return NextResponse.json({ error: "Invalid numeric analytics values." }, { status: 400 });
  }

  try {
    await recordReadingActivity(supabase, {
      storyId: record.storyId,
      chapterId: record.chapterId,
      activityDate,
      hour,
      seconds,
      sessionInc,
      chapterProgress,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not record reading activity.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

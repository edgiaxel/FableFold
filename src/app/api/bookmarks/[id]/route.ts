import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { deleteBookmark, updateBookmarkNote } from "@/lib/data/bookmarks";
import { isValidUuid } from "@/lib/utils";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid bookmark id." }, { status: 400 });
  }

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

  const note =
    body && typeof body === "object" && typeof (body as Record<string, unknown>).note === "string"
      ? ((body as Record<string, unknown>).note as string)
      : null;

  try {
    const updated = await updateBookmarkNote(supabase, user.id, id, note);
    if (!updated) {
      return NextResponse.json({ error: "Bookmark not found." }, { status: 404 });
    }
    return NextResponse.json({ bookmark: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update bookmark.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid bookmark id." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    await deleteBookmark(supabase, user.id, id);
    return NextResponse.json({ deleted: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not delete bookmark.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

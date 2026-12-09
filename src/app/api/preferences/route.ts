import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { upsertUserPreferences } from "@/lib/data/preferences";

export async function PUT(request: Request) {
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

  try {
    const preferences = await upsertUserPreferences(supabase, user.id, body);
    return NextResponse.json({ preferences });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not save preferences.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

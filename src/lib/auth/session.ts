import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export function sanitizeNextPath(rawNext: string | null | undefined): string {
  if (!rawNext) {
    return "/";
  }
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/";
  }
  return trimmed;
}

const getCachedAuthenticatedSession = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  return { supabase, user, error };
});

export async function requireAuthenticatedUser(nextPath?: string) {
  const { supabase, user, error } = await getCachedAuthenticatedSession();

  if (error || !user) {
    const safeNext = sanitizeNextPath(nextPath);
    const target = safeNext !== "/" ? `/login?next=${encodeURIComponent(safeNext)}` : "/login";
    redirect(target);
  }

  return { supabase, user };
}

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

export async function requireAuthenticatedUser(nextPath?: string) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    const safeNext = sanitizeNextPath(nextPath);
    const target = safeNext !== "/" ? `/login?next=${encodeURIComponent(safeNext)}` : "/login";
    redirect(target);
  }

  return { supabase, user };
}

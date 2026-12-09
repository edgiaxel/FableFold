import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/lib/types/database";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import { sanitizeNextPath } from "@/lib/auth/session";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const { url, publishableKey } = getSupabasePublicEnv();

  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  function redirectWithCookies(targetUrl: URL) {
    const redirectResponse = NextResponse.redirect(targetUrl);
    for (const cookie of supabaseResponse.cookies.getAll()) {
      redirectResponse.cookies.set(cookie);
    }
    return redirectResponse;
  }

  // Verify JWT claims immediately so expired tokens refresh before downstream Server Components run.
  const { data, error } = await supabase.auth.getClaims();
  const isAuthenticated = Boolean(data?.claims && !error);
  const { pathname, search } = request.nextUrl;
  const isLoginRoute = pathname === "/login";
  const isApiRoute = pathname.startsWith("/api/");

  if (!isAuthenticated) {
    if (isApiRoute) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }
    if (!isLoginRoute) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = "";
      const safeTarget = sanitizeNextPath(`${pathname}${search}`);
      if (safeTarget !== "/") {
        loginUrl.searchParams.set("next", safeTarget);
      }
      return redirectWithCookies(loginUrl);
    }
    return supabaseResponse;
  }

  if (isLoginRoute) {
    const requestedNext = sanitizeNextPath(request.nextUrl.searchParams.get("next"));
    const destination = new URL(requestedNext, request.url);
    return redirectWithCookies(destination);
  }

  return supabaseResponse;
}

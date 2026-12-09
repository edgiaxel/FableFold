import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { sanitizeNextPath } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const safeNext = sanitizeNextPath(next);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect(safeNext);
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-dvh flex-col items-center justify-center bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] outline-none"
    >
      <div className="w-full max-w-md rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
        <div className="border-b border-[var(--border-subtle)] pb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
            Private Library
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Fablefold
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Sign in with your reader account to open your stories, reading progress, and saved bookmarks.
          </p>
        </div>

        <div className="mt-6">
          <LoginForm nextPath={safeNext} />
        </div>
      </div>
    </main>
  );
}

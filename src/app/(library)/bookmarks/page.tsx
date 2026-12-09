import type { Metadata } from "next";
import { BookmarkList } from "@/components/bookmarks/bookmark-list";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getUserBookmarks } from "@/lib/data/bookmarks";

export const metadata: Metadata = {
  title: "Bookmarks",
};

export default async function BookmarksPage() {
  const { supabase, user } = await requireAuthenticatedUser("/bookmarks");
  const bookmarks = await getUserBookmarks(supabase, user.id);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Saved Bookmarks
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Passages and personal notes saved across your stories.
        </p>
      </header>

      <BookmarkList initialBookmarks={bookmarks} />
    </div>
  );
}

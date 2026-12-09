import type { Metadata } from "next";
import { LibraryBrowser } from "@/components/library/library-browser";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getLibraryOverview } from "@/lib/data/stories";

export const metadata: Metadata = {
  title: "Library",
};

export default async function LibraryPage() {
  const { supabase, user } = await requireAuthenticatedUser("/");
  const overview = await getLibraryOverview(supabase, user.id);

  return <LibraryBrowser overview={overview} />;
}

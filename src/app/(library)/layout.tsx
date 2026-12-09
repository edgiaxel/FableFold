import { LibraryShell } from "@/components/layout/library-shell";
import { ReaderPreferencesProvider } from "@/hooks/use-reader-preferences";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getUserPreferences } from "@/lib/data/preferences";

export const dynamic = "force-dynamic";

export default async function LibraryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { supabase, user } = await requireAuthenticatedUser();
  const initialPreferences = await getUserPreferences(supabase, user.id);

  return (
    <ReaderPreferencesProvider initialPreferences={initialPreferences}>
      <LibraryShell>{children}</LibraryShell>
    </ReaderPreferencesProvider>
  );
}

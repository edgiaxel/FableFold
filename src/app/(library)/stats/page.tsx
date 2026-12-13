import type { Metadata } from "next";
import { ReadingStatsView } from "@/components/stats/reading-stats-view";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getReadingAnalyticsSummary } from "@/lib/data/analytics";

export const metadata: Metadata = {
  title: "Reading Stats",
};

export default async function StatsPage() {
  const { supabase, user } = await requireAuthenticatedUser("/stats");
  const summary = await getReadingAnalyticsSummary(supabase, user.id);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Reading Stats
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Active reading time, habits, preferred hours, and your most-read stories.
        </p>
      </header>

      <ReadingStatsView summary={summary} />
    </div>
  );
}

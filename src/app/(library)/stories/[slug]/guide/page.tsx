import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpenIcon, ChevronLeftIcon } from "@/components/icons";
import { CompanionPanelContent } from "@/components/reader/companion-drawer";
import { GuideChapterPicker } from "@/components/story/guide-chapter-picker";
import { EmptyState } from "@/components/ui/empty-state";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getStoryGuideData } from "@/lib/data/stories";
import { filterCompanionForChapter } from "@/lib/reader/companion";

export const dynamic = "force-dynamic";

interface StoryGuidePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ chapter?: string }>;
}

export async function generateMetadata({
  params,
}: StoryGuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { supabase, user } = await requireAuthenticatedUser(`/stories/${slug}/guide`);
  const data = await getStoryGuideData(supabase, slug, user.id);

  if (!data) {
    return { title: "Story Guide Not Found" };
  }

  return {
    title: `Story Guide | ${data.story.title}`,
  };
}

export default async function StoryGuidePage({
  params,
  searchParams,
}: StoryGuidePageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const { supabase, user } = await requireAuthenticatedUser(`/stories/${slug}/guide`);
  const data = await getStoryGuideData(supabase, slug, user.id);

  if (!data) {
    notFound();
  }

  const maxPublishedChapter =
    data.chapters[data.chapters.length - 1]?.chapter_number ?? 1;
  const progressChapter = data.progress?.chapterNumber ?? 1;
  const maxUnlockedChapter = Math.min(maxPublishedChapter, Math.max(1, progressChapter));

  const requestedRaw =
    query.chapter && /^\d+$/.test(query.chapter) ? Number(query.chapter) : null;
  const effectiveChapter =
    requestedRaw !== null
      ? Math.min(maxUnlockedChapter, Math.max(1, requestedRaw))
      : maxUnlockedChapter;

  const companion = filterCompanionForChapter(
    data.rawCompanionData,
    effectiveChapter,
  );

  const readChapterHref = `/stories/${data.story.slug}/chapters/${effectiveChapter}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/stories/${data.story.slug}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Back to {data.story.title}</span>
        </Link>

        <Link
          href={readChapterHref}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-solid)] px-4 py-2 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
        >
          <BookOpenIcon className="h-4 w-4" />
          <span>Read Chapter {effectiveChapter}</span>
        </Link>
      </div>

      <header className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
            Spoiler-Free Story Atlas
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {data.story.title}
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Showing details unlocked up to Chapter {effectiveChapter} of {maxUnlockedChapter} unlocked.
          </p>
        </div>

        <GuideChapterPicker
          storySlug={data.story.slug}
          currentChapter={effectiveChapter}
          maxUnlockedChapter={maxUnlockedChapter}
          chapters={data.chapters}
        />
      </header>

      {companion ? (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-6">
          <CompanionPanelContent
            key={effectiveChapter}
            companion={companion}
            storySlug={data.story.slug}
            fullPage
          />
        </div>
      ) : (
        <EmptyState
          title="No companion guide yet"
          description="This story does not have a map or companion guide configured yet."
          actionLabel="Back to Story"
          actionHref={`/stories/${data.story.slug}`}
        />
      )}
    </div>
  );
}

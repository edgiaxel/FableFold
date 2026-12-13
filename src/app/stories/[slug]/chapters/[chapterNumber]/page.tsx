import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReaderView } from "@/components/reader/reader-view";
import { ReaderPreferencesProvider } from "@/hooks/use-reader-preferences";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { getUserPreferences } from "@/lib/data/preferences";
import { getChapterForReading } from "@/lib/data/stories";
import { parseChapterMarkdown } from "@/lib/reader/blocks";
import { filterCompanionForChapter } from "@/lib/reader/companion";
import { clamp01 } from "@/lib/reader/position";

export const dynamic = "force-dynamic";

interface ReaderPageProps {
  params: Promise<{ slug: string; chapterNumber: string }>;
  searchParams: Promise<{ block?: string; offset?: string }>;
}

function parsePositiveInt(raw: string): number | null {
  if (!/^\d+$/.test(raw)) {
    return null;
  }
  const n = Number(raw);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
}

export async function generateMetadata({ params }: ReaderPageProps): Promise<Metadata> {
  const { slug, chapterNumber } = await params;
  const num = parsePositiveInt(chapterNumber);
  if (!num) {
    return { title: "Chapter Not Found" };
  }

  const { supabase, user } = await requireAuthenticatedUser(
    `/stories/${slug}/chapters/${num}`,
  );
  const data = await getChapterForReading(supabase, slug, num, user.id);

  if (!data) {
    return { title: "Chapter Not Found" };
  }

  return {
    title: `Chapter ${data.chapter.chapter_number}: ${data.chapter.title} | ${data.story.title}`,
  };
}

export default async function ReaderPage({ params, searchParams }: ReaderPageProps) {
  const { slug, chapterNumber } = await params;
  const query = await searchParams;
  const num = parsePositiveInt(chapterNumber);

  if (!num) {
    notFound();
  }

  const { supabase, user } = await requireAuthenticatedUser(
    `/stories/${slug}/chapters/${num}`,
  );

  const [data, initialPreferences] = await Promise.all([
    getChapterForReading(supabase, slug, num, user.id),
    getUserPreferences(supabase, user.id),
  ]);

  if (!data) {
    notFound();
  }

  const blocks = parseChapterMarkdown(data.chapter.content_markdown);
  const companion = filterCompanionForChapter(
    data.rawCompanionData,
    data.chapter.chapter_number,
  );
  const parsedBlock =
    query.block !== undefined && /^\d+$/.test(query.block)
      ? Number(query.block)
      : null;
  const parsedOffset =
    query.offset !== undefined && Number.isFinite(Number(query.offset))
      ? clamp01(Number(query.offset))
      : 0;

  return (
    <ReaderPreferencesProvider initialPreferences={initialPreferences}>
      <ReaderView
        key={data.chapter.id}
        story={{
          id: data.story.id,
          title: data.story.title,
          slug: data.story.slug,
        }}
        chapter={{
          id: data.chapter.id,
          chapter_number: data.chapter.chapter_number,
          title: data.chapter.title,
          word_count: data.chapter.word_count,
          summary: data.chapter.summary ?? null,
        }}
        blocks={blocks}
        chapters={data.chapters}
        previousChapterNumber={data.previousChapterNumber}
        nextChapterNumber={data.nextChapterNumber}
        savedProgress={data.savedProgress}
        initialStoryProgress={data.storyProgress}
        initialBookmarks={data.chapterBookmarks}
        initialTargetBlock={parsedBlock}
        initialTargetOffset={parsedOffset}
        companion={companion}
      />
    </ReaderPreferencesProvider>
  );
}

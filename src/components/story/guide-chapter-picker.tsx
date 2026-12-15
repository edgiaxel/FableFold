"use client";

import { useRouter } from "next/navigation";
import type { ChapterSummary } from "@/lib/data/stories";

interface GuideChapterPickerProps {
  storySlug: string;
  currentChapter: number;
  maxUnlockedChapter: number;
  chapters: ChapterSummary[];
}

export function GuideChapterPicker({
  storySlug,
  currentChapter,
  maxUnlockedChapter,
  chapters,
}: GuideChapterPickerProps) {
  const router = useRouter();
  const unlockedChapters = chapters.filter(
    (ch) => ch.chapter_number >= 1 && ch.chapter_number <= maxUnlockedChapter,
  );

  if (unlockedChapters.length <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label
        htmlFor="guide-chapter-select"
        className="text-xs font-medium text-[var(--text-secondary)]"
      >
        Inspect up to:
      </label>
      <select
        id="guide-chapter-select"
        value={currentChapter}
        onChange={(event) => {
          const nextChapter = Number(event.target.value);
          if (Number.isInteger(nextChapter) && nextChapter >= 1) {
            router.push(`/stories/${storySlug}/guide?chapter=${nextChapter}`);
          }
        }}
        className="min-h-[40px] rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
      >
        {unlockedChapters.map((ch) => (
          <option key={ch.id} value={ch.chapter_number}>
            Ch. {ch.chapter_number}: {ch.title}
          </option>
        ))}
      </select>
    </div>
  );
}

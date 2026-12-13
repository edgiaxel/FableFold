"use client";

import { useState } from "react";
import Link from "next/link";
import { PreferencesControls } from "@/components/settings/preferences-controls";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import type { ChapterSummary } from "@/lib/data/stories";
import { estimateReadingMinutes } from "@/lib/reader/blocks";
import { cn, formatShortDate } from "@/lib/utils";

interface ChapterDrawerProps {
  open: boolean;
  onClose: () => void;
  storyTitle: string;
  storySlug: string;
  chapters: ChapterSummary[];
  currentChapterNumber: number;
  savedChapterNumber?: number | null;
}

export function ChapterDrawer({
  open,
  onClose,
  storyTitle,
  storySlug,
  chapters,
  currentChapterNumber,
  savedChapterNumber,
}: ChapterDrawerProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Chapters"
      description={storyTitle}
      side="right"
    >
      <ol className="divide-y divide-[var(--border-subtle)]">
        {chapters.map((chapter) => {
          const isCurrent = chapter.chapter_number === currentChapterNumber;
          const isSavedProgress =
            savedChapterNumber !== null &&
            savedChapterNumber !== undefined &&
            chapter.chapter_number === savedChapterNumber;
          return (
            <li key={chapter.id}>
              <Link
                href={`/stories/${storySlug}/chapters/${chapter.chapter_number}`}
                aria-current={isCurrent ? "page" : undefined}
                onClick={onClose}
                className={cn(
                  "flex min-h-[52px] items-center justify-between gap-3 rounded-md px-3 py-3 transition-colors hover:bg-[var(--bg-surface)]",
                  isCurrent && "bg-[var(--bg-surface)]",
                )}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Chapter {chapter.chapter_number}
                  </p>
                  <p className="mt-0.5 font-serif text-base font-medium text-[var(--text-primary)]">
                    {chapter.title}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                  {isCurrent ? (
                    <span className="rounded-sm bg-[var(--accent-solid)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-on-solid)]">
                      Current
                    </span>
                  ) : isSavedProgress ? (
                    <span className="rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-text)]">
                      Saved
                    </span>
                  ) : (
                    `${estimateReadingMinutes(chapter.word_count)} min`
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </Drawer>
  );
}

interface ReaderControlsSheetProps {
  open: boolean;
  onClose: () => void;
}

export function ReaderControlsSheet({ open, onClose }: ReaderControlsSheetProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Reading Display"
      description="Adjust typography, spacing, and theme without leaving the chapter."
      side="right"
    >
      <PreferencesControls />
    </Drawer>
  );
}

export interface ChapterBookmarkItem {
  id: string;
  block_index: number;
  position_offset: number;
  excerpt: string;
  note: string | null;
  created_at: string;
}

interface BookmarkDialogProps {
  open: boolean;
  onClose: () => void;
  storyId: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  blockIndex: number;
  positionOffset: number;
  excerpt: string;
  existingBookmarks: ChapterBookmarkItem[];
  onSaved: (bookmark: ChapterBookmarkItem) => void;
  onJumpToBlock: (blockIndex: number, offset: number) => void;
}

export function BookmarkDialog({
  open,
  onClose,
  storyId,
  chapterId,
  chapterNumber,
  chapterTitle,
  blockIndex,
  positionOffset,
  excerpt,
  existingBookmarks,
  onSaved,
  onJumpToBlock,
}: BookmarkDialogProps) {
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storyId,
          chapterId,
          blockIndex,
          positionOffset,
          excerpt,
          note: note.trim() || null,
        }),
      });

      const body = (await response.json().catch(() => null)) as {
        bookmark?: ChapterBookmarkItem;
        error?: string;
      } | null;

      if (!response.ok || !body?.bookmark) {
        throw new Error(body?.error ?? "Could not save bookmark.");
      }

      onSaved(body.bookmark);
      setNote("");
      onClose();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not save bookmark.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Bookmark Passage"
      description={`Chapter ${chapterNumber}: ${chapterTitle}`}
      side="center"
    >
      <div className="space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Current passage
            </p>
            <blockquote className="mt-2 border-l-2 border-[var(--dialogue-border)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-serif text-sm leading-relaxed text-[var(--text-primary)]">
              {excerpt || `Paragraph ${blockIndex + 1}`}
            </blockquote>
          </div>

          <div>
            <label
              htmlFor="bookmark-note-input"
              className="block text-sm font-medium text-[var(--text-primary)]"
            >
              Personal note (optional)
            </label>
            <textarea
              id="bookmark-note-input"
              rows={3}
              maxLength={600}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Write a brief reminder or reflection..."
              className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          {errorMessage ? (
            <p role="alert" className="text-sm text-[var(--status-error)]">
              {errorMessage}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="secondary" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Saving..." : "Save bookmark"}
            </Button>
          </div>
        </form>

        {existingBookmarks.length > 0 ? (
          <section className="border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Saved in this chapter ({existingBookmarks.length})
              </h3>
              <Link
                href="/bookmarks"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center px-2 text-xs font-medium text-[var(--accent-text)] hover:underline"
              >
                All bookmarks
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {existingBookmarks.map((item) => (
                <li
                  key={item.id}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3"
                >
                  <p className="line-clamp-2 font-serif text-sm text-[var(--text-primary)]">
                    {item.excerpt || `Paragraph ${item.block_index + 1}`}
                  </p>
                  {item.note ? (
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      Note: {item.note}
                    </p>
                  ) : null}
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>{formatShortDate(item.created_at)}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToBlock(item.block_index, Number(item.position_offset));
                        onClose();
                      }}
                      className="min-h-[44px] px-2 font-medium text-[var(--accent-text)] hover:underline"
                    >
                      Jump here
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </Drawer>
  );
}

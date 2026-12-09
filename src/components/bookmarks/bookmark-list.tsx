"use client";

import { useState } from "react";
import Link from "next/link";
import { EditIcon, TrashIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import type { BookmarkWithContext } from "@/lib/data/bookmarks";
import { formatShortDate } from "@/lib/utils";

interface BookmarkListProps {
  initialBookmarks: BookmarkWithContext[];
}

export function BookmarkList({ initialBookmarks }: BookmarkListProps) {
  const [bookmarks, setBookmarks] = useState<BookmarkWithContext[]>(initialBookmarks);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function startEditing(bookmark: BookmarkWithContext) {
    setErrorMessage(null);
    setConfirmDeleteId(null);
    setEditingId(bookmark.id);
    setNoteDraft(bookmark.note ?? "");
  }

  async function saveNote(bookmarkId: string) {
    setPendingId(bookmarkId);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/bookmarks/${bookmarkId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: noteDraft }),
      });

      const body = (await response.json().catch(() => null)) as {
        bookmark?: { note: string | null };
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(body?.error ?? "Could not update bookmark note.");
      }

      setBookmarks((prev) =>
        prev.map((item) =>
          item.id === bookmarkId
            ? { ...item, note: body?.bookmark?.note ?? (noteDraft.trim() || null) }
            : item,
        ),
      );
      setEditingId(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not update bookmark.");
    } finally {
      setPendingId(null);
    }
  }

  async function handleDelete(bookmarkId: string) {
    setPendingId(bookmarkId);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/bookmarks/${bookmarkId}`, {
        method: "DELETE",
      });

      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        throw new Error(body?.error ?? "Could not delete bookmark.");
      }

      setBookmarks((prev) => prev.filter((item) => item.id !== bookmarkId));
      setConfirmDeleteId(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not delete bookmark.");
    } finally {
      setPendingId(null);
    }
  }

  if (bookmarks.length === 0) {
    return (
      <EmptyState
        title="No bookmarks saved yet"
        description="While reading any chapter, open the Bookmark action in the reader bar to save a passage and return to it here."
        actionLabel="Browse Library"
        actionHref="/"
      />
    );
  }

  return (
    <div className="space-y-4">
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-md border border-[var(--status-error)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--status-error)]"
        >
          {errorMessage}
        </div>
      ) : null}

      <ul className="space-y-4">
        {bookmarks.map((bookmark) => {
          const jumpHref = `/stories/${bookmark.storySlug}/chapters/${bookmark.chapterNumber}?block=${bookmark.blockIndex}&offset=${bookmark.positionOffset}`;
          const isEditing = editingId === bookmark.id;
          const isConfirmingDelete = confirmDeleteId === bookmark.id;
          const isBusy = pendingId === bookmark.id;

          return (
            <li
              key={bookmark.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <Link
                    href={`/stories/${bookmark.storySlug}`}
                    className="inline-flex min-h-[44px] items-center font-serif text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)]"
                  >
                    {bookmark.storyTitle}
                  </Link>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    Chapter {bookmark.chapterNumber}: {bookmark.chapterTitle} · Saved{" "}
                    {formatShortDate(bookmark.createdAt)}
                  </p>
                </div>

                <Link
                  href={jumpHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[var(--accent-solid)] px-4 text-sm font-medium text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                >
                  Jump to passage
                </Link>
              </div>

              {bookmark.excerpt ? (
                <blockquote className="mt-4 border-l-2 border-[var(--dialogue-border)] bg-[var(--bg-surface)] px-4 py-3 font-serif text-base leading-relaxed text-[var(--text-primary)]">
                  {bookmark.excerpt}
                </blockquote>
              ) : null}

              {isEditing ? (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void saveNote(bookmark.id);
                  }}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <label
                      htmlFor={`note-edit-${bookmark.id}`}
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Personal note
                    </label>
                    <textarea
                      id={`note-edit-${bookmark.id}`}
                      rows={3}
                      maxLength={600}
                      value={noteDraft}
                      onChange={(event) => setNoteDraft(event.target.value)}
                      placeholder="Add an optional reading note..."
                      className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button type="submit" variant="primary" size="compact" disabled={isBusy}>
                      {isBusy ? "Saving..." : "Save note"}
                    </Button>
                    <Button
                      variant="secondary"
                      size="compact"
                      disabled={isBusy}
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : bookmark.note ? (
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Note: </span>
                  {bookmark.note}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                {!isEditing ? (
                  <Button
                    variant="ghost"
                    size="compact"
                    onClick={() => startEditing(bookmark)}
                    disabled={isBusy}
                  >
                    <EditIcon className="h-4 w-4" />
                    <span>{bookmark.note ? "Edit note" : "Add note"}</span>
                  </Button>
                ) : null}

                {isConfirmingDelete ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="danger"
                      size="compact"
                      disabled={isBusy}
                      onClick={() => void handleDelete(bookmark.id)}
                    >
                      {isBusy ? "Removing..." : "Confirm remove"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="compact"
                      disabled={isBusy}
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Keep
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="compact"
                    disabled={isBusy}
                    onClick={() => setConfirmDeleteId(bookmark.id)}
                  >
                    <TrashIcon className="h-4 w-4" />
                    <span>Remove</span>
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

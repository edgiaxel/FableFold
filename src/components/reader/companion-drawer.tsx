"use client";

import { useMemo, useState } from "react";
import { CloseIcon, LockIcon } from "@/components/icons";
import { Drawer } from "@/components/ui/drawer";
import type {
  CodexCategory,
  FilteredCompanionData,
  FilteredMapLocation,
} from "@/lib/reader/companion";
import { cn } from "@/lib/utils";

interface CompanionGuideProps {
  open: boolean;
  onClose: () => void;
  storyTitle: string;
  companion: FilteredCompanionData;
  distractionFree?: boolean;
}

type GuideTab = "map" | "characters" | "codex";

const CATEGORY_LABELS: Record<CodexCategory, string> = {
  ship: "Ships",
  clue: "Clues",
  faction: "Factions",
  term: "Notes",
};

function CompanionPanelContent({
  companion,
}: {
  companion: FilteredCompanionData;
}) {
  const defaultTab: GuideTab = companion.map
    ? "map"
    : companion.characters.length > 0
      ? "characters"
      : "codex";

  const [activeTab, setActiveTab] = useState<GuideTab>(defaultTab);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    () =>
      companion.map?.locations.find((loc) => !loc.locked && loc.isNew)?.id ??
      companion.map?.locations[0]?.id ??
      "",
  );
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(
    () =>
      companion.characters.find((ch) => ch.isNew)?.id ??
      companion.characters[0]?.id ??
      "",
  );
  const [codexFilter, setCodexFilter] = useState<CodexCategory | "all">("all");

  const unlockedLocationMap = useMemo(() => {
    const map = new Map<string, Extract<FilteredMapLocation, { locked: false }>>();
    for (const loc of companion.map?.locations ?? []) {
      if (!loc.locked) {
        map.set(loc.id, loc);
      }
    }
    return map;
  }, [companion.map]);

  const selectedLocation =
    companion.map?.locations.find((loc) => loc.id === selectedLocationId) ??
    companion.map?.locations[0] ??
    null;

  const characterMap = useMemo(
    () => new Map(companion.characters.map((ch) => [ch.id, ch])),
    [companion.characters],
  );

  const selectedCharacter =
    companion.characters.find((c) => c.id === selectedCharacterId) ??
    companion.characters[0] ??
    null;

  const selectedCharacterRelations = useMemo(() => {
    if (!selectedCharacter) {
      return [];
    }
    return companion.relationships
      .filter(
        (rel) =>
          rel.from === selectedCharacter.id || rel.to === selectedCharacter.id,
      )
      .map((rel) => {
        const otherId =
          rel.from === selectedCharacter.id ? rel.to : rel.from;
        return {
          id: rel.id,
          otherName: characterMap.get(otherId)?.name ?? "Unknown",
          label: rel.label,
          isNew: rel.isNew,
        };
      });
  }, [companion.relationships, selectedCharacter, characterMap]);

  const availableCategories = useMemo(() => {
    const seen = new Set<CodexCategory>();
    for (const entry of companion.codex) {
      seen.add(entry.category);
    }
    return Array.from(seen);
  }, [companion.codex]);

  const visibleCodex = useMemo(() => {
    if (codexFilter === "all") {
      return companion.codex;
    }
    return companion.codex.filter((item) => item.category === codexFilter);
  }, [companion.codex, codexFilter]);

  return (
    <div className="space-y-5 font-sans">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs">
          <span className="font-medium text-[var(--text-primary)]">
            Unlocked: {companion.stats.unlockedLocations}/{companion.stats.totalLocations} areas ·{" "}
            {companion.stats.unlockedCharacters} characters · {companion.stats.unlockedCodex} entries
          </span>
          {companion.stats.newCountInChapter > 0 ? (
            <span className="rounded-sm bg-[var(--accent-solid)] px-2 py-0.5 font-semibold text-[var(--accent-on-solid)]">
              +{companion.stats.newCountInChapter} new in Ch. {companion.currentChapter}
            </span>
          ) : null}
        </div>

        {/* Tab switcher */}
        <div
          role="tablist"
          aria-label="Story Guide sections"
          className="grid grid-cols-3 gap-2"
        >
          {companion.map ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "map"}
              onClick={() => setActiveTab("map")}
              className={cn(
                "flex min-h-[44px] items-center justify-center rounded-md border px-2 py-2 text-sm font-medium transition-colors",
                activeTab === "map"
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              Map
            </button>
          ) : null}

          {companion.characters.length > 0 ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "characters"}
              onClick={() => setActiveTab("characters")}
              className={cn(
                "flex min-h-[44px] items-center justify-center rounded-md border px-2 py-2 text-sm font-medium transition-colors",
                activeTab === "characters"
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              Characters
            </button>
          ) : null}

          {companion.codex.length > 0 ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "codex"}
              onClick={() => setActiveTab("codex")}
              className={cn(
                "flex min-h-[44px] items-center justify-center rounded-md border px-2 py-2 text-sm font-medium transition-colors",
                activeTab === "codex"
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              Clues &amp; Notes
            </button>
          ) : null}
        </div>

        {/* TAB 1: Interactive Fog-of-War Map */}
        {activeTab === "map" && companion.map ? (
          <section aria-label={companion.map.title} className="space-y-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                {companion.map.title}
              </h3>
              {companion.map.subtitle ? (
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {companion.map.subtitle}
                </p>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)]">
              <svg
                viewBox="0 0 100 68"
                className="h-64 w-full sm:h-72"
                role="img"
                aria-label={`${companion.map.title} showing unlocked and uncharted regions`}
              >
                {/* Generic story terrain layers */}
                {companion.map.terrainPaths.map((tp, idx) => (
                  <path
                    key={idx}
                    d={tp.d}
                    fill={
                      tp.kind === "land"
                        ? "var(--bg-surface)"
                        : "none"
                    }
                    stroke={
                      tp.kind === "current"
                        ? "var(--accent-text)"
                        : tp.kind === "border"
                          ? "var(--border-subtle)"
                          : "var(--border-strong)"
                    }
                    strokeWidth={tp.kind === "current" ? 0.65 : 0.45}
                    strokeDasharray={tp.kind === "current" ? "2 1.6" : undefined}
                    opacity={tp.kind === "current" ? 0.55 : 0.9}
                  />
                ))}

                {/* Routes between unlocked locations only */}
                {companion.map.routes.map((route) => {
                  const fromLoc = unlockedLocationMap.get(route.from);
                  const toLoc = unlockedLocationMap.get(route.to);
                  if (!fromLoc || !toLoc) {
                    return null;
                  }
                  const active =
                    selectedLocation &&
                    (selectedLocation.id === route.from || selectedLocation.id === route.to);
                  return (
                    <line
                      key={route.id}
                      x1={fromLoc.x}
                      y1={fromLoc.y * 0.68}
                      x2={toLoc.x}
                      y2={toLoc.y * 0.68}
                      stroke={active ? "var(--accent-solid)" : "var(--text-muted)"}
                      strokeWidth={active ? 0.7 : 0.45}
                      strokeDasharray={route.dashed ? "1.6 1.3" : undefined}
                    />
                  );
                })}

                {/* Locations: Unlocked + Fog-of-War Locked Nodes */}
                {companion.map.locations.map((loc) => {
                  const cy = loc.y * 0.68;
                  const active = selectedLocation?.id === loc.id;

                  if (loc.locked) {
                    return (
                      <g
                        key={loc.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${loc.lockedLabel} (locked until a later chapter)`}
                        onClick={() => setSelectedLocationId(loc.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setSelectedLocationId(loc.id);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        <circle
                          cx={loc.x}
                          cy={cy}
                          r="2.9"
                          fill="var(--bg-surface)"
                          stroke={active ? "var(--accent-solid)" : "var(--border-strong)"}
                          strokeWidth="0.55"
                          strokeDasharray="1.1 0.9"
                        />
                        <text
                          x={loc.x}
                          y={cy + 0.9}
                          textAnchor="middle"
                          fill="var(--text-muted)"
                          fontSize="2.7"
                          fontWeight="700"
                        >
                          ?
                        </text>
                        <text
                          x={loc.x}
                          y={cy + 5.7}
                          textAnchor="middle"
                          fill="var(--text-muted)"
                          fontSize="2.4"
                        >
                          Uncharted
                        </text>
                      </g>
                    );
                  }

                  return (
                    <g
                      key={loc.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${loc.name}${loc.isNew ? " (New)" : ""}`}
                      onClick={() => setSelectedLocationId(loc.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedLocationId(loc.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {active ? (
                        <circle
                          cx={loc.x}
                          cy={cy}
                          r="4.2"
                          fill="none"
                          stroke="var(--accent-solid)"
                          strokeWidth="0.6"
                        />
                      ) : null}
                      <circle
                        cx={loc.x}
                        cy={cy}
                        r="2.4"
                        fill={active ? "var(--accent-solid)" : "var(--bg-elevated)"}
                        stroke={loc.isNew ? "var(--accent-solid)" : "var(--text-primary)"}
                        strokeWidth={loc.isNew ? "0.9" : "0.6"}
                      />
                      <text
                        x={loc.x}
                        y={cy + 5.6}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="2.7"
                        fontWeight={active ? "700" : "500"}
                      >
                        {loc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible location pills */}
            <div className="flex flex-wrap gap-1.5">
              {companion.map.locations.map((loc) => {
                const active = selectedLocation?.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLocationId(loc.id)}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                        : loc.locked
                          ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                    )}
                  >
                    {loc.locked ? (
                      <>
                        <LockIcon className="h-3.5 w-3.5" />
                        <span>{loc.lockedLabel}</span>
                      </>
                    ) : (
                      <span>
                        {loc.name}
                        {loc.isNew ? " *" : ""}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Location Details */}
            {selectedLocation ? (
              <div
                aria-live="polite"
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
              >
                {selectedLocation.locked ? (
                  <div className="flex items-start gap-2.5">
                    <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {selectedLocation.lockedLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        Uncharted area. Keep reading later chapters to unlock details about this region without spoilers.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                        {selectedLocation.name}
                      </h4>
                      {selectedLocation.faction ? (
                        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          {selectedLocation.faction}
                        </span>
                      ) : null}
                      {selectedLocation.isNew ? (
                        <span className="rounded-sm bg-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-on-solid)]">
                          Updated
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {selectedLocation.summary}
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </section>
        ) : null}

        {/* TAB 2: Interactive Character & Relationship Graph */}
        {activeTab === "characters" && companion.characters.length > 0 ? (
          <section aria-label="Character relationships" className="space-y-4">
            <div className="overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)]">
              <svg
                viewBox="0 0 100 68"
                className="h-64 w-full sm:h-72"
                role="img"
                aria-label="Unlocked character relationship graph"
              >
                {companion.relationships.map((rel) => {
                  const fromChar = characterMap.get(rel.from);
                  const toChar = characterMap.get(rel.to);
                  if (!fromChar || !toChar) {
                    return null;
                  }
                  const connected =
                    selectedCharacter &&
                    (rel.from === selectedCharacter.id || rel.to === selectedCharacter.id);
                  return (
                    <line
                      key={rel.id}
                      x1={fromChar.x}
                      y1={fromChar.y * 0.68}
                      x2={toChar.x}
                      y2={toChar.y * 0.68}
                      stroke={connected ? "var(--accent-solid)" : "var(--border-strong)"}
                      strokeWidth={connected ? 0.75 : 0.4}
                      opacity={selectedCharacter && !connected ? 0.35 : 0.95}
                    />
                  );
                })}

                {companion.characters.map((ch) => {
                  const cy = ch.y * 0.68;
                  const active = selectedCharacter?.id === ch.id;
                  const colorVar = `var(--speaker-accent-${ch.accentIndex})`;
                  return (
                    <g
                      key={ch.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${ch.name}, ${ch.role}`}
                      onClick={() => setSelectedCharacterId(ch.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedCharacterId(ch.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {active ? (
                        <circle
                          cx={ch.x}
                          cy={cy}
                          r="4.3"
                          fill="none"
                          stroke={colorVar}
                          strokeWidth="0.65"
                        />
                      ) : null}
                      <circle
                        cx={ch.x}
                        cy={cy}
                        r="2.6"
                        fill={active ? colorVar : "var(--bg-elevated)"}
                        stroke={colorVar}
                        strokeWidth="0.8"
                      />
                      <text
                        x={ch.x}
                        y={cy + 5.8}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="2.7"
                        fontWeight={active ? "700" : "500"}
                      >
                        {ch.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {companion.characters.map((ch) => {
                const active = selectedCharacter?.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCharacterId(ch.id)}
                    className={cn(
                      "min-h-[44px] rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                    )}
                  >
                    {ch.name}
                    {ch.isNew ? " *" : ""}
                  </button>
                );
              })}
            </div>

            {selectedCharacter ? (
              <div
                aria-live="polite"
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    {selectedCharacter.name}
                  </h4>
                  {selectedCharacter.faction ? (
                    <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                      {selectedCharacter.faction}
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-xs font-medium text-[var(--accent-text)]">
                  {selectedCharacter.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {selectedCharacter.summary}
                </p>

                {selectedCharacterRelations.length > 0 ? (
                  <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Known connections
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-primary)]">
                      {selectedCharacterRelations.map((rel) => (
                        <li key={rel.id}>
                          <span className="font-semibold">{rel.otherName}:</span>{" "}
                          <span className="text-[var(--text-secondary)]">{rel.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {/* TAB 3: Clues, Ships & Terms Codex */}
        {activeTab === "codex" && companion.codex.length > 0 ? (
          <section aria-label="Clues and notes" className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={codexFilter === "all"}
                onClick={() => setCodexFilter("all")}
                className={cn(
                  "min-h-[44px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  codexFilter === "all"
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                All ({companion.codex.length})
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={codexFilter === cat}
                  onClick={() => setCodexFilter(cat)}
                  className={cn(
                    "min-h-[44px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                    codexFilter === cat
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                  )}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            <ul className="space-y-2.5">
              {visibleCodex.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                      {entry.title}
                    </h4>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        {CATEGORY_LABELS[entry.category]}
                      </span>
                      {entry.isNew ? (
                        <span className="rounded-sm bg-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-on-solid)]">
                          Ch. {companion.currentChapter}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {entry.summary}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
    </div>
  );
}

/**
 * Docked desktop sidebar rendered alongside chapter prose so readers can
 * consult the spoiler-free map, character network, and clues without losing
 * sight of the current passage.
 */
export function CompanionDesktopSidebar({
  open,
  onClose,
  storyTitle,
  companion,
  distractionFree = false,
}: CompanionGuideProps) {
  if (!open) {
    return null;
  }

  return (
    <aside
      aria-label="Story Guide"
      className={cn(
        "reader-sidebar-enter hidden w-[400px] shrink-0 flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] sticky lg:flex xl:w-[440px]",
        distractionFree ? "top-0 h-dvh" : "top-[61px] h-[calc(100dvh-61px)]",
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
        <div className="min-w-0">
          <h2 className="font-serif text-lg font-medium text-[var(--text-primary)]">
            Story Guide
          </h2>
          <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
            {storyTitle} · Up to Chapter {companion.currentChapter} (Spoiler-Free)
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Story Guide"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        <CompanionPanelContent
          key={companion.currentChapter}
          companion={companion}
        />
      </div>
    </aside>
  );
}

/**
 * Mobile and tablet bottom-sheet Story Guide wrapper. Should only mount below
 * the desktop breakpoint so body scroll-lock never interferes with side-by-side
 * reading.
 */
export function CompanionMobileSheet({
  open,
  onClose,
  storyTitle,
  companion,
}: CompanionGuideProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Story Guide"
      description={`${storyTitle} · Up to Chapter ${companion.currentChapter} (Spoiler-Free)`}
      side="bottom"
    >
      <CompanionPanelContent
        key={companion.currentChapter}
        companion={companion}
      />
    </Drawer>
  );
}

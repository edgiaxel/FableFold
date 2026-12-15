"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CloseIcon, LockIcon } from "@/components/icons";
import { InteractiveMapViewport } from "@/components/reader/interactive-map-viewport";
import { Drawer } from "@/components/ui/drawer";
import type {
  FilteredCompanionData,
  FilteredMapLocation,
  FilteredMapRoom,
} from "@/lib/reader/companion";
import type { ActiveSceneState } from "@/lib/reader/immersive";
import { cn } from "@/lib/utils";

interface CompanionGuideProps {
  open: boolean;
  onClose: () => void;
  storyTitle: string;
  storySlug?: string;
  companion: FilteredCompanionData;
  activeScene?: ActiveSceneState | null;
  distractionFree?: boolean;
}

type GuideTab = "map" | "characters" | "codex" | "timeline";

interface SelectableMapItem {
  id: string;
  name: string;
  locked: boolean;
  lockedLabel?: string;
  faction?: string;
  summary?: string;
  isNew?: boolean;
  kindLabel?: string;
}

export function CompanionPanelContent({
  companion,
  activeScene,
  storySlug,
  fullPage = false,
  onExpandMap,
}: {
  companion: FilteredCompanionData;
  activeScene?: ActiveSceneState | null;
  storySlug?: string;
  fullPage?: boolean;
  onExpandMap?: () => void;
}) {
  const availableTabs = useMemo(() => {
    const tabs: { id: GuideTab; label: string }[] = [];
    if (companion.map) {
      tabs.push({ id: "map", label: companion.guideConfig.tabs.map });
    }
    if (companion.characters.length > 0) {
      tabs.push({ id: "characters", label: companion.guideConfig.tabs.characters });
    }
    if (companion.codex.length > 0) {
      tabs.push({ id: "codex", label: companion.guideConfig.tabs.codex });
    }
    if (companion.timeline.length > 0) {
      tabs.push({ id: "timeline", label: companion.guideConfig.tabs.timeline });
    }
    return tabs;
  }, [companion]);

  const [activeTab, setActiveTab] = useState<GuideTab>(
    () => availableTabs[0]?.id ?? "map",
  );

  // Merge rooms & locations for unified detail selection
  const allMapItems = useMemo<SelectableMapItem[]>(() => {
    if (!companion.map) {
      return [];
    }
    const items: SelectableMapItem[] = [];
    for (const room of companion.map.rooms as FilteredMapRoom[]) {
      if (room.locked) {
        items.push({
          id: room.id,
          name: room.lockedLabel,
          locked: true,
          lockedLabel: room.lockedLabel,
        });
      } else {
        items.push({
          id: room.id,
          name: room.name,
          locked: false,
          faction: room.faction,
          summary: room.summary,
          isNew: room.isNew,
          kindLabel: room.kind,
        });
      }
    }
    for (const loc of companion.map.locations as FilteredMapLocation[]) {
      if (loc.locked) {
        items.push({
          id: loc.id,
          name: loc.lockedLabel,
          locked: true,
          lockedLabel: loc.lockedLabel,
        });
      } else {
        items.push({
          id: loc.id,
          name: loc.name,
          locked: false,
          faction: loc.faction,
          summary: loc.summary,
          isNew: loc.isNew,
          kindLabel: loc.kind,
        });
      }
    }
    return items;
  }, [companion.map]);

  const [manualSelectedMapId, setManualSelectedMapId] = useState<string>("");
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(
    () =>
      companion.characters.find((ch) => ch.isNew)?.id ??
      companion.characters[0]?.id ??
      "",
  );
  const [codexFilter, setCodexFilter] = useState<string>("all");
  const [expandedMapOpen, setExpandedMapOpen] = useState(false);

  const activeLocationId = activeScene?.locationId;
  const selectedMapItem = useMemo(() => {
    if (manualSelectedMapId) {
      const found = allMapItems.find((item) => item.id === manualSelectedMapId);
      if (found) {
        return found;
      }
    }
    if (activeLocationId) {
      const fromScene = allMapItems.find((item) => item.id === activeLocationId);
      if (fromScene) {
        return fromScene;
      }
    }
    return (
      allMapItems.find((item) => !item.locked && item.isNew) ??
      allMapItems[0] ??
      null
    );
  }, [manualSelectedMapId, activeLocationId, allMapItems]);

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

  const categoryLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of companion.guideConfig.codexCategories) {
      map.set(cat.id, cat.label);
    }
    return map;
  }, [companion.guideConfig.codexCategories]);

  const visibleCodex = useMemo(() => {
    if (codexFilter === "all") {
      return companion.codex;
    }
    return companion.codex.filter((item) => item.category === codexFilter);
  }, [companion.codex, codexFilter]);

  const handleSelectCharacterFromMap = (characterId: string) => {
    setSelectedCharacterId(characterId);
    setActiveTab("characters");
  };

  return (
    <div className="space-y-5 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs">
        <span className="font-medium text-[var(--text-primary)]">
          Unlocked:{" "}
          {companion.stats.totalRooms > 0
            ? `${companion.stats.unlockedRooms}/${companion.stats.totalRooms} rooms · `
            : ""}
          {companion.stats.unlockedLocations}/{companion.stats.totalLocations} areas ·{" "}
          {companion.stats.unlockedCharacters} characters · {companion.stats.unlockedCodex} entries
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {companion.stats.newCountInChapter > 0 ? (
            <span className="rounded-sm bg-[var(--accent-solid)] px-2 py-0.5 font-semibold text-[var(--accent-on-solid)]">
              +{companion.stats.newCountInChapter} new in Ch. {companion.currentChapter}
            </span>
          ) : null}
          {storySlug && !fullPage ? (
            <Link
              href={`/stories/${storySlug}/guide?chapter=${companion.currentChapter}`}
              className="font-medium text-[var(--accent-text)] underline underline-offset-4 hover:opacity-80"
            >
              Full page
            </Link>
          ) : null}
        </div>
      </div>

      {activeScene?.label ? (
        <div className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs">
          <span className="text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--accent-text)]">Now reading:</span>{" "}
            {activeScene.label}
          </span>
        </div>
      ) : null}

      {/* Dynamic Tab Switcher */}
      <div
        role="tablist"
        aria-label="Story Guide sections"
        className={cn(
          "grid gap-2",
          availableTabs.length >= 4
            ? "grid-cols-2 sm:grid-cols-4"
            : availableTabs.length === 3
              ? "grid-cols-3"
              : "grid-cols-2",
        )}
      >
        {availableTabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex min-h-[44px] items-center justify-center rounded-md border px-2 py-2 text-center text-xs font-medium transition-colors sm:text-sm",
                active
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Interactive Pannable & Scene-Synced Map / Floorplan */}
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

          <InteractiveMapViewport
            map={companion.map}
            characters={companion.characters}
            activeScene={activeScene}
            selectedId={selectedMapItem?.id ?? ""}
            onSelectLocationOrRoom={(id) => setManualSelectedMapId(id)}
            onSelectCharacter={handleSelectCharacterFromMap}
            onExpandRequest={
              fullPage
                ? undefined
                : onExpandMap ?? (() => setExpandedMapOpen(true))
            }
            expanded={fullPage}
            heightClassName={fullPage ? "h-[58dvh] sm:h-[66dvh]" : undefined}
          />

          {/* Accessible location/room pills */}
          <div className="flex flex-wrap gap-1.5">
            {allMapItems.map((item) => {
              const active = selectedMapItem?.id === item.id;
              const isCurrent = activeScene?.locationId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setManualSelectedMapId(item.id)}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                      : item.locked
                        ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
                        : isCurrent
                          ? "border-[var(--accent-solid)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                  )}
                >
                  {item.locked ? (
                    <>
                      <LockIcon className="h-3.5 w-3.5" />
                      <span>{item.lockedLabel}</span>
                    </>
                  ) : (
                    <span>
                      {item.name}
                      {item.isNew ? " *" : ""}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Location / Room Details */}
          {selectedMapItem ? (
            <div
              aria-live="polite"
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
            >
              {selectedMapItem.locked ? (
                <div className="flex items-start gap-2.5">
                  <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {selectedMapItem.lockedLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Uncharted area. Keep reading later chapters to unlock details without spoilers.
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                      {selectedMapItem.name}
                    </h4>
                    {selectedMapItem.faction ? (
                      <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        {selectedMapItem.faction}
                      </span>
                    ) : null}
                    {activeScene?.locationId === selectedMapItem.id ? (
                      <span className="rounded-sm border border-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-text)]">
                        Current scene
                      </span>
                    ) : null}
                    {selectedMapItem.isNew ? (
                      <span className="rounded-sm bg-[var(--accent-solid)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-on-solid)]">
                        Updated
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {selectedMapItem.summary}
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* TAB 2: Scrollable Character & Relationship Graph */}
      {activeTab === "characters" && companion.characters.length > 0 ? (
        <section aria-label="Character relationships" className="space-y-4">
          <div className="overflow-auto rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)]">
            <svg
              viewBox="0 0 110 74"
              className={cn(
                "block min-w-[380px] sm:min-w-full",
                fullPage ? "h-80 sm:h-[420px]" : "h-64 sm:h-72",
              )}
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
                    x1={fromChar.x * 1.1}
                    y1={fromChar.y * 0.72}
                    x2={toChar.x * 1.1}
                    y2={toChar.y * 0.72}
                    stroke={connected ? "var(--accent-solid)" : "var(--border-strong)"}
                    strokeWidth={connected ? 0.75 : 0.4}
                    opacity={selectedCharacter && !connected ? 0.32 : 0.95}
                  />
                );
              })}

              {companion.characters.map((ch) => {
                const cx = ch.x * 1.1;
                const cy = ch.y * 0.72;
                const active = selectedCharacter?.id === ch.id;
                const inScene = Boolean(
                  activeScene?.activeCharacters?.some(
                    (s) =>
                      s.trim().toLowerCase() === ch.id.toLowerCase() ||
                      s.trim().toLowerCase() === ch.name.toLowerCase(),
                  ),
                );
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
                    {active || inScene ? (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="4.3"
                        fill="none"
                        stroke={colorVar}
                        strokeWidth={active ? "0.65" : "0.45"}
                        strokeDasharray={!active && inScene ? "1.1 0.8" : undefined}
                      />
                    ) : null}
                    <circle
                      cx={cx}
                      cy={cy}
                      r="2.6"
                      fill={active ? colorVar : "var(--bg-elevated)"}
                      stroke={colorVar}
                      strokeWidth="0.8"
                    />
                    <text
                      x={cx}
                      y={cy + 5.7}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="2.6"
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
                    "min-h-[40px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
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

      {/* TAB 3: Dynamic Story Codex */}
      {activeTab === "codex" && companion.codex.length > 0 ? (
        <section aria-label={companion.guideConfig.tabs.codex} className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={codexFilter === "all"}
              onClick={() => setCodexFilter("all")}
              className={cn(
                "min-h-[40px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                codexFilter === "all"
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              All ({companion.codex.length})
            </button>
            {companion.guideConfig.codexCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={codexFilter === cat.id}
                onClick={() => setCodexFilter(cat.id)}
                className={cn(
                  "min-h-[40px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  codexFilter === cat.id
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                {cat.label}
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
                      {categoryLabelMap.get(entry.category) ?? entry.category}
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

      {/* TAB 4: Spoiler-Free Story Timeline */}
      {activeTab === "timeline" && companion.timeline.length > 0 ? (
        <section aria-label={companion.guideConfig.tabs.timeline} className="space-y-3">
          <ol className="relative space-y-3 border-l border-[var(--border-strong)] pl-4">
            {companion.timeline.map((item) => (
              <li
                key={item.id}
                className="relative rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[21px] top-4 h-2.5 w-2.5 rounded-full border",
                    item.isNew
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-elevated)]",
                  )}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                    {item.dateLabel}
                  </span>
                  <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                    Ch. {item.unlockChapter}
                  </span>
                </div>
                <h4 className="mt-1 font-serif text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                  {item.summary}
                </p>
                {item.characterIds.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.characterIds.map((cid) => {
                      const ch = characterMap.get(cid);
                      if (!ch) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => {
                            setSelectedCharacterId(cid);
                            setActiveTab("characters");
                          }}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          {ch.name}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* Full-Viewport Expanded Map Modal (when triggered inside Reader sidebar/sheet) */}
      {!fullPage && companion.map ? (
        <Drawer
          open={expandedMapOpen}
          onClose={() => setExpandedMapOpen(false)}
          title={companion.map.title}
          description={`Up to Chapter ${companion.currentChapter} · Drag to pan or zoom`}
          side="center"
          size="wide"
        >
          <div className="space-y-4 font-sans">
            <InteractiveMapViewport
              map={companion.map}
              characters={companion.characters}
              activeScene={activeScene}
              selectedId={selectedMapItem?.id ?? ""}
              onSelectLocationOrRoom={(id) => setManualSelectedMapId(id)}
              onSelectCharacter={(cid) => {
                setExpandedMapOpen(false);
                handleSelectCharacterFromMap(cid);
              }}
              expanded
              heightClassName="h-[52dvh] sm:h-[60dvh]"
            />
            {selectedMapItem ? (
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-sm">
                <p className="font-serif font-semibold text-[var(--text-primary)]">
                  {selectedMapItem.locked ? selectedMapItem.lockedLabel : selectedMapItem.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {selectedMapItem.locked
                    ? "Uncharted area. Keep reading later chapters to unlock details without spoilers."
                    : selectedMapItem.summary}
                </p>
              </div>
            ) : null}
          </div>
        </Drawer>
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
  storySlug,
  companion,
  activeScene,
  distractionFree = false,
}: CompanionGuideProps) {
  if (!open) {
    return null;
  }

  return (
    <aside
      aria-label="Story Guide"
      className={cn(
        "reader-sidebar-enter hidden w-[420px] shrink-0 flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] sticky lg:flex xl:w-[460px]",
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
          activeScene={activeScene}
          storySlug={storySlug}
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
  storySlug,
  companion,
  activeScene,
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
        activeScene={activeScene}
        storySlug={storySlug}
      />
    </Drawer>
  );
}

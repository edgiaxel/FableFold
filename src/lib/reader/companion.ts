import { getSpeakerAccentIndex } from "@/lib/reader/immersive";

export interface CompanionTerrainPath {
  d: string;
  kind: "land" | "water" | "current" | "border";
}

export interface CompanionLocationUpdate {
  chapter: number;
  summary?: string;
  faction?: string;
}

export interface CompanionLocationDef {
  id: string;
  name: string;
  x: number;
  y: number;
  unlockChapter: number;
  kind?: "port" | "capital" | "reef" | "sea" | "landmark";
  faction?: string;
  summary: string;
  lockedLabel?: string;
  updates?: CompanionLocationUpdate[];
}

export interface CompanionRouteDef {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  unlockChapter: number;
}

export interface CompanionCharacterUpdate {
  chapter: number;
  role?: string;
  faction?: string;
  summary?: string;
}

export interface CompanionCharacterDef {
  id: string;
  name: string;
  role: string;
  faction?: string;
  accentIndex?: number;
  x: number;
  y: number;
  unlockChapter: number;
  summary: string;
  updates?: CompanionCharacterUpdate[];
}

export interface CompanionRelationshipUpdate {
  chapter: number;
  label: string;
}

export interface CompanionRelationshipDef {
  id: string;
  from: string;
  to: string;
  label: string;
  unlockChapter: number;
  updates?: CompanionRelationshipUpdate[];
}

export interface CompanionCodexUpdate {
  chapter: number;
  summary: string;
}

export type CodexCategory = "ship" | "clue" | "faction" | "term";

export interface CompanionCodexDef {
  id: string;
  title: string;
  category: CodexCategory;
  unlockChapter: number;
  summary: string;
  updates?: CompanionCodexUpdate[];
}

export interface StoryCompanionData {
  map?: {
    title: string;
    subtitle?: string;
    terrainPaths?: CompanionTerrainPath[];
    locations: CompanionLocationDef[];
    routes?: CompanionRouteDef[];
  };
  characters?: CompanionCharacterDef[];
  relationships?: CompanionRelationshipDef[];
  codex?: CompanionCodexDef[];
}

export interface UnlockedMapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  locked: false;
  kind: "port" | "capital" | "reef" | "sea" | "landmark";
  faction?: string;
  summary: string;
  isNew: boolean;
}

export interface LockedMapLocation {
  id: string;
  x: number;
  y: number;
  locked: true;
  lockedLabel: string;
}

export type FilteredMapLocation = UnlockedMapLocation | LockedMapLocation;

export interface FilteredMapRoute {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed: boolean;
  isNew: boolean;
}

export interface FilteredCompanionCharacter {
  id: string;
  name: string;
  role: string;
  faction?: string;
  accentIndex: number;
  x: number;
  y: number;
  summary: string;
  isNew: boolean;
}

export interface FilteredCompanionRelationship {
  id: string;
  from: string;
  to: string;
  label: string;
  isNew: boolean;
}

export interface FilteredCompanionCodexEntry {
  id: string;
  title: string;
  category: CodexCategory;
  summary: string;
  unlockChapter: number;
  isNew: boolean;
}

export interface FilteredCompanionData {
  currentChapter: number;
  map: {
    title: string;
    subtitle?: string;
    terrainPaths: CompanionTerrainPath[];
    locations: FilteredMapLocation[];
    routes: FilteredMapRoute[];
  } | null;
  characters: FilteredCompanionCharacter[];
  relationships: FilteredCompanionRelationship[];
  codex: FilteredCompanionCodexEntry[];
  stats: {
    unlockedLocations: number;
    totalLocations: number;
    unlockedCharacters: number;
    unlockedCodex: number;
    newCountInChapter: number;
  };
}

function clampCoord(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return 50;
  }
  return Math.min(95, Math.max(5, Math.round(n * 10) / 10));
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function resolveLatestChapterUpdate<T extends { chapter: number }>(
  updates: T[] | undefined,
  currentChapter: number,
): { latest: T | null; updatedThisChapter: boolean } {
  if (!Array.isArray(updates) || updates.length === 0) {
    return { latest: null, updatedThisChapter: false };
  }

  let best: T | null = null;
  let updatedThisChapter = false;

  for (const upd of updates) {
    if (typeof upd.chapter !== "number" || upd.chapter > currentChapter) {
      continue;
    }
    if (upd.chapter === currentChapter) {
      updatedThisChapter = true;
    }
    if (!best || upd.chapter >= best.chapter) {
      best = upd;
    }
  }

  return { latest: best, updatedThisChapter };
}

export function filterCompanionForChapter(
  raw: unknown,
  currentChapter: number,
): FilteredCompanionData | null {
  if (!isObjectRecord(raw) || !Number.isInteger(currentChapter) || currentChapter < 1) {
    return null;
  }

  const typed = raw as StoryCompanionData;
  let newCountInChapter = 0;

  let filteredMap: FilteredCompanionData["map"] = null;
  let unlockedLocationsCount = 0;
  let totalLocationsCount = 0;

  if (typed.map && Array.isArray(typed.map.locations) && typed.map.locations.length > 0) {
    const unlockedIds = new Set<string>();
    const locations: FilteredMapLocation[] = [];

    for (const loc of typed.map.locations) {
      if (!loc || typeof loc.id !== "string") {
        continue;
      }
      totalLocationsCount++;
      const x = clampCoord(loc.x);
      const y = clampCoord(loc.y);

      if (typeof loc.unlockChapter === "number" && loc.unlockChapter <= currentChapter) {
        unlockedIds.add(loc.id);
        unlockedLocationsCount++;

        const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
          loc.updates,
          currentChapter,
        );
        const isNew = loc.unlockChapter === currentChapter || updatedThisChapter;
        if (isNew) {
          newCountInChapter++;
        }

        locations.push({
          id: loc.id,
          name: loc.name,
          x,
          y,
          locked: false,
          kind: loc.kind ?? "landmark",
          faction: latest?.faction ?? loc.faction,
          summary: latest?.summary ?? loc.summary,
          isNew,
        });
      } else {
        // Strip every identifying/story field for locked locations so zero spoilers reach the client.
        locations.push({
          id: loc.id,
          x,
          y,
          locked: true,
          lockedLabel: loc.lockedLabel?.trim() || "Uncharted Area",
        });
      }
    }

    const routes: FilteredMapRoute[] = [];
    if (Array.isArray(typed.map.routes)) {
      for (const route of typed.map.routes) {
        if (
          route &&
          typeof route.unlockChapter === "number" &&
          route.unlockChapter <= currentChapter &&
          unlockedIds.has(route.from) &&
          unlockedIds.has(route.to)
        ) {
          routes.push({
            id: route.id,
            from: route.from,
            to: route.to,
            label: route.label,
            dashed: Boolean(route.dashed),
            isNew: route.unlockChapter === currentChapter,
          });
        }
      }
    }

    const validTerrainKinds = new Set(["land", "water", "current", "border"]);
    const terrainPaths: CompanionTerrainPath[] = Array.isArray(typed.map.terrainPaths)
      ? typed.map.terrainPaths.filter(
          (tp): tp is CompanionTerrainPath =>
            Boolean(tp && typeof tp.d === "string" && validTerrainKinds.has(tp.kind)),
        )
      : [];

    filteredMap = {
      title: typed.map.title?.trim() || "Story Map",
      subtitle: typed.map.subtitle?.trim() || undefined,
      terrainPaths,
      locations,
      routes,
    };
  }

  const unlockedCharIds = new Set<string>();
  const characters: FilteredCompanionCharacter[] = [];

  if (Array.isArray(typed.characters)) {
    for (const ch of typed.characters) {
      if (!ch || typeof ch.id !== "string" || typeof ch.unlockChapter !== "number") {
        continue;
      }
      if (ch.unlockChapter > currentChapter) {
        continue;
      }
      unlockedCharIds.add(ch.id);

      const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
        ch.updates,
        currentChapter,
      );
      const isNew = ch.unlockChapter === currentChapter || updatedThisChapter;
      if (isNew) {
        newCountInChapter++;
      }

      characters.push({
        id: ch.id,
        name: ch.name,
        role: latest?.role ?? ch.role,
        faction: latest?.faction ?? ch.faction,
        accentIndex:
          typeof ch.accentIndex === "number" && Number.isFinite(ch.accentIndex)
            ? Math.abs(Math.floor(ch.accentIndex)) % 8
            : getSpeakerAccentIndex(ch.name),
        x: clampCoord(ch.x),
        y: clampCoord(ch.y),
        summary: latest?.summary ?? ch.summary,
        isNew,
      });
    }
  }

  const relationships: FilteredCompanionRelationship[] = [];
  if (Array.isArray(typed.relationships)) {
    for (const rel of typed.relationships) {
      if (!rel || typeof rel.unlockChapter !== "number") {
        continue;
      }
      if (
        rel.unlockChapter > currentChapter ||
        !unlockedCharIds.has(rel.from) ||
        !unlockedCharIds.has(rel.to)
      ) {
        continue;
      }

      const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
        rel.updates,
        currentChapter,
      );

      relationships.push({
        id: rel.id,
        from: rel.from,
        to: rel.to,
        label: latest?.label ?? rel.label,
        isNew: rel.unlockChapter === currentChapter || updatedThisChapter,
      });
    }
  }

  const validCategories = new Set<CodexCategory>(["ship", "clue", "faction", "term"]);
  const codex: FilteredCompanionCodexEntry[] = [];
  if (Array.isArray(typed.codex)) {
    for (const entry of typed.codex) {
      if (!entry || typeof entry.unlockChapter !== "number") {
        continue;
      }
      if (entry.unlockChapter > currentChapter) {
        continue;
      }

      const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
        entry.updates,
        currentChapter,
      );
      const isNew = entry.unlockChapter === currentChapter || updatedThisChapter;
      if (isNew) {
        newCountInChapter++;
      }

      codex.push({
        id: entry.id,
        title: entry.title,
        category: validCategories.has(entry.category) ? entry.category : "term",
        summary: latest?.summary ?? entry.summary,
        unlockChapter: entry.unlockChapter,
        isNew,
      });
    }
  }

  if (!filteredMap && characters.length === 0 && codex.length === 0) {
    return null;
  }

  return {
    currentChapter,
    map: filteredMap,
    characters,
    relationships,
    codex,
    stats: {
      unlockedLocations: unlockedLocationsCount,
      totalLocations: totalLocationsCount,
      unlockedCharacters: characters.length,
      unlockedCodex: codex.length,
      newCountInChapter,
    },
  };
}

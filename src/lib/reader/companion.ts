import { getSpeakerAccentIndex } from "@/lib/reader/immersive";

export interface CompanionTerrainPath {
  d: string;
  kind: "land" | "water" | "current" | "border";
  levelId?: string;
}

export type CompanionLocationKind =
  | "port"
  | "capital"
  | "reef"
  | "sea"
  | "landmark"
  | "ship"
  | "fleet"
  | "van"
  | "car"
  | "train"
  | "house"
  | "room"
  | "stair"
  | "well"
  | "camp"
  | "bunker";

export type CompanionMapMode = "world" | "sea" | "floorplan" | "location";

export interface CompanionMapLevelDef {
  id: string;
  label: string;
  order: number;
  unlockChapter?: number;
}

export interface CompanionRoomDoorDef {
  side: "n" | "s" | "e" | "w";
  offset?: number;
}

export type CompanionRoomKind =
  | "room"
  | "hall"
  | "stair"
  | "exterior"
  | "restricted"
  | "water";

export interface CompanionRoomUpdate {
  chapter: number;
  name?: string;
  summary?: string;
  faction?: string;
  kind?: CompanionRoomKind;
}

export interface CompanionRoomDef {
  id: string;
  name: string;
  levelId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: CompanionRoomKind;
  doors?: CompanionRoomDoorDef[];
  unlockChapter: number;
  lockedLabel?: string;
  hiddenUntilUnlock?: boolean;
  faction?: string;
  summary: string;
  updates?: CompanionRoomUpdate[];
}

export interface CompanionLocationUpdate {
  chapter: number;
  summary?: string;
  faction?: string;
  x?: number;
  y?: number;
  levelId?: string;
}

export interface CompanionLocationDef {
  id: string;
  name: string;
  x: number;
  y: number;
  levelId?: string;
  unlockChapter: number;
  kind?: CompanionLocationKind;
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
  levelId?: string;
  unlockChapter: number;
}

export interface CompanionCharacterUpdate {
  chapter: number;
  role?: string;
  faction?: string;
  summary?: string;
  locationId?: string;
  levelId?: string;
  mapX?: number;
  mapY?: number;
}

export interface CompanionCharacterDef {
  id: string;
  name: string;
  role: string;
  faction?: string;
  accentIndex?: number;
  x: number;
  y: number;
  locationId?: string;
  levelId?: string;
  mapX?: number;
  mapY?: number;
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

export type CodexCategory = string;

export interface CompanionCodexCategoryDef {
  id: string;
  label: string;
}

export interface CompanionGuideConfig {
  tabs?: {
    map?: string;
    characters?: string;
    codex?: string;
    timeline?: string;
  };
  codexCategories?: CompanionCodexCategoryDef[];
}

export interface CompanionCodexDef {
  id: string;
  title: string;
  category: CodexCategory;
  unlockChapter: number;
  summary: string;
  updates?: CompanionCodexUpdate[];
}

export interface CompanionTimelineUpdate {
  chapter: number;
  title?: string;
  summary?: string;
}

export interface CompanionTimelineDef {
  id: string;
  dateLabel: string;
  title: string;
  summary: string;
  locationId?: string;
  characterIds?: string[];
  unlockChapter: number;
  updates?: CompanionTimelineUpdate[];
}

export interface StoryCompanionData {
  guideConfig?: CompanionGuideConfig;
  map?: {
    title: string;
    subtitle?: string;
    mode?: CompanionMapMode;
    levels?: CompanionMapLevelDef[];
    rooms?: CompanionRoomDef[];
    terrainPaths?: CompanionTerrainPath[];
    locations: CompanionLocationDef[];
    routes?: CompanionRouteDef[];
  };
  characters?: CompanionCharacterDef[];
  relationships?: CompanionRelationshipDef[];
  codex?: CompanionCodexDef[];
  timeline?: CompanionTimelineDef[];
}

export interface FilteredMapLevel {
  id: string;
  label: string;
  order: number;
}

export interface UnlockedMapRoom {
  id: string;
  name: string;
  levelId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  locked: false;
  kind: CompanionRoomKind;
  doors: CompanionRoomDoorDef[];
  faction?: string;
  summary: string;
  isNew: boolean;
}

export interface LockedMapRoom {
  id: string;
  levelId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  locked: true;
  lockedLabel: string;
}

export type FilteredMapRoom = UnlockedMapRoom | LockedMapRoom;

export interface UnlockedMapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  levelId?: string;
  locked: false;
  kind: CompanionLocationKind;
  faction?: string;
  summary: string;
  isNew: boolean;
}

export interface LockedMapLocation {
  id: string;
  x: number;
  y: number;
  levelId?: string;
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
  levelId?: string;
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
  locationId?: string;
  levelId?: string;
  mapX?: number;
  mapY?: number;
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

export interface FilteredCompanionTimelineEntry {
  id: string;
  dateLabel: string;
  title: string;
  summary: string;
  locationId?: string;
  characterIds: string[];
  unlockChapter: number;
  isNew: boolean;
}

export interface FilteredCompanionData {
  currentChapter: number;
  guideConfig: {
    tabs: {
      map: string;
      characters: string;
      codex: string;
      timeline: string;
    };
    codexCategories: CompanionCodexCategoryDef[];
  };
  map: {
    title: string;
    subtitle?: string;
    mode: CompanionMapMode;
    levels: FilteredMapLevel[];
    rooms: FilteredMapRoom[];
    terrainPaths: CompanionTerrainPath[];
    locations: FilteredMapLocation[];
    routes: FilteredMapRoute[];
  } | null;
  characters: FilteredCompanionCharacter[];
  relationships: FilteredCompanionRelationship[];
  codex: FilteredCompanionCodexEntry[];
  timeline: FilteredCompanionTimelineEntry[];
  stats: {
    unlockedLocations: number;
    totalLocations: number;
    unlockedRooms: number;
    totalRooms: number;
    unlockedCharacters: number;
    unlockedCodex: number;
    unlockedTimeline: number;
    newCountInChapter: number;
  };
}

const DEFAULT_CATEGORY_LABELS: Record<string, string> = {
  ship: "Ships",
  clue: "Clues",
  faction: "Factions",
  term: "Notes",
};

function formatFallbackCategoryLabel(categoryId: string): string {
  if (DEFAULT_CATEGORY_LABELS[categoryId]) {
    return DEFAULT_CATEGORY_LABELS[categoryId];
  }
  return categoryId
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function clampCoord(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return 50;
  }
  return Math.min(95, Math.max(5, Math.round(n * 10) / 10));
}

function clampBoxCoord(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return fallback;
  }
  return Math.min(98, Math.max(2, Math.round(n * 10) / 10));
}

function clampDimension(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) {
    return fallback;
  }
  return Math.min(96, Math.max(4, Math.round(n * 10) / 10));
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

  if (
    typed.map &&
    ((Array.isArray(typed.map.locations) && typed.map.locations.length > 0) ||
      (Array.isArray(typed.map.rooms) && typed.map.rooms.length > 0))
  ) {
    const validModes = new Set<CompanionMapMode>(["world", "sea", "floorplan", "location"]);
    const mapMode: CompanionMapMode =
      typed.map.mode && validModes.has(typed.map.mode) ? typed.map.mode : "world";

    const unlockedLevelIds = new Set<string>();
    const levels: FilteredMapLevel[] = [];
    if (Array.isArray(typed.map.levels)) {
      const sorted = [...typed.map.levels]
        .filter(
          (lvl) =>
            lvl &&
            typeof lvl.id === "string" &&
            typeof lvl.label === "string" &&
            (lvl.unlockChapter === undefined || lvl.unlockChapter <= currentChapter),
        )
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      for (const lvl of sorted) {
        unlockedLevelIds.add(lvl.id);
        levels.push({
          id: lvl.id,
          label: lvl.label.trim(),
          order: typeof lvl.order === "number" ? lvl.order : levels.length,
        });
      }
    }

    const validRoomKinds = new Set<CompanionRoomKind>([
      "room",
      "hall",
      "stair",
      "exterior",
      "restricted",
      "water",
    ]);
    const rooms: FilteredMapRoom[] = [];
    if (Array.isArray(typed.map.rooms)) {
      for (const room of typed.map.rooms) {
        if (!room || typeof room.id !== "string" || typeof room.levelId !== "string") {
          continue;
        }
        if (levels.length > 0 && !unlockedLevelIds.has(room.levelId)) {
          continue;
        }
        const rx = clampBoxCoord(room.x, 10);
        const ry = clampBoxCoord(room.y, 10);
        const rw = clampDimension(room.w, 16);
        const rh = clampDimension(room.h, 14);

        if (typeof room.unlockChapter === "number" && room.unlockChapter <= currentChapter) {
          const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
            room.updates,
            currentChapter,
          );
          const isNew = room.unlockChapter === currentChapter || updatedThisChapter;
          if (isNew) {
            newCountInChapter++;
          }
          const resolvedKind = latest?.kind ?? room.kind ?? "room";
          rooms.push({
            id: room.id,
            name: latest?.name ?? room.name,
            levelId: room.levelId,
            x: rx,
            y: ry,
            w: rw,
            h: rh,
            locked: false,
            kind: validRoomKinds.has(resolvedKind) ? resolvedKind : "room",
            doors: Array.isArray(room.doors)
              ? room.doors.filter(
                  (d) =>
                    d &&
                    (d.side === "n" || d.side === "s" || d.side === "e" || d.side === "w"),
                )
              : [],
            faction: latest?.faction ?? room.faction,
            summary: latest?.summary ?? room.summary,
            isNew,
          });
        } else if (!room.hiddenUntilUnlock) {
          rooms.push({
            id: room.id,
            levelId: room.levelId,
            x: rx,
            y: ry,
            w: rw,
            h: rh,
            locked: true,
            lockedLabel: room.lockedLabel?.trim() || "Sealed Area",
          });
        }
      }
    }

    const unlockedIds = new Set<string>();
    const locations: FilteredMapLocation[] = [];

    for (const loc of typed.map.locations ?? []) {
      if (!loc || typeof loc.id !== "string") {
        continue;
      }
      if (loc.levelId && levels.length > 0 && !unlockedLevelIds.has(loc.levelId)) {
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

        const resolvedLevelId = latest?.levelId ?? loc.levelId;
        const resolvedX = latest?.x !== undefined ? clampCoord(latest.x) : x;
        const resolvedY = latest?.y !== undefined ? clampCoord(latest.y) : y;

        locations.push({
          id: loc.id,
          name: loc.name,
          x: resolvedX,
          y: resolvedY,
          ...(resolvedLevelId ? { levelId: resolvedLevelId } : {}),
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
          ...(loc.levelId ? { levelId: loc.levelId } : {}),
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
          if (route.levelId && levels.length > 0 && !unlockedLevelIds.has(route.levelId)) {
            continue;
          }
          routes.push({
            id: route.id,
            from: route.from,
            to: route.to,
            label: route.label,
            dashed: Boolean(route.dashed),
            levelId: route.levelId,
            isNew: route.unlockChapter === currentChapter,
          });
        }
      }
    }

    const validTerrainKinds = new Set(["land", "water", "current", "border"]);
    const terrainPaths: CompanionTerrainPath[] = Array.isArray(typed.map.terrainPaths)
      ? typed.map.terrainPaths.filter(
          (tp): tp is CompanionTerrainPath =>
            Boolean(
              tp &&
                typeof tp.d === "string" &&
                validTerrainKinds.has(tp.kind) &&
                (!tp.levelId || levels.length === 0 || unlockedLevelIds.has(tp.levelId)),
            ),
        )
      : [];

    filteredMap = {
      title: typed.map.title?.trim() || "Story Map",
      subtitle: typed.map.subtitle?.trim() || undefined,
      mode: mapMode,
      levels,
      rooms,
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

      const resolvedLocationId = latest?.locationId ?? ch.locationId;
      const resolvedLevelId = latest?.levelId ?? ch.levelId;
      const resolvedMapX =
        latest?.mapX !== undefined
          ? clampCoord(latest.mapX)
          : ch.mapX !== undefined
            ? clampCoord(ch.mapX)
            : undefined;
      const resolvedMapY =
        latest?.mapY !== undefined
          ? clampCoord(latest.mapY)
          : ch.mapY !== undefined
            ? clampCoord(ch.mapY)
            : undefined;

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
        locationId: resolvedLocationId,
        levelId: resolvedLevelId,
        mapX: resolvedMapX,
        mapY: resolvedMapY,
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

  const codex: FilteredCompanionCodexEntry[] = [];
  const seenCategories = new Set<string>();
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

      const category =
        typeof entry.category === "string" && entry.category.trim()
          ? entry.category.trim().toLowerCase()
          : "note";
      seenCategories.add(category);

      codex.push({
        id: entry.id,
        title: entry.title,
        category,
        summary: latest?.summary ?? entry.summary,
        unlockChapter: entry.unlockChapter,
        isNew,
      });
    }
  }

  const timeline: FilteredCompanionTimelineEntry[] = [];
  if (Array.isArray(typed.timeline)) {
    for (const item of typed.timeline) {
      if (!item || typeof item.id !== "string" || typeof item.unlockChapter !== "number") {
        continue;
      }
      if (item.unlockChapter > currentChapter) {
        continue;
      }

      const { latest, updatedThisChapter } = resolveLatestChapterUpdate(
        item.updates,
        currentChapter,
      );
      const isNew = item.unlockChapter === currentChapter || updatedThisChapter;
      if (isNew) {
        newCountInChapter++;
      }

      timeline.push({
        id: item.id,
        dateLabel: item.dateLabel,
        title: latest?.title ?? item.title,
        summary: latest?.summary ?? item.summary,
        locationId: item.locationId,
        characterIds: Array.isArray(item.characterIds)
          ? item.characterIds.filter((id) => unlockedCharIds.has(id))
          : [],
        unlockChapter: item.unlockChapter,
        isNew,
      });
    }
  }

  if (!filteredMap && characters.length === 0 && codex.length === 0 && timeline.length === 0) {
    return null;
  }

  const configuredCategories: CompanionCodexCategoryDef[] = [];
  const configuredIds = new Set<string>();
  if (Array.isArray(typed.guideConfig?.codexCategories)) {
    for (const cat of typed.guideConfig.codexCategories) {
      if (cat && typeof cat.id === "string" && cat.id.trim() && typeof cat.label === "string" && cat.label.trim()) {
        const id = cat.id.trim().toLowerCase();
        if (seenCategories.has(id) && !configuredIds.has(id)) {
          configuredIds.add(id);
          configuredCategories.push({ id, label: cat.label.trim() });
        }
      }
    }
  }
  for (const id of seenCategories) {
    if (!configuredIds.has(id)) {
      configuredCategories.push({ id, label: formatFallbackCategoryLabel(id) });
    }
  }

  const tabsConfig = {
    map: typed.guideConfig?.tabs?.map?.trim() || "Map",
    characters: typed.guideConfig?.tabs?.characters?.trim() || "Characters",
    codex: typed.guideConfig?.tabs?.codex?.trim() || "Notes & Clues",
    timeline: typed.guideConfig?.tabs?.timeline?.trim() || "Timeline",
  };

    const unlockedRoomsCount = filteredMap?.rooms.filter((r) => !r.locked).length ?? 0;
    const totalRoomsCount = filteredMap?.rooms.length ?? 0;

    return {
    currentChapter,
    guideConfig: {
      tabs: tabsConfig,
      codexCategories: configuredCategories,
    },
    map: filteredMap,
    characters,
    relationships,
    codex,
    timeline,
    stats: {
      unlockedLocations:
        totalLocationsCount > 0 ? unlockedLocationsCount : unlockedRoomsCount,
      totalLocations:
        totalLocationsCount > 0 ? totalLocationsCount : totalRoomsCount,
      unlockedRooms: unlockedRoomsCount,
      totalRooms: totalRoomsCount,
      unlockedCharacters: characters.length,
      unlockedCodex: codex.length,
      unlockedTimeline: timeline.length,
      newCountInChapter,
    },
  };
}

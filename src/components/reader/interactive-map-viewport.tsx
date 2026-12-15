"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { LockIcon } from "@/components/icons";
import type {
  CompanionLocationKind,
  FilteredCompanionCharacter,
  FilteredCompanionData,
  FilteredMapLocation,
  FilteredMapRoom,
} from "@/lib/reader/companion";
import type { ActiveSceneState } from "@/lib/reader/immersive";
import { cn } from "@/lib/utils";

interface InteractiveMapViewportProps {
  map: NonNullable<FilteredCompanionData["map"]>;
  characters: FilteredCompanionCharacter[];
  activeScene?: ActiveSceneState | null;
  selectedId: string;
  onSelectLocationOrRoom: (id: string) => void;
  onSelectCharacter?: (characterId: string) => void;
  onExpandRequest?: () => void;
  expanded?: boolean;
  heightClassName?: string;
}

interface PlacedCharacter {
  character: FilteredCompanionCharacter;
  x: number;
  y: number;
  levelId?: string;
  isActiveInScene: boolean;
}

const VIEWBOX_W = 100;
const VIEWBOX_H = 68;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function renderLocationGlyph(
  kind: CompanionLocationKind,
  cx: number,
  cy: number,
  active: boolean,
  isNew: boolean,
) {
  const fill = active ? "var(--accent-solid)" : "var(--bg-elevated)";
  const stroke = isNew || active ? "var(--accent-solid)" : "var(--text-primary)";
  const sw = isNew || active ? 0.75 : 0.55;

  switch (kind) {
    case "ship":
    case "fleet":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path
            d="M -2.6 0.4 L 2.6 0.4 L 1.7 2.1 L -1.7 2.1 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
          <path
            d="M 0 -2.4 L 0 0.4 M 0 -2.2 L 1.9 -0.3 L 0 -0.1 Z"
            fill={active ? "var(--accent-on-solid)" : "var(--accent-solid)"}
            stroke={stroke}
            strokeWidth={0.45}
          />
        </g>
      );
    case "van":
    case "car":
    case "train":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect
            x="-2.5"
            y="-1.4"
            width="5"
            height="2.6"
            rx="0.6"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
          <circle cx="-1.3" cy="1.5" r="0.6" fill={stroke} />
          <circle cx="1.3" cy="1.5" r="0.6" fill={stroke} />
        </g>
      );
    case "house":
    case "room":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path
            d="M -2.3 -0.2 L 0 -2.2 L 2.3 -0.2 L 1.9 -0.2 L 1.9 2.1 L -1.9 2.1 L -1.9 -0.2 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        </g>
      );
    case "capital":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <polygon
            points="0,-2.8 2.6,0 0,2.8 -2.6,0"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        </g>
      );
    case "port":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect
            x="-2"
            y="-2"
            width="4"
            height="4"
            rx="0.7"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        </g>
      );
    case "well":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="0" r="2.3" fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx="0" cy="0" r="1.1" fill="none" stroke={stroke} strokeWidth={0.4} />
        </g>
      );
    case "stair":
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path
            d="M -2.2 1.8 L -0.8 1.8 L -0.8 0.4 L 0.7 0.4 L 0.7 -1 L 2.2 -1"
            fill="none"
            stroke={stroke}
            strokeWidth={0.65}
          />
        </g>
      );
    default:
      return (
        <circle
          cx={cx}
          cy={cy}
          r="2.2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
  }
}

export function InteractiveMapViewport({
  map,
  characters,
  activeScene,
  selectedId,
  onSelectLocationOrRoom,
  onSelectCharacter,
  onExpandRequest,
  expanded = false,
  heightClassName,
}: InteractiveMapViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  } | null>(null);

  const hasLevels = map.levels.length > 0;
  const [selectedLevelId, setSelectedLevelId] = useState<string>(
    () => activeScene?.floorId ?? map.levels[0]?.id ?? "",
  );
  const [followScene, setFollowScene] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const activeLocationId = activeScene?.locationId;
  const activeFloorId = activeScene?.floorId;
  const hasLiveSceneFocus = Boolean(
    activeLocationId || activeFloorId || (activeScene?.activeCharacters?.length ?? 0) > 0,
  );

  // Resolve current visible level (auto-sync to scene floor when followScene is enabled)
  const effectiveLevelId = useMemo(() => {
    if (!hasLevels) {
      return "";
    }
    if (
      followScene &&
      activeFloorId &&
      map.levels.some((lvl) => lvl.id === activeFloorId)
    ) {
      return activeFloorId;
    }
    if (map.levels.some((lvl) => lvl.id === selectedLevelId)) {
      return selectedLevelId;
    }
    return map.levels[0].id;
  }, [hasLevels, followScene, activeFloorId, map.levels, selectedLevelId]);

  const visibleRooms = useMemo(() => {
    if (!hasLevels) {
      return map.rooms;
    }
    return map.rooms.filter((r) => r.levelId === effectiveLevelId);
  }, [hasLevels, map.rooms, effectiveLevelId]);

  const visibleLocations = useMemo(() => {
    if (!hasLevels) {
      return map.locations;
    }
    return map.locations.filter(
      (loc) => !loc.levelId || loc.levelId === effectiveLevelId,
    );
  }, [hasLevels, map.locations, effectiveLevelId]);

  const visibleTerrain = useMemo(() => {
    if (!hasLevels) {
      return map.terrainPaths;
    }
    return map.terrainPaths.filter(
      (tp) => !tp.levelId || tp.levelId === effectiveLevelId,
    );
  }, [hasLevels, map.terrainPaths, effectiveLevelId]);

  const unlockedLocationMap = useMemo(() => {
    const m = new Map<string, Extract<FilteredMapLocation, { locked: false }>>();
    for (const loc of visibleLocations) {
      if (!loc.locked) {
        m.set(loc.id, loc);
      }
    }
    return m;
  }, [visibleLocations]);

  const unlockedRoomMap = useMemo(() => {
    const m = new Map<string, Extract<FilteredMapRoom, { locked: false }>>();
    for (const room of map.rooms) {
      if (!room.locked) {
        m.set(room.id, room);
      }
    }
    return m;
  }, [map.rooms]);

  const allLocationMap = useMemo(() => {
    const m = new Map<string, Extract<FilteredMapLocation, { locked: false }>>();
    for (const loc of map.locations) {
      if (!loc.locked) {
        m.set(loc.id, loc);
      }
    }
    return m;
  }, [map.locations]);

  // Resolve target focal coordinate for Follow Scene
  const sceneFocalTarget = useMemo(() => {
    if (!activeLocationId) {
      return null;
    }
    const room = unlockedRoomMap.get(activeLocationId);
    if (room && (!hasLevels || room.levelId === effectiveLevelId)) {
      return {
        cx: room.x + room.w / 2,
        cy: (room.y + room.h / 2) * 0.68,
      };
    }
    const loc = allLocationMap.get(activeLocationId);
    if (loc && (!hasLevels || !loc.levelId || loc.levelId === effectiveLevelId)) {
      return {
        cx: loc.x,
        cy: loc.y * 0.68,
      };
    }
    return null;
  }, [activeLocationId, unlockedRoomMap, allLocationMap, hasLevels, effectiveLevelId]);

  // Compute current zoom/pan centered on active scene when followScene is enabled
  const clampPanForZoom = useCallback((rawX: number, rawY: number, z: number) => {
    const maxPanX = ((z - 1) / (2 * z)) * VIEWBOX_W;
    const maxPanY = ((z - 1) / (2 * z)) * VIEWBOX_H;
    return {
      x: clamp(rawX, -maxPanX, maxPanX),
      y: clamp(rawY, -maxPanY, maxPanY),
    };
  }, []);

  const focusPoint = useCallback(
    (cx: number, cy: number, targetZoom = 1.65) => {
      const clampedZoom = clamp(targetZoom, 1, 3);
      const nextPan = clampPanForZoom(
        cx - VIEWBOX_W / 2,
        cy - VIEWBOX_H / 2,
        clampedZoom,
      );
      setZoom(clampedZoom);
      setPan(nextPan);
    },
    [clampPanForZoom],
  );

  // Sync viewport smoothly when the active scene location changes and followScene is active
  useEffect(() => {
    if (!followScene || !sceneFocalTarget) {
      return;
    }
    const id = requestAnimationFrame(() => {
      focusPoint(sceneFocalTarget.cx, sceneFocalTarget.cy, expanded ? 1.55 : 1.7);
    });
    return () => cancelAnimationFrame(id);
  }, [followScene, sceneFocalTarget, expanded, focusPoint]);

  // Place unlocked characters on the map (live scene positions take precedence over chapter defaults)
  const placedCharacters = useMemo(() => {
    const activeSet = new Set(
      (activeScene?.activeCharacters ?? []).map((s) => s.trim().toLowerCase()),
    );
    const liveOverrides = activeScene?.characterPositions ?? {};
    const rawPlacements: PlacedCharacter[] = [];

    for (const ch of characters) {
      const nameKey = ch.name.trim().toLowerCase();
      const idKey = ch.id.trim().toLowerCase();
      const isActive = activeSet.has(idKey) || activeSet.has(nameKey);

      const override =
        liveOverrides[ch.id] ?? liveOverrides[ch.name] ?? liveOverrides[nameKey];

      let targetLocationId = override?.locationId ?? ch.locationId;
      let targetLevelId = override?.floorId ?? ch.levelId;
      let px = override?.x ?? ch.mapX;
      let py = override?.y ?? ch.mapY;

      // If character is listed as active in current scene and has no explicit override, place them in activeLocationId
      if (isActive && !override && activeLocationId) {
        targetLocationId = activeLocationId;
        if (activeFloorId) {
          targetLevelId = activeFloorId;
        }
      }

      if ((px === undefined || py === undefined) && targetLocationId) {
        const room = unlockedRoomMap.get(targetLocationId);
        if (room) {
          px = room.x + room.w / 2;
          py = room.y + room.h / 2;
          targetLevelId = targetLevelId ?? room.levelId;
        } else {
          const loc = allLocationMap.get(targetLocationId);
          if (loc) {
            px = loc.x;
            py = loc.y;
            targetLevelId = targetLevelId ?? loc.levelId;
          }
        }
      }

      if (px === undefined || py === undefined) {
        continue;
      }

      if (hasLevels && targetLevelId && targetLevelId !== effectiveLevelId) {
        continue;
      }

      rawPlacements.push({
        character: ch,
        x: px,
        y: py,
        levelId: targetLevelId,
        isActiveInScene: isActive,
      });
    }

    // Fan out overlapping characters cleanly in a tiny spiral/grid so badges never collide
    const buckets = new Map<string, PlacedCharacter[]>();
    for (const item of rawPlacements) {
      const key = `${Math.round(item.x / 4)}:${Math.round(item.y / 4)}`;
      const list = buckets.get(key) ?? [];
      list.push(item);
      buckets.set(key, list);
    }

    const fanned: PlacedCharacter[] = [];
    for (const group of buckets.values()) {
      if (group.length === 1) {
        fanned.push(group[0]);
        continue;
      }
      const cols = group.length <= 4 ? 2 : 3;
      const spacingX = 4.8;
      const spacingY = 4.6;
      group.forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const totalRows = Math.ceil(group.length / cols);
        const dx = (col - (cols - 1) / 2) * spacingX;
        const dy = (row - (totalRows - 1) / 2) * spacingY;
        fanned.push({
          ...item,
          x: clamp(item.x + dx, 4, 96),
          y: clamp(item.y + dy, 6, 94),
        });
      });
    }

    return fanned;
  }, [
    characters,
    activeScene,
    activeLocationId,
    activeFloorId,
    unlockedRoomMap,
    allLocationMap,
    hasLevels,
    effectiveLevelId,
  ]);

  const currentViewBox = useMemo(() => {
    const w = VIEWBOX_W / zoom;
    const h = VIEWBOX_H / zoom;
    const minX = clamp(VIEWBOX_W / 2 + pan.x - w / 2, 0, VIEWBOX_W - w);
    const minY = clamp(VIEWBOX_H / 2 + pan.y - h / 2, 0, VIEWBOX_H - h);
    return `${minX.toFixed(2)} ${minY.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`;
  }, [zoom, pan]);

  const handleZoomBy = (delta: number) => {
    setFollowScene(false);
    setZoom((prevZoom) => {
      const next = clamp(Math.round((prevZoom + delta) * 100) / 100, 1, 3.2);
      setPan((prevPan) => clampPanForZoom(prevPan.x, prevPan.y, next));
      return next;
    });
  };

  const handleResetView = () => {
    setFollowScene(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("[data-map-interactive='true']")) {
      return;
    }
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const box = containerRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !box) {
      return;
    }
    const dxPx = event.clientX - drag.startX;
    const dyPx = event.clientY - drag.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      drag.moved = true;
      if (followScene) {
        setFollowScene(false);
      }
    }
    if (!drag.moved) {
      return;
    }
    const rect = box.getBoundingClientRect();
    const scaleX = (VIEWBOX_W / zoom) / Math.max(1, rect.width);
    const scaleY = (VIEWBOX_H / zoom) / Math.max(1, rect.height);
    const nextPan = clampPanForZoom(
      drag.origPanX - dxPx * scaleX,
      drag.origPanY - dyPx * scaleY,
      zoom,
    );
    setPan(nextPan);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag && drag.pointerId === event.pointerId) {
      dragStateRef.current = null;
      setIsDragging(false);
    }
  };

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (zoom <= 1 && Math.abs(event.deltaY) < 4) {
      return;
    }
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
      handleZoomBy(event.deltaY < 0 ? 0.25 : -0.25);
      return;
    }
    if (zoom > 1.02) {
      event.preventDefault();
      setFollowScene(false);
      setPan((prev) =>
        clampPanForZoom(
          prev.x + event.deltaX * 0.04,
          prev.y + event.deltaY * 0.04,
          zoom,
        ),
      );
    }
  };

  const roomFill = (kind: FilteredMapRoom & { locked: false }) => {
    switch (kind.kind) {
      case "hall":
        return "var(--bg-surface)";
      case "stair":
        return "var(--bg-elevated)";
      case "exterior":
        return "var(--bg-page)";
      case "water":
        return "rgba(56, 128, 156, 0.16)";
      case "restricted":
        return "rgba(140, 45, 54, 0.11)";
      default:
        return "var(--bg-elevated)";
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Level tabs (for multi-floor house plans or stacked maps) */}
      {hasLevels ? (
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Map levels">
          {map.levels.map((lvl) => {
            const active = lvl.id === effectiveLevelId;
            const hasActiveSceneOnFloor = activeFloorId === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFollowScene(false);
                  setSelectedLevelId(lvl.id);
                }}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
                )}
              >
                <span>{lvl.label}</span>
                {hasActiveSceneOnFloor ? (
                  <span
                    aria-label="Current scene floor"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active ? "bg-[var(--accent-on-solid)]" : "bg-[var(--accent-solid)]",
                    )}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Toolbar: Follow Scene / Zoom / Expand */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {hasLiveSceneFocus ? (
            <button
              type="button"
              aria-pressed={followScene}
              onClick={() => {
                const next = !followScene;
                setFollowScene(next);
                if (next && sceneFocalTarget) {
                  focusPoint(sceneFocalTarget.cx, sceneFocalTarget.cy, expanded ? 1.55 : 1.7);
                }
              }}
              className={cn(
                "inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                followScene
                  ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-on-solid)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-page)]",
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  followScene ? "bg-[var(--accent-on-solid)]" : "bg-[var(--accent-solid)]",
                )}
              />
              <span>{followScene ? "Following Scene" : "Follow Scene"}</span>
            </button>
          ) : null}

          <div className="inline-flex items-center overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]">
            <button
              type="button"
              aria-label="Zoom out map"
              onClick={() => handleZoomBy(-0.35)}
              disabled={zoom <= 1}
              className="min-h-[36px] min-w-[36px] px-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-page)] disabled:opacity-40"
            >
              -
            </button>
            <span className="border-x border-[var(--border-subtle)] px-2 text-[11px] tabular-nums text-[var(--text-secondary)]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              aria-label="Zoom in map"
              onClick={() => handleZoomBy(0.35)}
              disabled={zoom >= 3.2}
              className="min-h-[36px] min-w-[36px] px-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-page)] disabled:opacity-40"
            >
              +
            </button>
          </div>

          {zoom > 1.05 || pan.x !== 0 || pan.y !== 0 ? (
            <button
              type="button"
              onClick={handleResetView}
              className="min-h-[36px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Full view
            </button>
          ) : null}
        </div>

        {onExpandRequest && !expanded ? (
          <button
            type="button"
            onClick={onExpandRequest}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
          >
            Expand map
          </button>
        ) : null}
      </div>

      {/* Pannable & Scrollable SVG Map Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={cn(
          "relative touch-none select-none overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <svg
          viewBox={currentViewBox}
          className={cn(
            "block w-full transition-[viewBox] duration-200",
            heightClassName ?? (expanded ? "h-[58dvh] sm:h-[66dvh]" : "h-72 sm:h-80"),
          )}
          role="img"
          aria-label={`${map.title} interactive map`}
        >
          {/* Subtle architectural grid for floorplans */}
          {map.mode === "floorplan" ? (
            <defs>
              <pattern
                id="fablefold-blueprint-grid"
                width="5"
                height="5"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 5 0 L 0 0 0 5"
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.16"
                  opacity="0.65"
                />
              </pattern>
            </defs>
          ) : null}

          {map.mode === "floorplan" ? (
            <rect
              x="0"
              y="0"
              width={VIEWBOX_W}
              height={VIEWBOX_H}
              fill="url(#fablefold-blueprint-grid)"
            />
          ) : null}

          {/* Terrain / Structural Base Paths */}
          {visibleTerrain.map((tp, idx) => (
            <path
              key={idx}
              d={tp.d}
              fill={
                tp.kind === "land"
                  ? "var(--bg-surface)"
                  : tp.kind === "water"
                    ? "rgba(56, 128, 156, 0.12)"
                    : "none"
              }
              stroke={
                tp.kind === "current"
                  ? "var(--accent-text)"
                  : tp.kind === "border"
                    ? "var(--border-subtle)"
                    : "var(--border-strong)"
              }
              strokeWidth={tp.kind === "current" ? 0.55 : 0.42}
              strokeDasharray={tp.kind === "current" ? "2 1.5" : undefined}
              opacity={tp.kind === "current" ? 0.55 : 0.9}
            />
          ))}

          {/* Floorplan Rooms */}
          {visibleRooms.map((room) => {
            const rx = room.x;
            const ry = room.y * 0.68;
            const rw = room.w;
            const rh = room.h * 0.68;
            const active = selectedId === room.id;
            const isCurrentScene = activeLocationId === room.id;

            if (room.locked) {
              return (
                <g
                  key={room.id}
                  data-map-interactive="true"
                  role="button"
                  tabIndex={0}
                  aria-label={`${room.lockedLabel} (locked until a later chapter)`}
                  onClick={() => onSelectLocationOrRoom(room.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectLocationOrRoom(room.id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={rx}
                    y={ry}
                    width={rw}
                    height={rh}
                    rx="0.8"
                    fill="var(--bg-surface)"
                    stroke={active ? "var(--accent-solid)" : "var(--border-strong)"}
                    strokeWidth={active ? 0.65 : 0.45}
                    strokeDasharray="1.4 1"
                    opacity="0.82"
                  />
                  <text
                    x={rx + rw / 2}
                    y={ry + rh / 2 + 0.8}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="2.2"
                    fontWeight="600"
                  >
                    ? {room.lockedLabel}
                  </text>
                </g>
              );
            }

            return (
              <g
                key={room.id}
                data-map-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${room.name}${isCurrentScene ? " (Current scene)" : ""}`}
                onClick={() => onSelectLocationOrRoom(room.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectLocationOrRoom(room.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {isCurrentScene ? (
                  <rect
                    x={rx - 0.8}
                    y={ry - 0.8}
                    width={rw + 1.6}
                    height={rh + 1.6}
                    rx="1.2"
                    fill="none"
                    stroke="var(--accent-solid)"
                    strokeWidth="0.65"
                    opacity="0.85"
                  />
                ) : null}

                <rect
                  x={rx}
                  y={ry}
                  width={rw}
                  height={rh}
                  rx="0.7"
                  fill={roomFill(room)}
                  stroke={
                    active || isCurrentScene
                      ? "var(--accent-solid)"
                      : room.isNew
                        ? "var(--accent-text)"
                        : "var(--border-strong)"
                  }
                  strokeWidth={active || isCurrentScene ? 0.72 : 0.48}
                />

                {/* Stair treads visual */}
                {room.kind === "stair" ? (
                  <g opacity="0.55" stroke="var(--text-muted)" strokeWidth="0.28">
                    {Array.from({ length: 5 }, (_, sIdx) => {
                      const stepY = ry + ((sIdx + 1) / 6) * rh;
                      return (
                        <line
                          key={sIdx}
                          x1={rx + 1}
                          y1={stepY}
                          x2={rx + rw - 1}
                          y2={stepY}
                        />
                      );
                    })}
                  </g>
                ) : null}

                {/* Door openings */}
                {room.doors.map((door, dIdx) => {
                  const off = clamp(door.offset ?? 50, 15, 85) / 100;
                  const doorLen = 2.6;
                  if (door.side === "n" || door.side === "s") {
                    const dx = rx + rw * off - doorLen / 2;
                    const dy = door.side === "n" ? ry : ry + rh;
                    return (
                      <line
                        key={dIdx}
                        x1={dx}
                        y1={dy}
                        x2={dx + doorLen}
                        y2={dy}
                        stroke="var(--bg-page)"
                        strokeWidth="1.05"
                      />
                    );
                  }
                  const dx = door.side === "w" ? rx : rx + rw;
                  const dy = ry + rh * off - doorLen / 2;
                  return (
                    <line
                      key={dIdx}
                      x1={dx}
                      y1={dy}
                      x2={dx}
                      y2={dy + doorLen}
                      stroke="var(--bg-page)"
                      strokeWidth="1.05"
                    />
                  );
                })}

                <text
                  x={rx + rw / 2}
                  y={ry + Math.min(3.5, rh * 0.36)}
                  textAnchor="middle"
                  fill={active || isCurrentScene ? "var(--accent-text)" : "var(--text-primary)"}
                  fontSize="2.15"
                  fontWeight={active || isCurrentScene ? "700" : "600"}
                >
                  {room.name}
                </text>
              </g>
            );
          })}

          {/* Routes between unlocked locations */}
          {map.routes.map((route) => {
            if (hasLevels && route.levelId && route.levelId !== effectiveLevelId) {
              return null;
            }
            const fromLoc = unlockedLocationMap.get(route.from);
            const toLoc = unlockedLocationMap.get(route.to);
            if (!fromLoc || !toLoc) {
              return null;
            }
            const active = selectedId === route.from || selectedId === route.to;
            return (
              <line
                key={route.id}
                x1={fromLoc.x}
                y1={fromLoc.y * 0.68}
                x2={toLoc.x}
                y2={toLoc.y * 0.68}
                stroke={active ? "var(--accent-solid)" : "var(--text-muted)"}
                strokeWidth={active ? 0.65 : 0.4}
                strokeDasharray={route.dashed ? "1.5 1.2" : undefined}
              />
            );
          })}

          {/* Map Locations / Landmarks / Vehicles */}
          {visibleLocations.map((loc) => {
            const cy = loc.y * 0.68;
            const active = selectedId === loc.id;
            const isCurrentScene = activeLocationId === loc.id;

            if (loc.locked) {
              return (
                <g
                  key={loc.id}
                  data-map-interactive="true"
                  role="button"
                  tabIndex={0}
                  aria-label={`${loc.lockedLabel} (locked until a later chapter)`}
                  onClick={() => onSelectLocationOrRoom(loc.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectLocationOrRoom(loc.id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={loc.x}
                    cy={cy}
                    r="2.6"
                    fill="var(--bg-surface)"
                    stroke={active ? "var(--accent-solid)" : "var(--border-strong)"}
                    strokeWidth="0.5"
                    strokeDasharray="1 0.8"
                  />
                  <text
                    x={loc.x}
                    y={cy + 0.85}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="2.4"
                    fontWeight="700"
                  >
                    ?
                  </text>
                  <text
                    x={loc.x}
                    y={cy + 5.1}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="2.1"
                  >
                    {loc.lockedLabel}
                  </text>
                </g>
              );
            }

            return (
              <g
                key={loc.id}
                data-map-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${loc.name}${loc.isNew ? " (New)" : ""}${isCurrentScene ? " (Current scene)" : ""}`}
                onClick={() => onSelectLocationOrRoom(loc.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectLocationOrRoom(loc.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {active || isCurrentScene ? (
                  <circle
                    cx={loc.x}
                    cy={cy}
                    r="4.1"
                    fill="none"
                    stroke="var(--accent-solid)"
                    strokeWidth={isCurrentScene ? "0.7" : "0.5"}
                    strokeDasharray={isCurrentScene && !active ? "1.3 0.9" : undefined}
                  />
                ) : null}

                {renderLocationGlyph(loc.kind, loc.x, cy, active || isCurrentScene, loc.isNew)}

                <text
                  x={loc.x}
                  y={cy + 5.1}
                  textAnchor="middle"
                  fill={isCurrentScene ? "var(--accent-text)" : "var(--text-primary)"}
                  fontSize="2.35"
                  fontWeight={active || isCurrentScene ? "700" : "500"}
                >
                  {loc.name}
                </text>
              </g>
            );
          })}

          {/* Character Tokens Placed Directly on the Map */}
          {placedCharacters.map(({ character, x, y, isActiveInScene }) => {
            const cy = y * 0.68;
            const colorVar = `var(--speaker-accent-${character.accentIndex})`;
            const initials = character.name.slice(0, 2).toUpperCase();

            return (
              <g
                key={character.id}
                data-map-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${character.name}${isActiveInScene ? " (present in current scene)" : ""}`}
                onClick={() => onSelectCharacter?.(character.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectCharacter?.(character.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {isActiveInScene ? (
                  <circle
                    cx={x}
                    cy={cy}
                    r="3.2"
                    fill="none"
                    stroke={colorVar}
                    strokeWidth="0.55"
                    opacity="0.9"
                  />
                ) : null}
                <circle
                  cx={x}
                  cy={cy}
                  r="2.15"
                  fill={isActiveInScene ? colorVar : "var(--bg-elevated)"}
                  stroke={colorVar}
                  strokeWidth="0.65"
                />
                <text
                  x={x}
                  y={cy + 0.72}
                  textAnchor="middle"
                  fill={isActiveInScene ? "var(--bg-page)" : "var(--text-primary)"}
                  fontSize="1.65"
                  fontWeight="700"
                >
                  {initials}
                </text>
                <text
                  x={x}
                  y={cy + 3.85}
                  textAnchor="middle"
                  fill={isActiveInScene ? colorVar : "var(--text-secondary)"}
                  fontSize="1.75"
                  fontWeight={isActiveInScene ? "700" : "500"}
                >
                  {character.name}
                </text>
              </g>
            );
          })}
        </svg>

        {zoom <= 1.02 ? (
          <div className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-[var(--bg-elevated)]/90 px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
            Drag to pan · Tap + to zoom
          </div>
        ) : null}
      </div>

      {/* Live scene legend if characters are shown */}
      {placedCharacters.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-muted)]">On map:</span>
          {placedCharacters.map(({ character, isActiveInScene }) => (
            <button
              key={character.id}
              type="button"
              onClick={() => onSelectCharacter?.(character.id)}
              className={cn(
                "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] transition-colors",
                isActiveInScene
                  ? "border-[var(--accent-solid)] bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: `var(--speaker-accent-${character.accentIndex})` }}
              />
              <span>{character.name}</span>
            </button>
          ))}
        </div>
      ) : null}

      {/* Hidden lock icon reference so unused imports don't creep if needed */}
      <span className="sr-only">
        <LockIcon className="h-3 w-3" />
      </span>
    </div>
  );
}

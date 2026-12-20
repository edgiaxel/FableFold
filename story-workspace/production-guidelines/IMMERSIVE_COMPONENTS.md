# Immersive Story Components & Spoiler-Free Companion Guide

Fablefold supports an optional, 100% data-driven **Immersive Reading Mode** alongside plain **Classic Mode**. Every visual effect, atmospheric overlay, mood shift, interactive diagram, document card, and Story Guide map/floorplan/timeline works across any story genre without touching React application code.

---

## 1. Story Companion Data (`COMPANION_DATA.json`)

To enable the **Story Guide** drawer (`Map`, `Characters`, `Codex`, and optional `Timeline` tabs) and the dedicated **Story Atlas** page (`/stories/[slug]/guide`) for a story, place a `COMPANION_DATA.json` file in `story-workspace/universes/<story-slug>/COMPANION_DATA.json` and upload it to `public.story_companions`.

### Strict Zero-Spoiler Rule

Every map level, room, location, route, character, relationship, codex entry, and timeline event declares an integer `unlockChapter` (with `levels` defaulting to unlocked if omitted).

- The Next.js server filters `story_companions.data` on the server using `currentChapter` before rendering the reader or `/stories/[slug]/guide` (where `?chapter=N` is strictly clamped to the reader's unlocked progress).
- Future map locations and rooms (`unlockChapter > currentChapter`) are stripped down to anonymous coordinates/bounds and `lockedLabel` (or omitted completely when `hiddenUntilUnlock: true` on rooms) so their real name, faction, and description never reach the browser.
- Future characters, relationships, codex entries, and timeline events are excluded completely.
- Any entry can include an `updates` array (`[{ "chapter": 4, "summary": "...", "role": "...", "locationId": "..." }]`) so descriptions and map positions evolve chapter by chapter without leaking future developments early.
- **Private Clue Ledger Separation:** Never copy future payoffs, hidden truth columns, red-herring flags, or expansion seeds from the production-only `CLUE_LEDGER.md` ([`CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md`](./CLUE_AND_CONTINUITY_LEDGER_TEMPLATE.md)) into `COMPANION_DATA.json`. Codex entries show **only** what the reader already knows at or before `unlockChapter`.

### Dynamic Guide Configuration (`guideConfig`)

Stories are not locked to generic labels. Declare `guideConfig` to customize tab titles and codex filter categories per story:

```json
{
  "guideConfig": {
    "tabs": {
      "map": "House Plan",
      "characters": "Cast",
      "codex": "Evidence & Rules",
      "timeline": "Timeline"
    },
    "codexCategories": [
      { "id": "evidence", "label": "Evidence" },
      { "id": "anomaly", "label": "Anomalies" },
      { "id": "rule", "label": "Rules & Terms" },
      { "id": "record", "label": "Archives" }
    ]
  }
}
```

If `guideConfig` is omitted, Fablefold falls back gracefully (`ship` -> `Ships`, `clue` -> `Clues`, `faction` -> `Factions`, `term` -> `Notes`, or Title Case for custom category IDs).

### Map Modes, Multi-Level Floorplans & Vehicle Shapes (`map`)

- `map.mode`: `"world"` | `"sea"` | `"floorplan"` | `"location"` (defaults to `"world"`).
- `map.levels`: Optional floor/layer tabs for multi-story buildings or stacked regions (`[{ "id": "ground", "label": "Ground Floor", "order": 1, "unlockChapter": 1 }]`).
- `map.rooms`: Declarative architectural room boxes for `"floorplan"` mode (`x`, `y`, `w`, `h` on a `0..100` canvas, `kind`: `"room" | "hall" | "stair" | "exterior" | "restricted" | "water"`, `doors`: `[{ "side": "n" | "s" | "e" | "w", "offset": 50 }]`, `hiddenUntilUnlock?: boolean`).
- `map.locations`: Supports `levelId` and distinct SVG shapes via `kind`: `"port" | "capital" | "reef" | "sea" | "landmark" | "ship" | "fleet" | "van" | "car" | "train" | "house" | "room" | "stair" | "well" | "camp" | "bunker"`.
- **Character Map Placement:** Characters can include `locationId`, `levelId`, `mapX`, `mapY` (and chapter `updates` moving them across chapters). The pannable/zoomable `InteractiveMapViewport` automatically fans out clustered characters cleanly and supports **Follow Scene** auto-panning when scrolling through chapters.

### Chapter-Gated Timeline (`timeline`)

Optional chronological timeline events unlocked per chapter:

```json
{
  "timeline": [
    {
      "id": "tl-ch1",
      "dateLabel": "August 3, 2026",
      "title": "Arrival at House No. 19B",
      "summary": "Spoiler-safe summary of what happened.",
      "locationId": "room-porch",
      "characterIds": ["yuuka"],
      "unlockChapter": 1
    }
  ]
}
```

---

## 2. Author-Directed Markdown Directives (Inside Chapters)

Standard fenced code blocks using three reserved language tags upgrade cleanly in **Immersive Mode** while falling back cleanly in **Classic Mode**. Never use em dashes or raw HTML inside directive JSON.

### Scene Mood, Atmosphere & Live Map Sync (`fablefold-scene`)

````markdown
```fablefold-scene
{
  "mood": "eerie",
  "atmosphere": "thunderstorm",
  "tension": 3,
  "label": "Power Out on Gang Cempaka",
  "effect": "thunder",
  "floorId": "ground",
  "locationId": "room-kitchen",
  "activeCharacters": ["yuusei", "yuuna", "yuusha"]
}
```
````

- Allowed `mood` values: `"default"`, `"dawn"`, `"day"`, `"sunset"`, `"night"`, `"storm"`, `"rain"`, `"interior"`, `"tension"`, `"sad"`, `"melancholy"`, `"fun"`, `"joyful"`, `"cozy"`, `"eerie"`, `"dread"`, `"mystery"`, `"triumph"`.
- Allowed `atmosphere` values (optional; inferred from `mood` when omitted): `"none"`, `"rain"`, `"thunderstorm"`, `"sunlight"`, `"fog"`, `"waterline"`, `"flicker"`, `"snow"`, `"vignette"`, `"petals"`, `"sparkles"`, `"overcast"`, `"embers"`, `"confetti"`.
- `tension` (optional): `0..3` or `"low" | "medium" | "high"` — controls edge vignette tightness.
- Allowed `effect` one-shot values: `"none"`, `"rumble"`, `"flash"`, `"glow"`, `"flicker"`, `"thunder"`, `"shiver"`, `"bloom"`.
- Live Map Sync (optional): `floorId`, `locationId`, `activeCharacters` (IDs or names present in the scene), and `characterPositions` (`{ "<id>": { "x": 50, "y": 40, "floorId": "...", "locationId": "..." } }`). Only reference locations, floors, and characters already unlocked at or before that chapter.
- Classic Mode renders zero distraction (pure reading continuity).

### Tactile Paper / Letter Card (`fablefold-document`)

````markdown
```fablefold-document
{
  "title": "Urgent Relay Dispatch",
  "subtitle": "From Cinder Point Patrol",
  "seal": "Black Admiralty Wax",
  "date": "September 30, Year 412",
  "lines": [
    "Paragraph one of the message.",
    "Paragraph two of the message."
  ]
}
```
````

### Interactive Tactical Map or Mystery Timeline (`fablefold-diagram`)

````markdown
```fablefold-diagram
{
  "title": "Position Before Dark",
  "caption": "Tap any ship marker to see its position.",
  "kind": "tactical",
  "nodes": [
    { "id": "a", "label": "Ship A", "x": 25, "y": 40, "detail": "Sailing west." }
  ],
  "links": [
    { "from": "a", "to": "b", "label": "2 miles", "dashed": true }
  ]
}
```
````

- Allowed `kind` values: `"tactical"` (interactive SVG coordinate map), `"timeline"`, or `"flow"` (clickable sequential steps).

---

## 3. Publishing Companion Data to Supabase

Upsert `COMPANION_DATA.json` into `public.story_companions` (`onConflict: "story_id"`) alongside story chapter upserts using your server-side publishing script. Never commit secrets or `service_role` keys.

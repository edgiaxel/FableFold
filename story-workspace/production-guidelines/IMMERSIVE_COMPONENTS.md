# Immersive Story Components & Spoiler-Free Companion Guide

Fablefold supports an optional, 100% data-driven **Immersive Reading Mode** alongside plain **Classic Mode**. Every visual effect, mood shift, interactive diagram, document card, and Story Guide map/graph works across any story genre without touching React application code.

---

## 1. Story Companion Data (`COMPANION_DATA.json`)

To enable the **Story Guide** drawer (`Map`, `Characters`, and `Clues & Notes` tabs) for a story, place a `COMPANION_DATA.json` file in `story-workspace/universes/<story-slug>/COMPANION_DATA.json` and upload it to `public.story_companions`.

### Strict Zero-Spoiler Rule

Every map location, route, character, relationship, and codex entry declares an integer `unlockChapter`.

- The Next.js server filters `story_companions.data` on the server using `currentChapter` before rendering the page.
- Future map locations (`unlockChapter > currentChapter`) are stripped down to `{ id, x, y, locked: true, lockedLabel }` so their real name, faction, and description never reach the browser.
- Future characters, relationships, and codex entries are excluded completely.
- Any entry can include an `updates` array (`[{ "chapter": 4, "summary": "...", "role": "..." }]`) so descriptions evolve gradually as the reader reaches later chapters without ever leaking future developments early.

### Schema Reference

```json
{
  "map": {
    "title": "Map Title",
    "subtitle": "Short description of the world or area",
    "terrainPaths": [
      { "d": "M 0 0 L 100 0", "kind": "land | water | current | border" }
    ],
    "locations": [
      {
        "id": "unique-id",
        "name": "Unlocked Name",
        "x": 28,
        "y": 54,
        "unlockChapter": 1,
        "kind": "port | capital | reef | sea | landmark",
        "faction": "Optional Faction",
        "summary": "Spoiler-safe description up to unlockChapter.",
        "lockedLabel": "Uncharted Northern Coast",
        "updates": [
          { "chapter": 5, "summary": "Updated state discovered in Ch. 5." }
        ]
      }
    ],
    "routes": [
      {
        "id": "route-id",
        "from": "loc-a",
        "to": "loc-b",
        "label": "Trade Lane",
        "dashed": true,
        "unlockChapter": 1
      }
    ]
  },
  "characters": [
    {
      "id": "char-id",
      "name": "Character Name",
      "role": "Current Role",
      "faction": "Optional Group",
      "accentIndex": 0,
      "x": 35,
      "y": 42,
      "unlockChapter": 1,
      "summary": "What the reader knows by unlockChapter.",
      "updates": []
    }
  ],
  "relationships": [
    {
      "id": "rel-id",
      "from": "char-a",
      "to": "char-b",
      "label": "Relationship known by unlockChapter",
      "unlockChapter": 1
    }
  ],
  "codex": [
    {
      "id": "entry-id",
      "title": "Item or Clue Name",
      "category": "ship | clue | faction | term",
      "unlockChapter": 1,
      "summary": "Plain explanation safe at unlockChapter."
    }
  ]
}
```

- Coordinates `x` and `y` use a normalized `0` to `100` percentage canvas (clamped `5` to `95`).
- `accentIndex` (`0` to `7`) matches the dialogue speaker accent colors in Immersive Mode. If omitted, the reader computes a deterministic color index from `name`.

---

## 2. Author-Directed Markdown Directives (Inside Chapters)

Standard fenced code blocks using three reserved language tags upgrade cleanly in **Immersive Mode** while falling back cleanly in **Classic Mode**. Never use em dashes or raw HTML inside directive JSON.

### Scene Mood & One-Shot Effect (`fablefold-scene`)

````markdown
```fablefold-scene
{"mood": "night", "label": "Night Falls Over Sable Shoals", "effect": "rumble"}
```
````

- Allowed `mood` values: `"default"`, `"dawn"`, `"day"`, `"sunset"`, `"night"`, `"storm"`, `"interior"`, `"tension"`.
- Allowed `effect` values: `"none"`, `"rumble"`, `"flash"`, `"glow"`.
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

- Classic Mode renders a clean italic blockquote.
- Immersive Mode renders an interactive, collapsible dispatch card with seal badge and metadata.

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
- Classic Mode renders a quiet text summary list so no information is ever lost.

---

## 3. Publishing Companion Data to Supabase

Upsert `COMPANION_DATA.json` into `public.story_companions` (`onConflict: "story_id"`) alongside story chapter upserts using your server-side publishing script. Never commit secrets or `service_role` keys.

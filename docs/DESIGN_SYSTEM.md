# Fablefold Design System

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

Reading this as: private digital story library and immersive novel reader for a personal reader, in an editorial literary-press style, dial ENERGY 1 / RHYTHM 2 / MOTION 1.

---

## 1. Visual Philosophy & Purpose Decisions

- **Identity:** Personal digital bookshelf and literary reader rather than an administrative dashboard.
- **Wordmark:** Typographic `Fablefold` set in `Newsreader` (no decorative icon or generated graphic).
- **Color restraint:** Warm paper, deep ink, muted earth neutrals, and one burgundy bookmark accent (`#8C2D36` / `#832930` / `#9F3540`) used only at primary actions, active navigation markers, and progress bars.
- **Layout rhythm:** Featured "Continue Reading" editorial shelf at the top when active progress exists, quieter recent rows, and a 1 -> 2 -> 3 column responsive library catalog. The reader hides all library chrome so prose owns the viewport.
- **Motion restraint:** Functional hover, focus, drawer, and progress-bar transitions stay crisp by default; optional Immersive Mode adds calm scroll-triggered reveals (`260ms` fade/lift), low-opacity ambient scene tints, curated WCAG AA speaker accent borders (`--speaker-accent-0` through `--speaker-accent-7`), and rare one-shot scene cues, with all motion suppressed under `prefers-reduced-motion: reduce`.

---

## 2. Typography

All three font families load through `next/font/google` in `src/app/layout.tsx` with `display: "swap"`:

| Token | Font Family | Purpose |
|---|---|---|
| `--font-literary-serif` | Newsreader (400, 500, 600, italic) | Wordmark, story/chapter titles, Serif reader mode |
| `--font-literary-sans` | Source Sans 3 (400, 500, 600, italic) | Navigation, metadata, controls, Sans-serif reader mode |
| `--font-literary-dyslexic` | Lexend (400, 500, 600) | Dyslexia-friendly reader mode |

---

## 3. Verified Color Themes (WCAG AA)

Every foreground/background pairing passes WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3.0:1` for large text and non-text UI boundaries).

### Light (`[data-theme="light"]`, default)

| Token | Hex | Contrast Reference |
|---|---|---|
| `--bg-page` | `#FAF7F2` | Base warm paper canvas |
| `--bg-surface` | `#F2ECE2` | Secondary surface / shelf |
| `--bg-elevated` | `#FFFDF9` | Elevated panels & drawers |
| `--text-primary` | `#1F1B18` | `16.00:1` on page |
| `--text-secondary` | `#574F47` | `7.52:1` on page |
| `--text-muted` | `#5D544B` | `6.30:1` on surface |
| `--border-subtle` | `#DDD4C6` | Quiet hairline separator |
| `--border-strong` | `#7A7064` | `4.54:1` on page (input & control edges) |
| `--accent-solid` | `#8C2D36` | `7.73:1` with `#FAF7F2` button text |
| `--accent-text` | `#8C2D36` | `7.03:1` on surface |
| `--dialogue-bg` | `#F4EEE5` | Subtle dialogue block cushion |
| `--dialogue-speaker` | `#7A242D` | `8.60:1` on dialogue surface |
| `--status-error` | `#A32128` | `7.00:1` on page |
| `--status-success` | `#23603E` | `6.98:1` on page |

### Sepia (`[data-theme="sepia"]`)

| Token | Hex | Contrast Reference |
|---|---|---|
| `--bg-page` | `#F3E9D6` | Warm aged folio canvas |
| `--bg-surface` | `#E9DBC2` | Secondary folio surface |
| `--bg-elevated` | `#F8F1E3` | Elevated panels & drawers |
| `--text-primary` | `#2B2118` | `13.08:1` on page |
| `--text-secondary` | `#544435` | `7.73:1` on page |
| `--text-muted` | `#544435` | `6.82:1` on surface |
| `--border-subtle` | `#D4C3A6` | Subtle divider |
| `--border-strong` | `#74624B` | `4.86:1` on page |
| `--accent-solid` | `#832930` | `8.25:1` with `#FAF4E8` button text |
| `--accent-text` | `#7A232A` | `7.32:1` on surface |
| `--dialogue-bg` | `#ECDFC8` | Dialogue cushion |
| `--dialogue-speaker` | `#752229` | `7.91:1` on dialogue surface |
| `--status-error` | `#9B1D22` | `6.73:1` on page |
| `--status-success` | `#205938` | `6.85:1` on page |

### Dark (`[data-theme="dark"]`, warm charcoal)

| Token | Hex | Contrast Reference |
|---|---|---|
| `--bg-page` | `#171614` | Warm charcoal (avoids pure black) |
| `--bg-surface` | `#211F1C` | Secondary charcoal surface |
| `--bg-elevated` | `#282521` | Elevated drawers & cards |
| `--text-primary` | `#EDE7DD` | `14.70:1` on page |
| `--text-secondary` | `#BEB5A8` | `8.92:1` on page |
| `--text-muted` | `#AEA598` | `6.76:1` on surface |
| `--border-subtle` | `#36322C` | Subtle divider |
| `--border-strong` | `#8C8478` | `4.90:1` on page |
| `--accent-solid` | `#9F3540` | `6.43:1` with `#FAF7F2` button text |
| `--accent-text` | `#E48B94` | `6.59:1` on surface |
| `--dialogue-bg` | `#211F1C` | Dialogue cushion |
| `--dialogue-speaker` | `#E8969E` | `7.27:1` on dialogue surface |
| `--status-error` | `#F08C90` | `7.63:1` on page |
| `--status-success` | `#7AC99B` | `9.18:1` on page |

---

## 4. Reader Prose Treatments

- **Narration:** Full-width reading column (`58ch`, `68ch`, `96ch`, or `100%` desktop full width) with generous line height (`1.55`, `1.75`, or `1.95`) and `1.35em` vertical spacing between blocks.
- **Character Dialogue:** Distinct `.reader-dialogue` inset (`--dialogue-bg` background, `2px` `--dialogue-border` left rule) and weighted `--dialogue-speaker` speaker name, supporting arbitrary dynamic character names.
- **Action Descriptions:** Italicized `.reader-action` beat slightly indented (`0.85em`) in secondary ink (`--text-secondary`).
- **Scene Headings:** Uppercase editorial `.reader-scene-heading` in sans-serif with subtle bottom hairline rule and extra top spacing.
- **Thematic Breaks:** Centered `***` divider flanked by subtle horizontal rules.

---

## 5. Accessibility & Mobile Ergonomics

- Interactive targets maintain at least `44px x 44px` height/width on touch devices.
- Primary navigation uses a clean top bar on desktop/tablet (`md+`) and a compact safe-area-aware bottom navigation bar on mobile (`< md`), with bottom page padding reserving clearance.
- Base CSS sets `cursor: pointer` on enabled interactive elements, `cursor: not-allowed` on disabled elements, visible `:focus-visible` outlines (`2px solid var(--focus-ring)`), and a keyboard skip link (`#main-content`).
- All drawers/dialogs trap keyboard focus, close on `Escape`, and return focus to the triggering element.
- **Story Guide Sidebar & Mobile Sheet:** On desktop viewports (`lg+`), toggling `Guide` opens a docked right-hand sticky sidebar (`400px` wide at `lg`, `440px` at `xl`) aligned beneath the sticky reader header (`top-[61px]`, or `top-0` in distraction-free mode) with no modal backdrop so readers can read prose and explore the fog-of-war Map, Character web, and Clues & Notes simultaneously. Below `lg`, `Guide` opens a focused bottom sheet (`max-h-[75dvh]`, softer `bg-black/30` backdrop, mobile drag handle) that frees desktop body scrolling completely. Sidebar entrance motion (`reader-sidebar-enter`) is automatically disabled under `prefers-reduced-motion: reduce`.

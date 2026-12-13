# Fablefold — Product Requirements Document

**Project:** Fablefold  
**Repository:** `fablefold`  
**Version:** 1.0  
**Status:** Initial Development Specification

---

## 1. Product Overview

### 1.1 Vision

Fablefold is a personal, mobile-first digital story library designed for reading immersive, long-form fictional stories.

Stories are created externally using AI agents and published into Supabase. Fablefold provides the reading experience: browsing stories, viewing chapters, reading comfortably, saving progress, and managing bookmarks.

The application is not an AI chatbot, writing assistant, or story-generation platform.

Its primary purpose is to provide an enjoyable, polished, immersive reading experience.

### 1.2 Core Philosophy

- Reading is the primary experience.
- Mobile-first design is mandatory.
- Stories must support different fictional universes, genres, characters, and narrative styles.
- The application must not depend on any particular character universe or franchise.
- Published stories are retrieved from Supabase.
- Story generation happens externally, outside the application.
- Reading progress must persist across sessions and devices.
- The interface should feel like a personal digital bookshelf rather than an administrative dashboard.

### 1.3 Target User

Initially, Fablefold is a private, single-reader application.

It is designed primarily for personal entertainment and reading AI-generated stories.

The architecture should allow future expansion to additional users without requiring a complete redesign.

---

## 2. Technology Stack

| Component | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI components | shadcn/ui, selectively |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Hosting | Vercel |
| Content format | Markdown |
| Version control | GitHub |

Use the Next.js App Router.

Use the current stable versions of dependencies and follow their official documentation.

Avoid unnecessary dependencies and abstractions.

---

## 3. Application Structure

### 3.1 Main Pages

**Home / Library**

The main landing page.

Requirements:
- Display available stories.
- Feature recently added stories.
- Display recently read stories.
- Provide a Continue Reading section.
- Display story covers, titles, genres, and completion status.
- Provide navigation to the full library.

**Story Details**

Displays information about an individual story.

Requirements:
- Cover artwork.
- Title.
- Synopsis.
- Genre and tags.
- Completion status.
- Total chapters.
- Chapter listing.
- Reading progress.
- Start Reading / Continue Reading action.

Do not expose private production documentation, story outlines, character secrets, or unpublished material.

**Reader**

The primary application experience.

Requirements:
- Display chapter content.
- Provide typography customization.
- Provide appearance customization.
- Provide chapter navigation.
- Automatically save reading progress.
- Restore the last reading position.
- Support bookmarks.
- Support distraction-free reading.

**Bookmarks**

Displays saved passages and allows navigation back to their original positions.

**Settings**

Contains reading preferences, appearance settings, and account options.

**Authentication**

Provide private account authentication through Supabase Auth.

Unauthenticated visitors must not access the private story library.

---

## 4. Immersive Reader — Highest Priority

The reader must receive the greatest attention during UI development.

The design should resemble a modern digital novel reader.

Avoid conventional dashboard layouts, excessive cards, unnecessary borders, and distracting interface elements.

### 4.1 Reading Layout

Requirements:
- Two independent page styles (`scroll` default vs. `book` paginated mode) compatible with both Classic and Immersive reading modes:
  - **Scroll (`scroll`):** Centered reading column, comfortable reading width, responsive horizontal margins.
  - **Book Pages (`book`):** Single responsive paginated page on mobile (horizontal swipe or edge tap, preserving chosen font size without zooming out) and a two-page spread with a subtle central spine and keyboard arrow navigation on desktop.
- Clear chapter title and chapter number.
- Consistent paragraph spacing.
- Appropriate line height.
- Clear separation between narration and dialogue.
- Collapsible **Chapter Summary** recap card at the end of a chapter (collapsed by default above chapter navigation).
- Minimal reader controls.
- Responsive mobile and desktop layouts.

The reading column must not stretch excessively on large displays.

### 4.2 Typography & Layout Controls

Provide the following configurable settings:

| Setting | Requirement |
|---|---|
| Reading mode | Classic and Immersive |
| Page style | Scroll and Book Pages |
| Font family | Serif, Sans-serif, Dyslexia-friendly |
| Font size | Adjustable |
| Font weight | Regular and Medium |
| Line height | Compact, Comfortable, Relaxed |
| Letter spacing | Adjustable |
| Text alignment | Left and Justified |
| Reading width | Narrow, Normal, Wide, Full |

Provide reasonable default values.

Preferences must persist between sessions.

### 4.3 Appearance

Provide three initial themes:

1. Light.
2. Dark.
3. Sepia.

Themes must maintain comfortable contrast and readability.

Avoid pure black backgrounds as the only dark theme option.

Allow users to change themes without reloading the chapter.

### 4.4 Reader Controls

Include:
- Open chapter list.
- Previous chapter.
- Next chapter.
- Reading progress indicator.
- Font and appearance settings.
- Bookmark current location.
- Return to story details.
- Distraction-free mode.

Reader controls should be unobtrusive and accessible.

On mobile, use an appropriate compact toolbar or settings drawer.

### 4.5 Reading Progress

Reading progress is a critical feature.

The application must:
- Automatically save reading progress.
- Remember the current story.
- Remember the current chapter.
- Remember the approximate position within the chapter.
- Restore the position when reopening the story.
- Synchronize progress through Supabase.
- Avoid excessive database writes.

Use debounced progress updates rather than saving on every scroll event.

Prefer a stable content-block identifier and an offset within that block over relying exclusively on raw scroll coordinates.

Save progress periodically and when the reader navigates away or changes chapters.

Preserve the furthest sequential reading progress across devices: do not automatically regress saved progress when opening an earlier chapter or waking a stale tab, require initial reading scroll before advancing to the next chapter (`+1`), and ask for explicit confirmation before overwriting progress on multi-chapter jumps (`> +1`).

If the user changes font size or reading width, restore their approximate reading position rather than relying on an old absolute pixel coordinate.

### 4.6 Bookmarks

Allow readers to save a location within a chapter.

Each bookmark should contain:
- Story reference.
- Chapter reference.
- Content location.
- Optional personal note.
- Creation timestamp.

Bookmarks must be accessible from the main navigation.

### 4.7 Reading Analytics

Provide lightweight, personal reading analytics without cluttering the immersive reader or slowing page loads:
- Track active reading time in the reader with idle detection (pausing when hidden or inactive).
- Aggregate metrics daily per story (`reading_activity_daily`) and per chapter (`chapter_reads`) rather than storing raw scroll/heartbeat event logs.
- Provide a dedicated Reading Stats view (`/stats`) showing total time read, daily streaks, 28-day activity, time-of-day reading habits, reading pace (WPM), chapters finished, favorite genres, and most-read stories.

---

## 5. Story Content and Rendering

### 5.1 Content Format

Store chapter content in Markdown.

The frontend must render Markdown safely using a dedicated rendering pipeline.

Do not render arbitrary HTML from story content.

Support:
- Paragraphs.
- Headings.
- Bold and italic text.
- Horizontal separators.
- Dialogue formatting.
- Scene headings.
- Lists when appropriate.
- Optional image elements in future versions.

### 5.2 Narrative Style

Stories may use a combination of:

**Narration**

Ordinary paragraphs describing locations, atmosphere, actions, events, and internal thoughts.

**Character Dialogue**

A speaker name followed by their dialogue.

Example:

**Yuuna:** "Has anyone seen my screwdriver?"

**Yuura:** "WHICH ONE?!"

**Action Descriptions**

Italicized descriptions of character actions and expressions.

Example:

*Yuura emerged from the kitchen holding something suspicious.*

**Scene Information**

Time and location indicators where appropriate.

Example:

### 12:00 AM — Living Room

The frontend should provide distinct visual treatments for these elements.

Do not force every story into a dialogue-only format.

Do not assume all characters belong to a predefined cast.

Character names must be dynamically supported.

### 5.3 Content Safety

Treat Markdown content as untrusted input.

Sanitize rendered content and prevent arbitrary scripts, unsafe HTML, and dangerous external resource injection.

---

## 6. Database Design

Use Supabase PostgreSQL.

The database stores published reader-facing content and reading information.

It does not store internal AI production documentation.

### 6.1 Stories Table

Suggested fields:

- id: UUID, primary key.
- title: text.
- slug: text, unique.
- synopsis: text.
- cover_url: text, nullable.
- genres: text array.
- tags: text array.
- publication_status: text.
- completion_status: text.
- created_at: timestamp.
- published_at: timestamp, nullable.
- updated_at: timestamp.

### 6.2 Chapters Table

Suggested fields:

- id: UUID, primary key.
- story_id: UUID, foreign key.
- chapter_number: integer.
- title: text.
- content_markdown: text.
- summary: text, nullable (spoiler-collapsed neutral chapter recap).
- word_count: integer.
- published_at: timestamp.
- created_at: timestamp.

Add a unique constraint for story_id and chapter_number.

### 6.3 Reading Progress Table

Suggested fields:

- id: UUID, primary key.
- user_id: UUID, foreign key.
- story_id: UUID, foreign key.
- chapter_id: UUID, foreign key.
- block_index: integer.
- position_offset: numeric.
- updated_at: timestamp.

Enforce one progress record per user and story.

### 6.4 Bookmarks Table

Suggested fields:

- id: UUID, primary key.
- user_id: UUID, foreign key.
- story_id: UUID, foreign key.
- chapter_id: UUID, foreign key.
- block_index: integer.
- position_offset: numeric.
- note: text, nullable.
- created_at: timestamp.

### 6.5 Security

Enable Row Level Security on all exposed tables.

Requirements:
- Only authenticated users can access the private library.
- Reading progress must be restricted to its owner.
- Bookmarks must be restricted to their owner.
- Published story content must only be accessible to authorized readers.
- Unpublished stories must not appear in the reader-facing application.
- Never expose Supabase service-role or secret keys to the browser.
- Use the appropriate server-side publishing credentials for future content ingestion.

Do not implement public access policies merely for convenience.

---

## 7. Authentication

Initially, the application is intended for one private reader.

Use Supabase Auth.

Requirements:
- Login.
- Logout.
- Persistent authenticated sessions.
- Protected application routes.
- Proper server-side session validation.

Keep the architecture compatible with future multi-user support.

Do not implement social login unless required for the initial working version.

---

## 8. Design Direction

### 8.1 Visual Identity

Fablefold should feel like a modern personal library.

Design keywords:
- Immersive.
- Minimal.
- Atmospheric.
- Literary.
- Elegant.
- Comfortable.

Avoid:
- Generic admin dashboard aesthetics.
- Excessive gradients.
- Excessive rounded cards.
- Unnecessary animations.
- Overloaded navigation.
- Excessive visual decoration inside the reader.

### 8.2 Responsive Design

Mobile-first development is mandatory.

Ensure:
- Comfortable reading on narrow screens.
- Touch-friendly controls.
- No horizontal overflow.
- Responsive typography.
- Proper safe-area handling.
- Consistent behavior across desktop and mobile.

### 8.3 Accessibility

Include:
- Appropriate semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Sufficient contrast.
- Accessible labels.
- Respect for reduced-motion preferences.

---

## 9. Application Architecture

Separate the application into logical modules.

Suggested responsibilities:

- Library: story browsing and discovery.
- Story: story metadata and chapter navigation.
- Reader: chapter rendering and reading controls.
- Progress: saving and restoring reading positions.
- Bookmarks: bookmark management.
- Preferences: persistent reading settings.
- Supabase: database access and authentication.

Keep database queries separate from presentation components.

Use TypeScript types for database entities and application data.

Use server components for appropriate data retrieval and client components for interactive reader functionality.

Avoid unnecessary global state management.

---

## 10. Content Publishing

Story generation is explicitly outside the scope of the initial application.

The application must not:
- Generate stories.
- Call Gemini or GPT for narrative generation.
- Manage AI agents.
- Display private story outlines.
- Display production documentation.

Future content will be imported through a separate publishing process.

The publishing process should eventually:
1. Read a completed story from its production folder.
2. Validate metadata and chapter ordering.
3. Transfer the story and chapters into Supabase.
4. Publish the story only when its complete content has been approved by the external production workflow.

The publishing process must support importing new stories without requiring a Vercel deployment.

---

## 11. Non-Goals

The initial release does not include:

- AI story generation.
- AI chat.
- Interactive roleplay.
- Collaborative writing.
- Public user registration.
- Social features.
- Comments or reviews.
- Subscription systems.
- Payment processing.
- Public story publishing.
- Advanced recommendation systems.

These features may be considered in future versions.

---

## 12. Initial Acceptance Criteria

The application is considered ready for its initial release when:

1. The application successfully deploys to Vercel.
2. Supabase authentication works.
3. Authenticated users can access their private library.
4. Stories are retrieved from Supabase.
5. Story details display correctly.
6. Chapters render correctly from Markdown.
7. Dialogue and narration have distinct visual treatments.
8. The reader works properly on mobile and desktop.
9. Font and appearance settings work.
10. Reading progress saves automatically.
11. Reading position is restored after leaving and returning.
12. Bookmarks can be created and accessed.
13. Database access is protected by appropriate RLS policies.
14. The application works without any AI API integration.
15. Empty states and loading states are properly implemented.

---

## 13. Development Instructions

Build the application as a complete, functional product rather than a static UI mockup.

Prioritize the reading experience.

Implement real Supabase integration rather than relying on hardcoded example data.

Use a small amount of temporary development content only when necessary for testing.

Keep the code modular, readable, and maintainable.

Do not introduce unnecessary architectural complexity.

Do not implement features outside the stated scope without a clear technical reason.

Verify the application with appropriate tests and production build checks.

Document significant architectural decisions and update CHANGELOG.md when meaningful changes are introduced.

The final application should be ready for deployment to Vercel and should retrieve its published story content from Supabase.

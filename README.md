# Fablefold

A private, mobile-first digital story library and immersive novel reader powered by Next.js, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Private Authenticated Library:** Protected via Supabase Auth and Next.js 16 `proxy.ts` session validation with Row Level Security across all PostgreSQL tables.
- **Personal Bookshelf:** Continue Reading spotlight, Recently Read list, Recently Added shelf, and searchable/filterable story catalog by genre and completion status.
- **Story Details:** Synopsis, cover artwork or typographic binding plate, genre/tag metadata, progress tracking, and chapter directory.
- **Immersive Reader:** Centered, distraction-free reading column with distinct visual treatments for narration, dynamic character dialogue, action beats, and scene headings.
- **Customizable Typography & Themes:** Instant switching between Light, Sepia, and warm Dark themes, Serif / Sans-serif / Dyslexia-friendly (`Lexend`) fonts, font size, font weight, line height, letter spacing, text alignment, and reading column width, synced to Supabase.
- **Block-Anchored Reading Progress:** Debounced and page-lifecycle-safe position persistence (`block_index` + fractional offset) that preserves your place across font/width reflows and devices.
- **Bookmarks:** Save passage locations with optional personal notes, edit notes inline, and jump directly back to the exact block inside a chapter.

## Prerequisites

- Node.js 20+ (tested on Node `24.22.1`)
- A Supabase project
- Supabase CLI (optional, for managing migrations)
- Vercel account/CLI (for deployment)

## Environment Setup

Copy `.env.example` to `.env.local` and supply your public Supabase settings:

```bash
cp .env.example .env.local
```

Required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_publishable_key
```

Never place Supabase `service_role` or `sb_secret_` keys into `.env.local` or client-accessible environment variables.

## Database Setup & Migrations

Link your Supabase project and push the schema migration:

```bash
supabase link --project-ref <your-project-ref>
supabase db push --linked
```

Create a private reader account in your Supabase Dashboard (**Authentication -> Users -> Add user**) because public self-registration is intentionally disabled.

For local Supabase development (`supabase start`), `supabase/seed.sql` provides a small generic sample story and chapters.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Unauthenticated requests redirect to `/login`.

## Verification Commands

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint Next.js & TypeScript rules
npm test            # Unit test suite (Vitest)
npm run build       # Production build
```

## Publishing Stories

Story creation and AI narrative generation are outside this web application. External publishing tools should insert approved rows into `public.stories` (`publication_status = 'published'`) and `public.chapters` (`published_at IS NOT NULL`) using server-side Supabase credentials.

## Vercel Deployment

1. Link the directory to Vercel:
   ```bash
   npx vercel link
   ```
2. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel environment variables (`production`, `preview`, `development`).
3. Deploy:
   ```bash
   npx vercel deploy --prod
   ```

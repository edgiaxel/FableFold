-- Fablefold initial database schema, constraints, indexes, and RLS policies

create extension if not exists pgcrypto with schema extensions;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  synopsis text not null default '',
  cover_url text,
  genres text[] not null default '{}',
  tags text[] not null default '{}',
  publication_status text not null default 'draft' check (publication_status in ('draft', 'published', 'archived')),
  completion_status text not null default 'ongoing' check (completion_status in ('ongoing', 'completed', 'hiatus')),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table public.chapters (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.stories(id) on delete cascade,
  chapter_number integer not null check (chapter_number > 0),
  title text not null,
  content_markdown text not null,
  word_count integer not null default 0 check (word_count >= 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (story_id, chapter_number),
  unique (story_id, id)
);

create table public.reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  chapter_id uuid not null,
  block_index integer not null default 0 check (block_index >= 0),
  position_offset numeric(6,4) not null default 0 check (position_offset >= 0 and position_offset <= 1),
  chapter_progress numeric(6,4) not null default 0 check (chapter_progress >= 0 and chapter_progress <= 1),
  updated_at timestamptz not null default now(),
  unique (user_id, story_id),
  foreign key (story_id, chapter_id) references public.chapters(story_id, id) on delete cascade
);

create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  chapter_id uuid not null,
  block_index integer not null default 0 check (block_index >= 0),
  position_offset numeric(6,4) not null default 0 check (position_offset >= 0 and position_offset <= 1),
  excerpt text not null default '',
  note text,
  created_at timestamptz not null default now(),
  foreign key (story_id, chapter_id) references public.chapters(story_id, id) on delete cascade
);

create table public.reader_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'light' check (theme in ('light', 'dark', 'sepia')),
  font_family text not null default 'serif' check (font_family in ('serif', 'sans', 'dyslexic')),
  font_size integer not null default 18 check (font_size between 14 and 28),
  font_weight text not null default 'regular' check (font_weight in ('regular', 'medium')),
  line_height text not null default 'comfortable' check (line_height in ('compact', 'comfortable', 'relaxed')),
  letter_spacing numeric(4,3) not null default 0 check (letter_spacing between -0.02 and 0.12),
  text_align text not null default 'left' check (text_align in ('left', 'justify')),
  reading_width text not null default 'normal' check (reading_width in ('narrow', 'normal', 'wide')),
  updated_at timestamptz not null default now()
);

-- Automatic updated_at triggers
create trigger stories_set_updated_at
  before update on public.stories
  for each row execute function public.set_updated_at();

create trigger chapters_set_updated_at
  before update on public.chapters
  for each row execute function public.set_updated_at();

create trigger reading_progress_set_updated_at
  before update on public.reading_progress
  for each row execute function public.set_updated_at();

create trigger reader_preferences_set_updated_at
  before update on public.reader_preferences
  for each row execute function public.set_updated_at();

-- Query and RLS lookup indexes
create index idx_stories_pub_published_at
  on public.stories (publication_status, published_at desc);

create index idx_chapters_story_pub
  on public.chapters (story_id, chapter_number)
  where published_at is not null;

create index idx_reading_progress_user_updated
  on public.reading_progress (user_id, updated_at desc);

create index idx_reading_progress_story
  on public.reading_progress (story_id);

create index idx_reading_progress_chapter
  on public.reading_progress (chapter_id);

create index idx_bookmarks_user_created
  on public.bookmarks (user_id, created_at desc);

create index idx_bookmarks_user_chapter
  on public.bookmarks (user_id, chapter_id);

-- Row Level Security
alter table public.stories enable row level security;
alter table public.chapters enable row level security;
alter table public.reading_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reader_preferences enable row level security;

-- Stories: authenticated readers see published stories only
create policy "Authenticated readers can view published stories"
  on public.stories
  for select
  to authenticated
  using (publication_status = 'published');

-- Chapters: authenticated readers see published chapters of published stories only
create policy "Authenticated readers can view published chapters"
  on public.chapters
  for select
  to authenticated
  using (
    published_at is not null
    and exists (
      select 1
      from public.stories s
      where s.id = chapters.story_id
        and s.publication_status = 'published'
    )
  );

-- Reading progress: strictly per-owner and tied to published chapters
create policy "Users can view their own reading progress"
  on public.reading_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own reading progress"
  on public.reading_progress
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = reading_progress.chapter_id
        and c.story_id = reading_progress.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

create policy "Users can update their own reading progress"
  on public.reading_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = reading_progress.chapter_id
        and c.story_id = reading_progress.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

create policy "Users can delete their own reading progress"
  on public.reading_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Bookmarks: strictly per-owner and tied to published chapters
create policy "Users can view their own bookmarks"
  on public.bookmarks
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own bookmarks"
  on public.bookmarks
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = bookmarks.chapter_id
        and c.story_id = bookmarks.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

create policy "Users can update their own bookmarks"
  on public.bookmarks
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = bookmarks.chapter_id
        and c.story_id = bookmarks.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

create policy "Users can delete their own bookmarks"
  on public.bookmarks
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Reader preferences: strictly per-owner
create policy "Users can view their own preferences"
  on public.reader_preferences
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own preferences"
  on public.reader_preferences
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own preferences"
  on public.reader_preferences
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own preferences"
  on public.reader_preferences
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

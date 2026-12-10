-- Add reading_mode preference ('classic' | 'immersive') and reusable story_companions table

alter table public.reader_preferences
  add column if not exists reading_mode text not null default 'classic'
  check (reading_mode in ('classic', 'immersive'));

create table if not exists public.story_companions (
  story_id uuid primary key references public.stories(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists story_companions_set_updated_at on public.story_companions;

create trigger story_companions_set_updated_at
  before update on public.story_companions
  for each row execute function public.set_updated_at();

alter table public.story_companions enable row level security;

drop policy if exists "story_companions_select_published" on public.story_companions;

create policy "story_companions_select_published"
  on public.story_companions
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.stories s
      where s.id = story_id
        and s.publication_status = 'published'
    )
  );

-- Lightweight, aggregated reading analytics (daily activity + per-chapter reads)

create table if not exists public.reading_activity_daily (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  activity_date date not null,
  active_seconds integer not null default 0 check (active_seconds >= 0),
  sessions_count integer not null default 0 check (sessions_count >= 0),
  hourly_seconds integer[] not null default array_fill(0, array[24]) check (cardinality(hourly_seconds) = 24),
  updated_at timestamptz not null default now(),
  unique (user_id, story_id, activity_date)
);

create table if not exists public.chapter_reads (
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  chapter_id uuid not null,
  active_seconds integer not null default 0 check (active_seconds >= 0),
  max_progress numeric(6,4) not null default 0 check (max_progress >= 0 and max_progress <= 1),
  completed_at timestamptz,
  first_read_at timestamptz not null default now(),
  last_read_at timestamptz not null default now(),
  primary key (user_id, chapter_id),
  foreign key (story_id, chapter_id) references public.chapters(story_id, id) on delete cascade
);

drop trigger if exists reading_activity_daily_set_updated_at on public.reading_activity_daily;

create trigger reading_activity_daily_set_updated_at
  before update on public.reading_activity_daily
  for each row execute function public.set_updated_at();

create index if not exists idx_reading_activity_daily_user_date
  on public.reading_activity_daily (user_id, activity_date desc);

create index if not exists idx_reading_activity_daily_user_story
  on public.reading_activity_daily (user_id, story_id);

create index if not exists idx_chapter_reads_user_story
  on public.chapter_reads (user_id, story_id);

alter table public.reading_activity_daily enable row level security;
alter table public.chapter_reads enable row level security;

drop policy if exists "Users can view their own daily reading activity" on public.reading_activity_daily;
create policy "Users can view their own daily reading activity"
  on public.reading_activity_daily
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own daily reading activity" on public.reading_activity_daily;
create policy "Users can insert their own daily reading activity"
  on public.reading_activity_daily
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.stories s
      where s.id = reading_activity_daily.story_id
        and s.publication_status = 'published'
    )
  );

drop policy if exists "Users can update their own daily reading activity" on public.reading_activity_daily;
create policy "Users can update their own daily reading activity"
  on public.reading_activity_daily
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.stories s
      where s.id = reading_activity_daily.story_id
        and s.publication_status = 'published'
    )
  );

drop policy if exists "Users can delete their own daily reading activity" on public.reading_activity_daily;
create policy "Users can delete their own daily reading activity"
  on public.reading_activity_daily
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can view their own chapter reads" on public.chapter_reads;
create policy "Users can view their own chapter reads"
  on public.chapter_reads
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own chapter reads" on public.chapter_reads;
create policy "Users can insert their own chapter reads"
  on public.chapter_reads
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = chapter_reads.chapter_id
        and c.story_id = chapter_reads.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

drop policy if exists "Users can update their own chapter reads" on public.chapter_reads;
create policy "Users can update their own chapter reads"
  on public.chapter_reads
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chapters c
      join public.stories s on s.id = c.story_id
      where c.id = chapter_reads.chapter_id
        and c.story_id = chapter_reads.story_id
        and c.published_at is not null
        and s.publication_status = 'published'
    )
  );

drop policy if exists "Users can delete their own chapter reads" on public.chapter_reads;
create policy "Users can delete their own chapter reads"
  on public.chapter_reads
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.record_reading_activity(
  p_story_id uuid,
  p_chapter_id uuid,
  p_activity_date date,
  p_hour integer,
  p_seconds integer,
  p_session_inc integer default 0,
  p_chapter_progress numeric default 0
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_seconds integer := least(300, greatest(0, coalesce(p_seconds, 0)));
  v_session_inc integer := least(1, greatest(0, coalesce(p_session_inc, 0)));
  v_hour_idx integer := least(23, greatest(0, coalesce(p_hour, 0))) + 1;
  v_progress numeric(6,4) := least(1, greatest(0, coalesce(p_chapter_progress, 0)));
  v_date date := coalesce(p_activity_date, current_date);
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1
    from public.chapters c
    join public.stories s on s.id = c.story_id
    where c.id = p_chapter_id
      and c.story_id = p_story_id
      and c.published_at is not null
      and s.publication_status = 'published'
  ) then
    raise exception 'Published chapter not found';
  end if;

  if v_seconds = 0 and v_session_inc = 0 and v_progress = 0 then
    return;
  end if;

  insert into public.reading_activity_daily (
    user_id,
    story_id,
    activity_date,
    active_seconds,
    sessions_count,
    hourly_seconds
  )
  values (
    v_user_id,
    p_story_id,
    v_date,
    0,
    0,
    array_fill(0, array[24])
  )
  on conflict (user_id, story_id, activity_date) do nothing;

  update public.reading_activity_daily
  set
    active_seconds = active_seconds + v_seconds,
    sessions_count = sessions_count + v_session_inc,
    hourly_seconds[v_hour_idx] = coalesce(hourly_seconds[v_hour_idx], 0) + v_seconds
  where user_id = v_user_id
    and story_id = p_story_id
    and activity_date = v_date;

  insert into public.chapter_reads (
    user_id,
    story_id,
    chapter_id,
    active_seconds,
    max_progress,
    completed_at,
    first_read_at,
    last_read_at
  )
  values (
    v_user_id,
    p_story_id,
    p_chapter_id,
    v_seconds,
    v_progress,
    case when v_progress >= 0.9 then now() else null end,
    now(),
    now()
  )
  on conflict (user_id, chapter_id) do update
  set
    active_seconds = public.chapter_reads.active_seconds + v_seconds,
    max_progress = greatest(public.chapter_reads.max_progress, v_progress),
    completed_at = coalesce(
      public.chapter_reads.completed_at,
      case when greatest(public.chapter_reads.max_progress, v_progress) >= 0.9 then now() else null end
    ),
    last_read_at = now();
end;
$$;

revoke all on function public.record_reading_activity(uuid, uuid, date, integer, integer, integer, numeric) from public;
grant execute on function public.record_reading_activity(uuid, uuid, date, integer, integer, integer, numeric) to authenticated;

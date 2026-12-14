-- Add adaptive auto-scroll preferences to reader_preferences

alter table public.reader_preferences
  add column if not exists auto_scroll_wpm integer not null default 220
    check (auto_scroll_wpm between 100 and 420),
  add column if not exists auto_scroll_adaptive boolean not null default true,
  add column if not exists auto_open_summary boolean not null default true,
  add column if not exists auto_advance_chapter boolean not null default true;

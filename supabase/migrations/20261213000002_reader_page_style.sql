-- Add page_style preference ('scroll' | 'book') to reader_preferences

alter table public.reader_preferences
  add column if not exists page_style text not null default 'scroll'
  check (page_style in ('scroll', 'book'));

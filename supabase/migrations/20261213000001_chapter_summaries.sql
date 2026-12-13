-- Add optional neutral narrator-recap summary column to public.chapters

alter table public.chapters
  add column if not exists summary text;

alter table public.chapters
  drop constraint if exists chapters_summary_length_check;

alter table public.chapters
  add constraint chapters_summary_length_check
  check (summary is null or char_length(summary) <= 4000);

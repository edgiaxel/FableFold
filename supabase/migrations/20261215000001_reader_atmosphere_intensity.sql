-- Add reader atmosphere intensity preference to reader_preferences

alter table public.reader_preferences
  add column if not exists atmosphere_intensity text not null default 'full'
    check (atmosphere_intensity in ('off', 'subtle', 'full'));

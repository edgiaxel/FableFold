-- Allow 'full' desktop reading width option in reader_preferences

alter table public.reader_preferences
  drop constraint if exists reader_preferences_reading_width_check;

alter table public.reader_preferences
  add constraint reader_preferences_reading_width_check
  check (reading_width in ('narrow', 'normal', 'wide', 'full'));

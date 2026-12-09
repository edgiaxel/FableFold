-- Local development seed only (not applied to remote production without --include-seed).
-- Uses arbitrary generic literary sample prose to verify local development.

insert into public.stories (
  id,
  title,
  slug,
  synopsis,
  cover_url,
  genres,
  tags,
  publication_status,
  completion_status,
  published_at
)
values (
  '11111111-1111-4111-8111-111111111111',
  'The Cartographer of Salt & Ash',
  'cartographer-of-salt-and-ash',
  'When the tide recedes past the breakwater for the first time in a century, an archival mapmaker finds a sunken brass instrument still ticking to a vanished coastline.',
  null,
  array['Mystery', 'Literary Fiction'],
  array['coastal', 'archives', 'slow-burn'],
  'published',
  'ongoing',
  now() - interval '2 days'
)
on conflict (slug) do nothing;

insert into public.chapters (
  id,
  story_id,
  chapter_number,
  title,
  content_markdown,
  word_count,
  published_at
)
values
(
  '22222222-2222-4222-8222-222222222201',
  '11111111-1111-4111-8111-111111111111',
  1,
  'Low Water at the Old Pier',
  E'### 05:40 AM — North Breakwater\n\nFog clung to the granite pilings like damp wool, softening the clang of buoy bells across the harbor. Elena knelt beside the exposed stone steps where green weed still dripped.\n\n*She brushed silt away from the brass housing with the cuff of her coat.*\n\n**Marcus:** "You came down before the harbormaster even lit the quay lamps."\n\n**Elena:** "Look at the engraving along the rim. That meridian has not been printed since 1894."\n\nMarcus crouched beside her, squinting at the fine Roman numerals etched beneath the salt crust. The needle inside the cracked glass shifted a fraction of a degree toward open water, though no wind moved across the basin.\n\n---\n\nBy seven o''clock the tide was turning, and neither of them had climbed back to the street.',
  142,
  now() - interval '2 days'
),
(
  '22222222-2222-4222-8222-222222222202',
  '11111111-1111-4111-8111-111111111111',
  2,
  'Ledgers in the Reading Room',
  E'### 02:15 PM — Municipal Archive\n\nRain ticked steadily against the tall clerestory windows while Elena unrolled the linen survey charts across table four.\n\n**Elena:** "Three ships reported the same reef in November, yet the spring soundings show thirty fathoms of clear water."\n\n*Marcus set a chipped stoneware mug beside the brass dividers and leaned over the margin notes.*\n\n**Marcus:** "Someone erased the ink lines after the binding was sewn. You can still feel the groove in the paper."\n\nOutside, the harbor bell tolled the half-hour, and somewhere inside the lower stacks a heavy oak door clicked shut.',
  104,
  now() - interval '1 day'
)
on conflict (story_id, chapter_number) do nothing;

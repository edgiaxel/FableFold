# STORY-PRODUCTION-PLAN.md: Tokyo Ghoul: The Ghoul Society, Book One

> [!CAUTION]
> **⚠ FULL SPOILERS. CLIENT: DO NOT READ THIS FILE. ⚠**
> It names the culprit, every death, the ending, and the plans for Books Two and Three.
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION. NEVER PUBLISH.** Nothing here may enter Supabase, `CHAPTER_SUMMARIES.json`, `COMPANION_DATA.json`, commit messages, or chat with the client.
>
> **Workflow gate:** **PASS 2 AUTHORISED, OUTCOME B (APPROVED WITH NOTES).** All notes applied below. Drafting authorised for all 26 chapters.

**Order of authority:** Appendix B (the Pass 2 brief, verbatim), then the approved defaults in this plan as amended in §0, then the original blueprint in §7 and Appendix A. Where an older section still shows a superseded figure, §0 and Appendix B win.

**Label key.** `BLUEPRINT` = supplied by the Creative Director. `DEFAULT` = Greg's gap-fill, used unless overruled. `DECISION` = changes something the reader will feel, so it is not adopted until approved.

---

## 0. Pass 2 Rulings Applied

Every finding is **RESOLVED**. Full text of the rulings is in Appendix B.

| ID | Status | What now governs the draft |
|---|---|---|
| F-01 | RESOLVED, with additions | Kurata is registered at the home as Minegishi Gen. From Mon 20 May he is on a closed operation, phone surrendered. He gets the messages late Tue morning, telephones the **home**, asks for a wake. Released Thu afternoon, goes straight there, reads the sign |
| F-02 | RESOLVED as recommended | Yuuka knew. She had counted Yuuri as family, so not as a visitor |
| F-03 | RESOLVED, corrected | 53 approved. Fusa's sheet says *direct cremation, no mourners*. Yuuri takes only the ordinary portion and dresses her anyway. The phone rings near noon. Practice planted in Ch. 1 or 2 and counted in Ch. 4 (**CLU-23**). **No kilograms on the page:** portions, households, weeks. Spring killings make the shortage survivable, never close it |
| F-04 | RESOLVED, with additions | Scene on Fri 14 June approved. Knowledge dates in §9.3 replaced. In Ch. 24 his evidence is not news to her and he sees it. The Tateno truth is the blow that lands |
| F-05 | RESOLVED | Ayato removed from the book. Original Aogiri boy in a plain mask |
| F-06 | RESOLVED | One chapter, about 7,800 words, four scenes, clock in Appendix B Part 4 replaces §8.3 |
| F-07 | RESOLVED, with addition | Report names Yuusei as inside source and omits Yuuka, because he wants to find her himself |
| F-08 | RESOLVED | The family kettle **is** the Tatenos' kettle. Toki lifted it off |
| F-09, F-11, F-12, F-15, F-17 to F-21, F-23 to F-28, F-30 | RESOLVED | Defaults adopted |
| F-10 | RESOLVED | **Sugaya Sanae.** Checked against canon: no match. Replaced throughout |
| F-13 | RESOLVED | Stock went to wards hit by the breakout. After December Kurata stopped chasing her request |
| F-14 | RESOLVED, changed | Toki ends in the **old boiler room**, locked at her own request, Seijirou outside the door |
| F-16 | RESOLVED | Neighbourhood Obon was in July, a week before the fire. They light theirs in August |
| F-19b | RESOLVED | Ch. 20 *Tea First*. Ch. 22 *Paper Wishes* |
| F-22 | RESOLVED, visible | On the morning of 3 June Yuuka takes the care-home calendar off the wall |
| F-29 | RESOLVED | Kurata's certainty: nobody has died at the home since 2 June |
| O-01 to O-08 | RESOLVED | Defaults adopted |
| Q-01 | RESOLVED | One mode per scene. Quoted prose for 17, 18, 20, 26, the call in 24, all of 25. Labels for crowded family scenes |
| Q-02 to Q-06 | RESOLVED | Defaults adopted |
| Ch. 19 knowledge | RESOLVED | The ledger shows only boxes, dates, sums. Yuurei says what she sold was already dead. Yuuko suspects. All learn in Ch. 21 |
| §11 improvements 1 to 6 | ADOPTED | Loudspeaker rule confirmed: campaign vans may use loudspeakers 08:00 to 20:00 only, including the eve of the vote |
| Story folder location | CONFIRMED | `story-workspace/universes/<slug>/` is the repo convention. Not moved |

### 0.1 Approved word plan (replaces §12 figures)

| Ch. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Words | 3,800 | 3,500 | 3,500 | 3,000 | 3,600 | 3,200 | 3,000 | 3,000 | 3,200 | 4,300 | 4,200 | 3,400 | 3,000 |

| Ch. | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Words | 3,500 | 3,200 | 2,800 | 3,600 | 4,000 | 3,700 | 5,600 | 4,500 | 3,300 | 4,000 | 4,400 | 7,800 | 4,300 |

Total **99,400**. Parts: 26,600 / 24,800 / 24,200 / 23,800. About 6.6 to 8.3 hours.

---

## 1. Story Metadata

| Field | Value |
|---|---|
| Working title | `Tokyo Ghoul: The Ghoul Society`, Book One: `The Cold Room` |
| Slug | `tokyo-ghoul-the-ghoul-society-book-1` (no existing folder or repo mention conflicts) |
| `publication_status` / `completion_status` | `draft` / `ongoing` |
| `genres` (display) | Dark Fantasy, Horror, Psychological Drama, Action, Mystery |
| `primary_genre` / `secondary_genres` | `Fantasy` / `Horror`, `Romance / Drama` (drama only, no romance plot), `Action / Adventure`, `Mystery / Detective / Thriller` |
| `slice_of_life_mode` | `n/a` |
| `pov_and_tense` | Rotating close third person, past tense, one viewpoint per scene |
| `dialogue_style` | `mixed` (`DEFAULT`, see §6.4 and Q-01) |
| `planned_chapters` | 26 in four parts |
| `narrative_scale` | `standard-novel` (one volume of a multi-part work) |
| `estimated_word_count` | `"~99400"` |
| `estimated_reading_time` | `"~6.6-8.3 hours"` |
| `continuity_category` / `continuity_track` | `AU` / `standalone-au` |
| `continuation_intent` | `new-au` |
| `story_expansion_plan` | `series-installment` (matches "one installment within a planned series"). `first-installment` is equally valid in the repo schema |
| `series_or_universe_id` | `tokyo-ghoul-the-ghoul-society` |
| `shared_continuity_with` | `[]` until Book Two exists |
| `canon_packs` / `cast_mode` / `original_cast` | `["yuu-household"]` / `hybrid` / `true` |
| `langley_form` | `human-au` |
| Spoiler-blind reader | **YES** |

**Fields the blueprint did not supply, derived here:** slug form, series ID, dialogue style, companion mode, `continuation_intent`, display genre list, Layer 2 module mapping.

**Content rating note for production:** adult horror. Explicit gore, body horror, cannibalism and permanent protagonist death are client-approved. Hard limits are in §6.5.

---

## 2. Applicable Genre Standards

| Role | Module | What it governs here |
|---|---|---|
| Primary | `genres/FANTASY.md` | Ghoul biology, factions and house rules stay consistent and are taught through use. No chosen one, no bloodline reveal |
| Secondary | `genres/HORROR.md` | Hunger, bodies, dread, aftermath. The Independent Threat Principle is met: ghouls, the CCG, Aogiri and V all predate the family |
| Secondary | `genres/ROMANCE_DRAMA.md` | Family drama half only. Subtext, imperfect apologies, aftershocks that carry over |
| Secondary | `genres/ACTION_ADVENTURE.md` | Ch. 2, 10, 12, 14, 21, 25 |
| Secondary | `genres/MYSTERY_THRILLER.md` | Fair-play clue tracking, exact dates and handwriting, no culprit from nowhere |

- **Shared Readability Rule** (where, goal, what is happening, resources, obstacle, consequence) is mandatory in the six action chapters above.
- **Tone referee:** where modules pull apart, dark fantasy with horror restraint wins. Comedy is allowed before a wound and after one, never during.

---

## 3. Canon, Continuity and Story Expansion Classification

| Check | Result |
|---|---|
| Story classification | New independent AU, set inside Tokyo Ghoul **manga** continuity as a side story |
| SACRED-TIMELINE isolation | **Pass.** No Fukuoka, no Mizuno tree, no mansion, no 2026 ages, no droid. The canon pack is read-only and untouched |
| Other AU isolation | **Pass.** No shared continuity with any existing Fablefold story |
| Axel or reader stand-in | **Pass.** None present, none implied |
| 12/13 used as plot mechanics | **Pass.** The number of sisters is never commented on. One line in Ch. 13 needs care (F-18) |
| Fandom source discipline | **Pass.** Root A not used. Anime-only participation in the July 2013 operation was identified and excluded |
| Expansion class | Trilogy confirmed. Prequel and spin-off are speculative only. Book One closes its own question fully |

### 3.1 Canon verification (Part 4.4 of the blueprint)

**Method and its limit.** I could not open the manga itself. I checked the Tokyo Ghoul Wiki, which cites manga chapters, and ignored entries marked anime-only. Chapter numbers are given so the Creative Director can confirm at the source. `:re` marks the sequel's numbering.

| Item | Finding | Manga cite via wiki | Status |
|---|---|---|---|
| Ward 18 is Arakawa | Confirmed | `:re` 43 | ✅ |
| Kaneki's accident and hospital, October 2012 | Accident is dated October. The exact discharge day (21 October) was **not** confirmed | Timeline page | ✅ month, ⚠ day. Nothing in our plot depends on the day |
| 11th Ward battle and Cochlea breakout | 19 to 20 December. Assault starts **20:00**, sniper removed about 23:05, buildings held by 00:22 | 60, 64, 66, 78 | ✅ |
| Operation against Anteiku | Dated **mid to late July** of the following year. **July is confirmed.** The exact day is not given | 89, 125 | ✅ Saturday 20 July fits. The fallback in Part 4.4 is **not needed**, but keep the on-page wording "the operation in the 20th" anyway |
| `:re` opens June 2015 | Not confirmed. The first firm `:re` date found is 11 November 2015 | Timeline page | ⚠ Book Two and Three issue only |
| Anything established about the 18th Ward | **Yes, and it matters.** It is the territory of the **Blades**, a ghoul gang led by Miza Kusakari, later absorbed into Aogiri. The Blades came from ghouls living **underground** | `:re` 43, 98, 99 | 🔴 Conflict, see F-11 |
| Which ranks carry a quinque | Academy graduates start at **Rank 2** and ghoul investigators may carry quinque. Bureau investigators carry Q-bullet firearms only | 53, 58, vol. 6 bonus | ✅ Yuusei as Rank 2 at 21 is right. 🔴 But she should then own a quinque, see F-13 |
| Ghoul investigators versus ward staff | Ghoul investigators belong to the Main Office and are sent to wards. Ward branches are staffed by bureau investigators | 58 | ✅ Kurata is on long assignment to the 18th |
| Rc gates outside CCG buildings | Too expensive for most buildings. Restricted to CCG and **government** buildings | Rc scan gate page | 🔴 Hospital scanner needs a reason, see F-09 |
| Half-humans | No kagune, no kakugan, normal food, superhuman body, fast ageing. **They do register as ghouls at Rc gates** | `:re` 49, 83 | ✅ Ch. 15 works. Every *known* one comes from the Sunlit Garden, so nobody around Yuuki should have a tidy word for it |
| Ghoul mothers absorbing the child | Consistent with the blueprint as written | not individually cited | ✅ |
| Ayato in Aogiri, December 2012 | He is **badly injured on the night of 19 to 20 December**, and the rabbit mask is his **second** mask, first worn around July 2013 | battle page, character page | 🔴 Ch. 11 crossing fails twice, see F-05 |
| Suzuya, 19 December | White hair, stitched. In action at the front until about 23:05 | 60 | ✅ if the glimpse is before 20:00 or after 23:05 |
| Amon at a grave, 5 December | Mado is killed in November, and Amon and Akira later meet at that grave | Kasahara battle, Amon page | ✅ Amon alone. Do not stage or mention the meeting with Akira |
| Anteiku, 23 November | Kaneki is working there and is taken only in December | 52, 58 | ✅ |
| Tsukiyama and the restaurant | Canon restaurant is in the 7th Ward. Others exist | 37 | ✅ Keep our venue unnamed and in another ward. Do not restage the canon show |
| Uta and Itori | Uta's studio is in the 4th Ward, Itori's bar is Helter Skelter | 11, 33 | ✅ |
| Arima | White hair by 2013. Deployed underground during the operation | character page | ✅ A silent morning corridor pass is safe |
| Hunger | One body lasts one to two months. Starvation brings headaches, then loss of self, even against loved ones | 2, 6 | ✅ Supports Ch. 14 and 25. Raises F-14 |
| Ghoul senses | They can tell human from ghoul by scent and hear footsteps far off | 7, 14 | ✅ Use it. Ghoul sisters should not be surprised by people who are merely quiet |
| Human illness that raises Rc | "Rc cell over-secretion disease" (ROS), rare, real in canon | `:re` 42 | ✅ Gives Yuuki's doctor's letter a perfect false diagnosis |
| Origin of ghouls | Late canon theory exists: a historic individual and spores | Ghoul page | ✅ Book Three's testimony can sit beside it |

**Original names checked against 323 canon entries.** One duplicate surname: **Tamaki** (Mizurou Tamaki, Suzuya's squad). See F-10. Near-sounds that are acceptable: Kurata / Kurita, Nakahara / Nakajima. "Yuuri" and "Yuuki" exist as minor canon given names and are harmless. All other names are clear, including Hafuri, Kurata, Minegishi, Asahina, Onizuka, Genda, Kagiya, Tateno, Nagamochi and Yomawari.

---

## 4. Setting and Timeline

### 4.1 Place

Hafuri Funeral Hall, Minami-Senju, 18th Ward (Arakawa). Layout as supplied, with one binding addition: the floor map in §8.4.

**Naming rule (`DEFAULT`):** ward numbers belong to ghouls and investigators. Family, neighbours and mourners say Arakawa, Adachi, Minami-Senju. This also protects clue 9.

**Real-world checks**

| Item | Result |
|---|---|
| Cremation no earlier than 24 hours after death | Correct (1948 law). Every body in the outline clears it |
| Bone-picking, two people to one bone, feet first | Correct |
| Kozukappara and the dissection of 4 March 1771 | Correct |
| 23 November 2012 a public holiday (Friday) | Correct |
| Obon on 13 August in Tokyo | Partly. Tokyo observance is mixed, and old districts often keep mid-**July**. See F-16 |
| 6 September 2013 | Counting 20 July as day one, this is **exactly the 49th day**, when the dead are held to leave. The blueprint's date is stronger than it looks. Use it in Ch. 26 |
| Hall versus crematorium | Public cremations happen at an outside crematorium. Only ghoul dead burn at the hall. See F-26 |

### 4.2 Weekdays

Every dated weekday in the blueprint was computed. **All 26 chapters are correct. No mismatches.** 11 February 2010 was a Thursday.

### 4.3 Ages and school years

Computed from the birth dates, using Japan's April to March school year. **All supplied ages, stages and birthdays are correct.**

| Sister | Dec 1994 | Feb 2010 | Oct 2012 | July 2013 | Stage 2012 → 2013 |
|---|---:|---:|---:|---:|---|
| Yuuka | 9 | 24 | 27 | 28 | working |
| Yuuna | 7 | 22 | 24 | 25 | working |
| Yuurei | 6 | 22 | 24 | 25 | working |
| Yuunagi | 4 | 19 | 22 | 23 | working |
| Yuuri | 3 | 18 | 21 | 22 | working |
| Yuusei | 3 | 18 | 21 | 21 | CCG. Two-year Academy 2010 to 2012, then Rank 2 |
| Yuusha | 2 | 17 | 20 | 20 | working, may drink legally |
| Yuumi | 2 | 17 | 19 | 20 | art student, 2nd → 3rd year |
| Yuuko | 1 | 16 | 19 | 20 | university, 1st → 2nd year |
| Langley | infant | 15 | 18 | 18 | of 3rd-year high school age until March 2013 (F-23) |
| Yuuki | unborn | 14 | 17 | 18 | 3rd-year high school, graduates March 2013 |
| Yuume | unborn | 14 | 17 | 18 | 2nd → 3rd-year high school |
| Yuura | unborn | 11 | 14 | 15 | 2nd → 3rd-year middle school |

- 14 December 1994 is about week 28 of Toki's pregnancy. "Six months pregnant" holds.
- Toki's daughters were 5, 3 and 1 when Seijirou met her in 1993. Holds.
- "For eighteen years" (1994 to 2012) holds.
- Yuuka has carried this for three years and nine months by June 2013. Say "nearly four years".

### 4.4 Backstory ledger

| Date | Event | Source |
|---|---|---|
| 3 Mar 1991 | Misao dies, days after Yuuri's birth | BLUEPRINT |
| 1993 | Seijirou finds Toki in the cold room | BLUEPRINT |
| Wed 14 Dec 1994 | The Tateno deaths in Adachi. Yuuka, 9, opens the back door | BLUEPRINT |
| 9 Mar 1995 | Yuuki born | BLUEPRINT |
| before 2003 | Yuumi and Yuume join, old enough to remember other names and being poor | DEFAULT: winter 2001, aged 9 and 6 |
| about 2000 | Yuura found in the tunnels | DEFAULT: aged about 2, too young to remember another name. Her birth date is the family's guess |
| spring 2009 | Supply starts to fall short | BLUEPRINT, cause in F-15 |
| Sept 2009 | Yuuka helps the first man at Shirasagi-en | DEFAULT month |
| Oct to Dec 2009 | Langley's father dies. She arrives aged 15 (after 4 October) | BLUEPRINT window, computed |
| mid-Nov 2009 | Toki tastes it and stops eating | computed from "three months" |
| Thu 11 Feb 2010 | Toki dies | BLUEPRINT |
| 2010, after February | Yuurei pays Asahina with her own kakuhou | BLUEPRINT |
| Apr 2010 to Mar 2012 | Yuusei at the Academy. Asahina cleans her file | DEFAULT |

**Useful overlap:** Langley slept beside her father's coffin during the same weeks that Toki was starving upstairs and Yuuka was beginning. She arrived in the worst winter of the house and has never been told so. Her earliest logs are honest evidence nobody has read.

### 4.5 Timeline Ledger, Book One

| Ch. | Date | Window | Place | POV | State change |
|---:|---|---|---|---|---|
| 1 | Fri 19 Oct 2012 | 04:30 to 21:00 | Hall, all floors | Yuuri | Reader accepts the house |
| 2 | Sat 20 Oct | 22:00 to 05:00 (Sun) | Roof, lane, loading door | Yuume | Stranger brings news of the 11th |
| 3 | Mon 22 Oct | day to night | 18th Ward office, streets, hall | Yuusei | A sister is inside the CCG |
| 4 | Sat 27 Oct | day to late evening | Office, library, kitchen | Yuuko | Yuuko has the books |
| 5 | Sat 10 Nov | 19:00 to about 01:30 | Members' restaurant, last train | Yuume | Yuumi learns what beauty costs |
| 6 | Thu 15 Nov | day | Shirasagi-en | Yuuri | Fusa enters |
| 7 | Fri 23 Nov | day to dusk | 4th Ward, 20th Ward, roof | Yuume | Yuunagi's first doubt |
| 8 | Fri 30 Nov | 23:00 to 04:00 (Sat) | Office, cold room | Yuuko | Cards of 26 Nov, death of 28 Nov |
| 9 | Wed 5 Dec | day to night | Cemetery, archive, hall | Yuusei | Kettle file opened |
| 10 | Wed 19 Dec | 15:00 to 03:00 (Thu) | 11th Ward perimeter | Yuusei | She spares the boy. Senzaki sees |
| 11 | Sun 23 to Tue 25 Dec | three days | Lane, tunnels, kitchen | Yuume | Rations quartered. "I'll manage it" |
| 12 | Mon 31 Dec | 21:00 to 00:00 | Greenhouse, boiler room | Yuuri | Rule one broken |
| 13 | Tue 1 Jan 2013 | morning to night | Shrine, kitchen | Yuuko | She reopens February 2010 |
| 14 | Thu 14 Feb | school day to evening | School roof, home | Yuume | Mizuki knows. Yuume bitten |
| 15 | Sat 9 Mar | day | Hospital, riverside bench | Yuuko | Yuuki's condition known to Yuuko |
| 16 | Sat 6 Apr | afternoon | Shirasagi-en garden | Yuuri | Promise of ten years |
| 17 | Tue 21 May | 05:00 to 12:00 | Preparation room | Yuuri | Fusa dead (night of Mon 20). Card says Sat 18 |
| 18 | Thu 23 May, coda Fri 24 May | 17:00 to 23:30, next day | Hall, crematorium | Kurata | He knows what was done to his mother |
| 19 | Sun 2 June | afternoon to evening | Archive room | Yuuko | Yuuka named |
| 20 | Sun 2 to Mon 3 June | night to morning | Kitchen, with 1994, 2009, 2010 | Yuuka | Confession. The killings stop (F-22) |
| 21 | Sat 15 June | night | Boiler room, lane | Yuume (plus one Yuusei scene, F-04) | Kakuhou trade exposed |
| 22 | Sun 7 July | evening | Seijirou's room, kitchen | Yuuko | Truth of 1994 |
| 23 | Wed 17 July | evening to dawn (Thu) | Kitchen, roof | Yuume | Last full table |
| 24 | Sat 20 July | 09:00 to 20:20 | HQ, coffee shop, laundromat | Yuusei | Forty minutes |
| 25 | Sat 20 July | 20:20 to 23:10 | Hall, every level | Yuume, Yuusei | The hall falls |
| 26 | Tue 13 Aug, Fri 6 Sept | dusk, then day to night | Ruins, HQ, flat | Yuusei | The briefcase |

Sunset on 20 July is close to 19:00, so the raid is fully dark. The two-day lead on the pre-dated cards is identical in Ch. 8 and Ch. 17, which is good clue craft and should be noticed by Yuuko.

---

## 5. Character and Relationship Configuration

### 5.1 Retained, modified, discarded

| Element | Status |
|---|---|
| Given names, core temperaments, speech habits (canon pack profiles) | **Retained, grounded.** Habits drop away under pressure |
| `she/her` for all, including Yuusei and Langley | **Retained** |
| Birth dates, ages, birth order, bodies | **Modified** per blueprint 5.2 |
| Family ties, surnames | **Modified.** One household, one legal surname (Hafuri), full, half and adoptive sisters |
| Six family branches, original surnames, parents, grandparents, Fukuoka, mansion, vehicles, modern household | **Discarded** |
| Langley's droid body, screen, system voice | **Discarded.** Human, adopted, born Verica Langley |
| Axel or any stand-in | **Excluded** |

### 5.2 Nature check

- **Ghouls (six):** Yuurei, Yuunagi, Yuusha, Yuumi, Yuume, Yuura. This matches the six sisters at the second table in Ch. 1.
- **Humans (six):** Yuuka, Yuuna, Yuuri, Yuusei, Yuuko, Langley.
- **Half-human (one):** Yuuki. Half-sister to Yuuka, Yuuna and Yuuri through Seijirou, and to Yuurei, Yuunagi and Yuusha through Toki. "Half-sister to six others" is correct.

### 5.3 Voice sheet for drafting

| Sister | Baseline | Under pressure |
|---|---|---|
| Yuuka | Warm, exact, never raises her voice | Becomes *more* courteous. Answers precisely the question asked |
| Yuuna | Blunt, loud, swears | Goes quiet and does something with her hands |
| Yuurei | Formal, dated, indirect | Short sentences without honorifics |
| Yuunagi | Slow, kind | The same voice, with the kindness removed |
| Yuuri | Half-sentences, apologies | Complete, calm sentences, only near the dead |
| Yuusei | Tired jokes, "short version" | The jokes stop first |
| Yuusha | Loose, tactile, funny | Sober, brief and correct |
| Yuumi | Critical, polished | Bad grammar, then silence |
| Yuuko | Torrents of explanation | Numbers with no commentary |
| Langley | Dry, quantified | Forgets to be dry |
| Yuuki | As few words as possible | Full sentences, which alarms people |
| Yuume | Bossy, prices, denials | Plain statements of fact |
| Yuura | Fast questions | Stops asking |

### 5.4 Cast load by scene

Group scenes stay at three to six speakers. The full family is on the page together only in Ch. 13 and Ch. 23. In both, use small overlapping clusters, never a round of turns.

---

## 6. Worldbuilding Requirements

### 6.1 Binding rules

Blueprint Parts 4.1 to 4.3 apply unchanged. Reminders that drafting is most likely to break:

- Born ghouls only. No sister is one-eyed. No kinship with canon characters. Nobody causes, prevents or explains a canon event.
- Coffee and water are safe for all. Everything else at the first table makes the second table ill.
- Quinque come from kakuhou. The "taken warm" belief in Ch. 25 is **Kurata's habit**, not a law of the world. Canon does not support it as a rule.
- "V" is never named in Book One. Asahina is "from the pension office".
- The handling note in Part 4.5 is absolute. No link, by plot, image or insult, between ghouls and historical outcast communities.

### 6.2 The supply model (needed because Yuuko does this arithmetic on the page)

The blueprint gives membership (about 60, then over 200) and says rations are "halved, then halved again", but no quantities. Tested with a simple model anchored to canon (one body feeds one ghoul for one to two months), those halvings come out almost exactly right.

| Quantity (`DEFAULT`) | Value |
|---|---|
| Full monthly ration, adult | about 3 kg |
| Ordinary portion from one body, under the robe only | about 6 kg |
| Bodies handled per month, including care-home and city contracts | about 28 |
| Ordinary supply | about 170 kg a month |
| Need, autumn 2012 (60 members) | about 180 kg |
| Need after the 11th Ward (200) | about 600 kg |
| Halved, then halved again (200) | 300 kg, then **150 kg**, which the hall can just supply |

**The gap it exposes is F-03:** a normal portion from one murdered resident feeds about two people for a month. The model only holds if people with no visitors yield far more.

### 6.3 Fact and fiction

Real: Minami-Senju, the tram line, funeral law, bone-picking, Kozukappara. Fictional: the hall, Shirasagi-en, the Society, all staff and clients, the ghoul tunnels. Shirasagi-en must not resemble a real institution. No real funeral company is named.

### 6.4 Style guide

| Topic | Rule |
|---|---|
| Viewpoint | One per scene. Yuuko, Yuusei, Yuume, Yuuri, plus Kurata (18) and Yuuka (20) once each |
| Closed heads | **Never** enter Yuuka, Yuurei, Yuuki or Seijirou before the truth is out. After it, only Yuuka in Ch. 20 |
| Fair withholding | When a viewpoint sister knows more than the reader, she visibly steps around it. The narration never lies |
| Sentence rule | The worse the event, the plainer the sentence. Temperature and smell first, then shape, then meaning |
| Punctuation | House preference: periods, commas and colons. No em dashes or en dashes in prose |
| Paragraphs | Short, one beat each, for phone screens. Long paragraphs are rare and earned |
| Dialogue format | `mixed`. Speaker labels for ordinary conversation, matching the rest of the library. **Unlabelled quoted prose wherever a label would give something away or break intimacy:** the last line of Ch. 24, masked strangers, voices in the smoke, remembered speech in Ch. 20 |
| Speaker labels | Period-free, five words or fewer. An unidentified person is labelled by what the viewpoint can see |
| Terms | Japanese or canon term once in context, then used freely. At most two new terms a page |
| Honorifics and pet names | Sparing. "Ko-chan" and similar belong mainly to Yuusha |
| Langley's log | `fablefold-document` cards. Clipped entries, sometimes slipping. No system voice, no status tags |
| Fights | Exits, injuries, goals and cost always clear. Short. Injuries persist |
| Gore | Specific, never repeated for effect. Each explicit passage must show the reader something new |
| Comedy | From character. Coffee scenes are truly warm |
| Recurring images | Kettle, chopsticks, white cloth, names in hems, two tables, weight. No more than two active in one scene |
| Forbidden phrase family | Any version of "she would later remember" |
| Scene breaks | `###` headings carry time and place. In Ch. 24 and 25 every heading carries a clock time |

### 6.5 Hard content limits

- No sexual violence, no sexualised gore, no sexual content of any kind involving a minor. Yuume, Yuura, Yuuki, Mizuki and Riku are minors for all or part of the book. Riku's proposal in Ch. 23 is an eight-year-old's politeness and is played only as that.
- Care-home deaths are shown through people and aftermath. **No drug name with a dose, no procedure, no usable method.** On the page it is only "medicated", "sweet", "bitter".
- Dementia is never the joke. Seijirou may be funny. His illness is not.
- No copied canon dialogue, no restaged manga scenes.

---

## 7. Supplied Chapter-by-Chapter Outline (preserved verbatim from the blueprint)

> Reproduced exactly as delivered. Where §8 or §10 proposes a change, this text still wins until the Creative Director approves it.

## PART 9. CHAPTER-BY-CHAPTER OUTLINE

### PART ONE. TWO TABLES

#### 1. The Weight of a Man (about 3,800 words, medium)
- **When and where:** Friday 19 October 2012, 04:30 to 21:00. Hall: preparation room, ceremony room, kitchen.
- **POV and cast:** Yuuri. Yuumi, Yuuna, Yuuka, Seijirou, Yuume, Yuura, Yuuki.
- **Purpose:** Make the reader admire this family's tenderness, then show what it is for.
- **Ease In:** Yuuri washes a retired tram driver before dawn. She talks to him. She is good at this and at little else.
- **Develop:** Yuumi rebuilds his face from a photograph and argues about his eyebrows. The widow cries with relief at how well he looks. Yuuri sews his name into the hem. Between those scenes is one locked half hour the narration walks around: a white cloth, a scale, Yuuna carrying fresh dry ice.
- **Turn:** Evening. Two tables. At one, rice and grilled fish. At the other, six sisters unwrap white cloth, say the tram driver's name, and eat.
- **World:** Introduce funerals and the cold room. Use the word "ghoul" only near the end.
- **Clues:** Yuuri signs a portion card. Yuuki falls asleep over her rice. Yuusei's chair is empty because she starts a new job on Monday.
- **Character:** Yuuri's steadiness is also how she avoids thinking.
- **Ease Out:** Coffee, everyone together. Yuuri washes the scale and it still reads a few grams.
- **Contribution:** The moral contract with the reader. You liked them first.

#### 2. Night Watch (about 3,500 words, medium)
- **When and where:** Saturday 20 October 2012, 22:00 to 05:00. Roof, back lane, loading door.
- **POV and cast:** Yuume. Langley, Yuunagi, Hotaru, Riku, Genda, a starving stranger.
- **Purpose:** Show the Society working at its best. Begin the reader's bond with Yuume.
- **Ease In:** Yuume on the roof with a discount flyer and a stopwatch, pretending she does not enjoy this.
- **Develop:** Members come for their parcels. Riku salutes her. Genda recites the rules to a new member. A starving ghoul from the 11th Ward tries to take Hotaru's parcel. The fight is quick and clumsy, and Yuume's bikaku is shown clearly. She breaks his wrist, then gives him her own portion.
- **World:** What hunger does. Why people come here instead of hunting.
- **Clues:** Yuume notes a sweet, bitter aftertaste in this week's parcel. Yuunagi has noticed it too and says nothing. The stranger speaks of a new organisation in the 11th.
- **Character:** Yuume goes hungry and lies about it badly.
- **Ease Out:** Dawn. Yuunagi puts a cup of coffee beside her without a word.
- **Contribution:** Establishes the loading door, the culvert and Yuume's job. All three return in Chapter 25.

#### 3. Briefcase (about 3,800 words, medium)
- **When and where:** Monday 22 October 2012. CCG 18th Ward office, streets, the hall.
- **POV and cast:** Yuusei. Kurata, office staff, Yuuka, Yuuna, Yuuko.
- **Purpose:** Put a sister inside the enemy and make the enemy likeable.
- **Ease In:** Yuusei, late and over-caffeinated, is handed a visitor's badge by mistake.
- **Develop:** Kurata teaches her to look at a street. They clear a small nest and Yuusei sees a quinque used for the first time, on a frightened man with a grocery bag. She does everything right and vomits afterwards. Kurata buys her tea and does not mention it. That night she reports to Yuuka, as planned since she was fourteen.
- **Clues:** Kurata is surprised by how clean her background check was. He mentions a mother in a care home who thinks he sells insurance. Yuusei asks for access to old files.
- **Character:** Two selves, both sincere.
- **Ease Out:** She lifts the kettle off before it whistles. Yuuna asks why she always does that. She has no answer.
- **Contribution:** Loads the kettle, the case file and the split loyalty.

#### 4. Standard Deviation (about 3,000 words, compact)
- **When and where:** Saturday 27 October 2012. Office, university library, kitchen.
- **POV and cast:** Yuuko. Yuuka, Yuurei, Seijirou, Yuusha, Langley.
- **Purpose:** Hand the ledger to the one person who cannot leave it alone.
- **Ease In:** Seijirou has paid the same florist three times. Yuuko lectures the florist about it.
- **Develop:** Yuuka asks her to take the Society's books. Yuuko builds a model of supply: how many deaths, how many usable, how many mouths. The hall should have begun running short in 2009. It never did. She is delighted. It must be a data error.
- **Clues:** The 2009 step. Toki died in February 2010. Yuurei owns a second, locked ledger. Seijirou calls Yuuko "the little one from Adachi".
- **Character:** Yuuko's joy in being right, shown before it costs anything.
- **Ease Out:** Yuusha, half drunk: "Maybe we were lucky, Ko-chan." Yuuko writes *luck?* in the margin.
- **Contribution:** Starts the mystery in a comic key.

#### 5. Good China (about 4,000 words, long)
- **When and where:** Saturday 10 November 2012, 19:00 to 02:00. A members' restaurant, then the train home.
- **POV and cast:** Yuume. Yuumi, Tsukiyama, masked diners.
- **Purpose:** Show the opposite of the Society: ghouls with money and no shame.
- **Ease In:** Yuume tails her sister across the city, annoyed at the train fare.
- **Develop:** Yuumi has been invited as an artist to design table settings. The hall is beautiful. Tsukiyama praises her eye and asks what the 18th Ward tastes like. Then a living person is brought out as entertainment. The sisters watch from opposite sides of the room. Yuumi holds her smile. Yuume is sick into a napkin worth more than her shoes.
- **World:** Class among ghouls. Masks.
- **Clues:** A gourmet recognises Yuumi's restored faces and remarks that the hall's product "has been rather *medicated* lately".
- **Character:** Yuumi wants beauty without cruelty and has just learned the price list.
- **Ease Out:** On the last train Yuumi lets Yuume sleep on her shoulder and denies it at the station.
- **Contribution:** Why Yuumi will later break the way she does. The medication clue, disguised as snobbery.

#### 6. What Father Said (about 3,200 words, compact)
- **When and where:** Thursday 15 November 2012. Shirasagi-en care home.
- **POV and cast:** Yuuri. Seijirou, Yuuka, Fusa, Dr. Onizuka, Nurse Sugaya.
- **Purpose:** Introduce Fusa and make the care home feel kind.
- **Ease In:** Seijirou puts on a funeral suit for a memory test.
- **Develop:** While he is assessed, Yuuri is cornered by Fusa, who cheats at cards and wants gossip. Yuuri, who can hardly speak to the living, talks for an hour. Everyone at the home adores Yuuka, who knows every resident's name and favourite sweet.
- **Clues:** Yuuka knows who has no visitors. Fusa's son "sells insurance", works nights, carries a case and smells of menthol. Sugaya starts to ask Yuuri something and stops. Seijirou looks at Yuuri and says, "You were the one who cried. The other two just held the kettle."
- **Character:** Yuuri makes her first friend outside the house.
- **Ease Out:** Fusa makes her promise to come back and lose again.
- **Contribution:** Plants Fusa, the method's location, Kurata's link and the 1994 secret, all inside a warm chapter.

#### 7. A Face for Yuura (about 3,300 words, medium)
- **When and where:** Friday 23 November 2012, a public holiday. A mask studio, then a café in the 20th Ward.
- **POV and cast:** Yuume. Yuura, Yuunagi, Uta, Yoshimura, Touka, the boy with the eyepatch.
- **Purpose:** Give Yuura joy. Let canon pass by the window.
- **Ease In:** Yuura cannot sit still for the measurements.
- **Develop:** Uta asks each of them odd, gentle questions. Yuunagi brings greetings to Yoshimura. The two houses do similar work and politely disagree about it. A new boy breaks a cup. Yuume snaps at him, then helps him sweep. He looks like someone who has not slept in weeks.
- **World:** A second model of coexistence.
- **Clues:** Yoshimura says he gathers only those who have already chosen to die, and asks Yuunagi whether the hall can say the same. She answers yes and wonders why he asked.
- **Character:** Yuunagi's first doubt.
- **Ease Out:** Yuura wears the mask on the roof and roars at a freight train.
- **Contribution:** Canon crossing with thematic weight. Yuume's own mask is shown closely, because it comes off in Chapter 25.

#### 8. Order of Entries (about 3,000 words, compact)
- **When and where:** Friday 30 November 2012, 23:00 to 04:00. Office, cold room.
- **POV and cast:** Yuuko. Langley, Yuurei, Yuuki.
- **Purpose:** End Part One on the first true wrong note.
- **Ease In:** Yuuko and Langley share a night shift and bad vending-machine soup.
- **Develop:** Yuuko matches portion cards against Langley's log. One card is dated 26 November. The man died on 28 November. She finds a second, then a fifth. Yuurei appears in the doorway and explains smoothly: families of the terminally ill arrange things in advance. It is a good explanation. It covers three of the five.
- **Clues:** Both dates. Yuurei's collar. Langley's log contains a line she has crossed out. Yuuki, awake for once: "Don't add those up, Yuuko."
- **Character:** Yuuko chooses knowing over peace.
- **Ease Out:** She goes down to the cold room to check the fifth name. He is still there. She apologises to him for the arithmetic.
- **Contribution:** The engine of the book starts.

### PART TWO. WINTER APPETITE

#### 9. White Flowers for a Dove (about 3,200 words, compact)
- **When and where:** Wednesday 5 December 2012. A cemetery, the CCG archive.
- **POV and cast:** Yuusei. Kurata, Amon, an archivist.
- **Purpose:** Let the reader mourn an investigator. Open the Kettle file.
- **Ease In:** Kurata brings flowers for a colleague he did not much like.
- **Develop:** At the grave they meet Amon, raw with grief. Yuusei recognises the look because she has seen it on clients all her life. In the archive she finds the Tateno file: a couple killed in Adachi on 14 December 1994, two children missing and then "located", a neighbour who heard a kettle screaming until dawn. The page naming the undertaker has been removed.
- **Clues:** The missing page. The neighbour also heard a woman humming.
- **Character:** Yuusei lets herself want the killer dead, and it feels clean.
- **Ease Out:** At home someone is humming on the stairs. It is only Yuuna.
- **Contribution:** Makes the reader want the answer that will destroy her.

#### 10. The Eleventh Ward (about 4,300 words, long)
- **When and where:** Wednesday 19 December 2012, 15:00 to 03:00. The operation's outer perimeter.
- **POV and cast:** Yuusei. Kurata, a young squad (Hino, Baba, Senzaki), Suzuya at a distance.
- **Purpose:** Full-scale horror. The war stops being an idea.
- **Ease In:** None to speak of. She is already in the van.
- **Develop:** Perimeter duty is supposed to be dull. Ghouls break outward through the line. Hino is opened from hip to collar while telling a joke. Yuusei holds Baba's intestines in with her hands and he apologises for the mess. Kurata's quinque, a heavy koukaku hammer called Nagamochi, is terrible to watch. A white-haired investigator goes past laughing, stitched like a rag doll. Yuusei corners a ghoul boy in a culvert, knows he will come to the hall if she lets him live, and lets him.
- **World:** News that the Cochlea prison has been breached the same night.
- **Clues:** Kurata sees her come out of the culvert alone and does not ask. Senzaki, who survives, sees it too.
- **Character:** The first time her two selves collide.
- **Ease Out:** Abrupt. She scrubs her hands in the hall's preparation room beside Yuuri, who hands her the right soap for it.
- **Contribution:** Raises the scale, seeds Kurata's doubt and causes the refugee crisis.

#### 11. The Queue (about 3,800 words, medium)
- **When and where:** Sunday 23 to Tuesday 25 December 2012. Back lane, tunnels, kitchen.
- **POV and cast:** Yuume. Hotaru, Riku, Genda, Kagiya, Yuusha, Yuumi, Yuuka, Yuuko.
- **Purpose:** Demand outruns the dead.
- **Ease In:** Yuume counts the queue twice because the first number is ridiculous.
- **Develop:** Refugees fill the culvert. Portions are halved, then halved again. A baby dies. Kagiya arrives with a smile, warm coats and an argument that is hard to answer: why should ghouls queue for scraps from people who would skin them? Behind him stands a boy her own age with a rabbit mask. Yuusha and Yuumi listen longer than they should. Yuuko shows the arithmetic at dinner: someone starves by February. Yuuka says, "I'll manage it."
- **Clues:** Yuuka's sentence. The sisters are too relieved to ask how.
- **Character:** Yuume hates that Kagiya makes sense.
- **Ease Out:** Christmas night. Riku gives her a discount coupon as a present. It has expired. She keeps it.
- **Contribution:** The reader is made to want Yuuka to manage it.

#### 12. Winter Roses (about 3,600 words, medium)
- **When and where:** Monday 31 December 2012, 21:00 to midnight. The greenhouse.
- **POV and cast:** Yuuri. Yuunagi, two of Kagiya's men, Yuuna.
- **Purpose:** The first house rule is broken by the gentlest sister.
- **Ease In:** Yuuri and Yuunagi repot winter roses and listen to the temple bells warming up.
- **Develop:** Two men come over the roof to take the cold-room keys. One puts his hand round Yuuri's throat. Yuunagi asks him twice, politely, to let go. Her rinkaku comes up through the flower beds. It takes a long time and she never raises her voice. The second man begs, and Yuunagi stops to consider it, and then does not stop.
- **Aftermath:** Yuuna burns them. Nobody eats them. Yuuri finds she is steady the moment they are dead, and that frightens her more than the hand did.
- **Clues:** Yuuna, at the retort, says the last few ghoul bodies have been "light at the back".
- **Character:** Peace turns out to be something Yuunagi does by force.
- **Ease Out:** One hundred and eight bells. Yuunagi asks Yuuri whether she still wants the roses.
- **Contribution:** The rule is now a preference. Everyone upstairs will learn this.

#### 13. First Visit of the Year (about 3,000 words, compact)
- **When and where:** Tuesday 1 January 2013. A neighbourhood shrine, the kitchen.
- **POV and cast:** Yuuko. All thirteen and Seijirou, coming and going.
- **Purpose:** Breathing room. The best morning they will ever have.
- **Ease In:** Thirteen people attempting to leave one house.
- **Develop:** Fortunes are drawn and traded. Langley's is terrible and she frames it. Yuusha carries Seijirou on her back up the shrine steps. Yuuna and Yuunagi are oddly careful with each other. Yuuko watches her family and decides to stop looking into the ledger.
- **Clues:** At Toki's memorial, Seijirou says, "She wouldn't eat. I made it nice and she wouldn't eat." Yuuka changes the subject. Yuurei writes something down.
- **Character:** Yuuko's decision lasts nine hours.
- **Ease Out:** That night she opens the ledger at February 2010.
- **Contribution:** Gives the reader something to lose.

#### 14. Empty Stomach (about 3,500 words, medium)
- **When and where:** Thursday 14 February 2013. Yuura's school, a rooftop, home.
- **POV and cast:** Yuume. Yuura, Mizuki, Yuuki, Yuunagi.
- **Purpose:** Hunger from inside a child.
- **Ease In:** Valentine's chocolate, which Yuura has to pretend to eat.
- **Develop:** Rations are thin and Yuura has been giving hers to Riku. Mizuki cuts her hand on a tin. Yuume, called out of class by a text full of typing errors, finds them on the school roof: Yuura with one shoulder glowing and her mouth open, Mizuki trying to comfort her. Yuume puts her own forearm between them. Yuura bites to the bone. Mizuki sees everything and does not scream.
- **Clues:** Yuume's wound heals slowly because she is starving too. Yuuki arrives first, outrunning a ghoul up four flights, and is grey and shaking for an hour afterwards.
- **Character:** Yuume's love is physical and wordless. Mizuki keeps the secret.
- **Ease Out:** Yuura asks what Mizuki would have tasted like, then cries because she knows.
- **Contribution:** The strongest case for what Yuuka is doing.

#### 15. The Sleeper (about 3,200 words, compact)
- **When and where:** Saturday 9 March 2013, Yuuki's eighteenth birthday. A hospital, a riverside bench.
- **POV and cast:** Yuuko. Yuuki, Dr. Onizuka.
- **Purpose:** Reveal Yuuki's condition. Close Part Two on grief instead of threat.
- **Ease In:** Yuuki asks for one birthday present: that Yuuko carry her bag and not talk.
- **Develop:** An Rc scanner at the hospital entrance sounds. Yuuki produces a doctor's letter with practised boredom. Yuuko, who cannot leave numbers alone, reads the chart. Eighteen years old, with the eyes, joints and heart of a woman past forty. Yuuki explains what she is, and that she has perhaps four or five years.
- **Clues:** Onizuka knows the family far too well. Yuuki says their mother "made herself ill to have me, and it went wrong once, and I've never been told how".
- **Character:** For the first time Yuuko has a number she does not want.
- **Ease Out:** Yuuki falls asleep on her shoulder on the bench. Yuuko misses three trains.
- **Contribution:** Earlier jokes about laziness turn over. Links Yuuki to 1994.

### PART THREE. THE SCHEDULE

#### 16. Late Blossom (about 2,800 words, compact)
- **When and where:** Saturday 6 April 2013. Shirasagi-en garden.
- **POV and cast:** Yuuri. Fusa, Nurse Sugaya, Yuuka.
- **Purpose:** Let the reader fall for Fusa completely.
- **Ease In:** The blossom is mostly on the ground. Fusa says that is the best part because no one is pushing.
- **Develop:** Fusa has a clean bill of health and a plan to see the sea in August with her son, if he ever takes a holiday. She guesses what Yuuri does for a living and is delighted. She asks Yuuri to do her face when the time comes, "in about ten years". Sugaya asks how many residents the hall has collected this winter.
- **Clues:** Fusa is healthy. Fusa has told the staff her son rarely visits. Yuuka is seen through a window with a clipboard, looking at the garden.
- **Character:** Yuuri laughs aloud.
- **Ease Out:** They shake hands on ten years.
- **Contribution:** Dread by calendar.

#### 17. Names in the Hem (about 3,400 words, medium)
- **When and where:** Tuesday 21 May 2013, 05:00 to noon. Preparation room.
- **POV and cast:** Yuuri. Yuumi, Yuuna, Yuuka.
- **Purpose:** The heaviest quiet chapter in the book.
- **Ease In:** An ordinary collection sheet. Yuuri reads the name twice.
- **Develop:** Fusa died in the night. Heart, says the certificate. Yuuri keeps her promise about the face. Then there is the portion. Demand is desperate and the card is already written. Yuuri does the cutting, because that is the job, and the narration does not look away. Halfway through she notices the date on the card: Saturday 18 May. Fusa died on Monday 20 May. She knows the handwriting. She turns the card face down and finishes.
- **Clues:** The handwriting is recognised but not named to the reader. The sweet, bitter smell again.
- **Character:** Yuuri's gift for calm finally serves something she cannot forgive.
- **Ease Out:** She sews the name into the hem. The thread runs out one stroke short and she uses her own hair.
- **Contribution:** The moral floor gives way.

#### 18. Chief Mourner (about 4,000 words, long)
- **When and where:** Thursday 23 May 2013, 17:00 to 23:30, with a short coda at the crematorium on Friday 24 May. The hall.
- **POV and cast:** **Kurata.** Yuusei, Yuuri, Yuuka, Seijirou.
- **Purpose:** The investigator discovers the house as a son.
- **Ease In:** He irons the shirt his mother gave him to sell insurance in.
- **Develop:** He walks in and finds his junior partner in the family's black apron, pouring tea. Each sees the other understand. They bow. He asks for time alone with his mother. He takes her hand, straightens her robe, and years of work tell him the cold is in the wrong place. He looks. The narration shows exactly what he sees. He puts everything back as neatly as it was done, because it was done with love, and that is the part he cannot bear.
- **Clues:** He finds the name in the hem and the hair. He notes the culvert draught, the loading door and the number of cups.
- **Character:** He says nothing. He thanks Yuuri for the face.
- **Ease Out:** At the bone-picking next day he passes a bone to Yuusei, chopstick to chopstick, and holds on a second too long.
- **Contribution:** The antagonist's cause becomes the reader's own.

#### 19. The Reserve Ledger (about 3,500 words, medium)
- **When and where:** Sunday 2 June 2013, afternoon to evening. Archive room.
- **POV and cast:** Yuuko. Yuurei, Yuuri, Yuuna, Langley.
- **Purpose:** Break the false suspect. Name the real one.
- **Ease In:** Yuuko picks a lock using a video tutorial, narrating her own technique.
- **Develop:** The locked ledger records payments from Asahina, not deaths. Yuurei finds her with it and for once is not smooth. She did sell something. She did not do *this*. Yuuri comes in, puts Fusa's card on the table and cannot speak. Yuuna reads the handwriting aloud before she realises what she is saying.
- **Clues resolved:** The pre-dated cards, the medicated taste, the 2009 step.
- **Clues planted:** "A box a month" to Asahina. Yuurei touches her own back.
- **Character:** Yuuko gets her true number.
- **Ease Out:** From the stairs, Yuuka asks whether anyone has eaten.
- **Contribution:** The central mystery is answered with a third of the book still to go.

#### 20. Yuuka (about 5,000 words, long)
- **When and where:** Same night, 2 to 3 June 2013, with scenes from 1994, 2009 and 2010.
- **POV and cast:** **Yuuka.** Yuuko, Yuuri, Yuuna, Yuurei. In the past, Toki and Seijirou.
- **Purpose:** The confession. The best defence she will ever have.
- **Ease In:** She makes tea first. She has imagined this for four years and it was always raining.
- **Develop:** 2009: supply fails, Yuura is eleven and gnawing her own fingers. A dying man at the home asks Yuuka to help him go. She does, and it feeds the children for a week. The second one also asked. The third did not. Then Toki tastes what her daughter has done and stops eating. She starves over three months at her own kitchen table, smiling at the girls, and makes Yuuka promise never to tell the others why.
- **Present:** Yuuri asks one question: "Did she wake up?" Yuuka answers truthfully. Yuuna throws a chair through the window. Yuuko asks how many. Yuuka gives every name from memory.
- **Withheld:** She remembers 1994 only as "the night of the two little girls". She stops herself from saying more, and Yuuko notices.
- **Character:** She is not sorry in the way they need. She would do it again, and she chose Fusa because the woman said nobody visited.
- **Ease Out:** She asks them to vote. Nobody can. In the morning there is coffee, and all of them come down.
- **Contribution:** Makes every sister complicit by breakfast.

#### 21. What Burns (about 3,600 words, medium)
- **When and where:** Saturday 15 June 2013, night. Boiler room, back lane.
- **POV and cast:** Yuume. Yuuna, Yuurei, Yuunagi, Yuumi, Genda, Asahina.
- **Purpose:** The second betrayal. The Society learns what the hall did to its own dead.
- **Ease In:** Yuume, told the truth about Yuuka by Yuumi, has been on the roof for two nights and has not eaten.
- **Develop:** Genda's old friend has died. Yuuna opens the shroud before burning him and finds the back already cut and stitched. She drags Yuurei down by the wrist. Yuurei admits it: ghoul kakuhou go to Asahina, and in exchange the CCG office never looks at this address. Every quinque from that box has been pointed at someone like them. Yuunagi asks very quietly how long. Asahina arrives on schedule, hat in hand, and offers condolences.
- **Fight:** Yuunagi goes for him. He does not move. He names each of the girls' schools. She stops.
- **Clues:** Asahina looks at Yuurei's back with ownership. He says a colleague in the 18th "has begun asking about hems".
- **Character:** Yuumi packs a bag. Yuume unpacks it.
- **Ease Out:** Genda takes down the rules board, looks at it, and hangs it back up.
- **Contribution:** Both peoples have now been robbed by the same kind house.

### PART FOUR. SEND-OFF

#### 22. The Little One from Adachi (about 3,300 words, medium)
- **When and where:** Sunday 7 July 2013, Tanabata. Seijirou's room, the kitchen.
- **POV and cast:** Yuuko. Seijirou, Yuuki, Langley.
- **Purpose:** The deepest secret falls out of a kind man's mouth.
- **Ease In:** Paper wishes on bamboo. Seijirou writes the same wish four times.
- **Develop:** He takes Yuuko for a visiting relative and tells her proudly how the little one from Adachi learned to count on funeral beads. He tells her about the kettle, the blood on Toki's sleeves, the two girls asleep in a coffin lined with quilts because there was no crib. He says he did the parents' faces himself. Yuuko checks each detail against what Yuusei told her of the file. Yuuki, in the doorway, hears why their mother was starving that winter.
- **Clues resolved:** The kettle, the humming, the missing page, "went wrong once".
- **Character:** Yuuko does not say the true number aloud. Yuuki says, "So I cost two."
- **Ease Out:** Yuuko reads the paper wishes. All four say *let them all eat at one table*.
- **Contribution:** Loads the weapon that Chapter 24 fires.

#### 23. Eighteen (about 4,000 words, long)
- **When and where:** Wednesday 17 July 2013, evening to dawn. Kitchen, roof.
- **POV and cast:** Yuume. All thirteen, Seijirou, Riku, Hotaru.
- **Purpose:** The last time everyone is in one room.
- **Ease In:** Yuume has forbidden any fuss and is furious that nobody seems to be making one.
- **Develop:** They are making one. The two tables have been pushed together for the first time. Nobody mentions Fusa, Asahina, Adachi or the packed bags, and the effort shows. Yuusha plays. Yuumi gives her a hand-painted mask lining only Yuume will ever see. Yuusei arrives late with cake she cannot share. Riku proposes marriage. For an hour it is a family.
- **Clues:** Yuuko cannot look at Yuusei. Yuusei mentions Kurata has asked for leave. Yuume tells Langley what to do with the children if the lane is ever blocked, as if it were small talk.
- **Character:** Yuume tells Yuura she is allowed to be hungry and not allowed to be alone.
- **Ease Out:** Coffee at dawn. For the first time Yuume says thank you to all of them, badly, and flees to the roof.
- **Contribution:** The reader's goodbye, before they know it is one.

#### 24. Forty Minutes (about 4,200 words, long)
- **When and where:** Saturday 20 July 2013, 09:00 to 20:20. CCG headquarters, a coffee shop, a laundromat.
- **POV and cast:** Yuusei. Kurata, Yuuko, Arima in passing.
- **Purpose:** One human decision that decides everything.
- **Ease In:** Headquarters is emptying for a large operation in the 20th. A white-haired man passes in the corridor and conversation dies behind him.
- **Develop:** At 15:00 Yuuko tells her who killed their parents, and who raised them afterwards. At 18:30 Kurata lays out his evidence: hems, cups, a culvert, his mother. Asahina's protection is looking elsewhere tonight. He has four people and an unsigned order. At 21:00 he goes in. The human sisters may walk out the front at 20:50. He is giving her the chance to stand on one side. She has the family signal ready: two rings, hang up, ring again. At 19:40 she sits in a laundromat with the phone in her hand, thinks of a kettle, and does not dial.
- **Character:** She is not confused. For forty minutes she wants them to be afraid. At 20:20 she rings.
- **Clues:** The phone log. Kurata's car across the road.
- **Ease Out:** Two rings. Hang up. Ring. Someone picks up at once, and it is Yuume, saying, "You're late."
- **Contribution:** Yuusei's guilt for the rest of the trilogy.

#### 25. The Loading Door (about 6,000 words, the longest chapter)
- **When and where:** Same night, 20:20 to 23:10. The hall, every level.
- **POV and cast:** Yuume, then Yuusei for the final section. All sisters, Seijirou, Kurata, Senzaki, two investigators, Kagiya's crew at the edge, the Society's families.
- **Purpose:** The climax.
- **Geography:** State it early and keep it fixed. Front: Kurata. Back lane: Senzaki. Basement culvert: the only way out, narrow, one adult or two children at a time. The passage to it runs through the loading door.
- **Ease In:** Forty people in the basement, half of them children, and a tunnel that needs eighty minutes to clear. They have forty. A call at 19:40 would have emptied the building. The arithmetic is obvious to everyone, including Yuume.
- **Develop:**
  - Yuuka walks out of the front door in her black kimono to buy time by confessing. Kurata listens to the whole list of names. Then he asks for the last one.
  - Senzaki's team breaches the lane early. Hotaru dies in the first minute, over Riku. Genda goes down with a sharpening steel in his hand.
  - Yuunagi and Yuusha hold the stair. The koukaku shield cracks and does not break.
  - A quinque blade takes Yuuna's left arm below the elbow as she throws Yuura through the hatch. She closes the hatch with the other hand.
  - Langley has the hearse running at the culvert's far end. She makes two trips.
  - Yuurei telephones Asahina. He does not answer. She understands what the protection was worth. When the front hall comes down between Kurata and Yuuka, Yuurei pulls Yuuka out through the smoke by the sleeve. Neither of them wanted to be saved.
  - Seijirou, suddenly clear, goes down to the retort, lights it and begins the farewell for everyone in the building by name. The fire takes the wooden core. He does not come out.
  - Yuume holds the passage against Kurata. She is starving, fast and very good. She takes his left eye. Nagamochi breaks her hip, then her tail at the root. She keeps standing up.
- **Turn:** Yuusei comes down the lane stairs. Yuume, on the floor, pulls off her mask so that her sister will see it is her. Kurata reaches for his knife, because a kakuhou is best taken warm. Yuume says, "Don't let him do it in pieces."
- **POV shift:** Yuusei. She lifts her pistol. Yuume calls her an idiot, very kindly. One shot.
- **Witness:** Yuumi, at the end of the passage, sees only the shot. Yuusha drags her into the tunnel.
- **Ease Out:** Abrupt. The kettle upstairs, left on the heat, begins to scream through the fire.
- **Contribution:** Pays off the loading door, the mask, the kettle, the rules and the delay.

#### 26. Kotsuage (about 4,000 words, long)
- **When and where:** Tuesday 13 August 2013, the first night of Obon, then Friday 6 September 2013. The ruins, CCG headquarters.
- **POV and cast:** Yuusei. Yuuki, Yuuna, Kurata. The others are reported or absent.
- **Purpose:** Resolution, and the last cut.
- **Ease In:** A small welcoming fire on a pavement in front of a burned building.
- **Develop:** Yuuki has come, and Yuuna with a pinned sleeve. The three pick Seijirou's bones from the ash, two to a bone, feet first. The urn beside it stays empty, because there was nothing of Yuume to collect. Yuuki says where everyone is, as far as she knows: Yuuri has turned herself in and is writing out every name. Yuuko has applied to the CCG. Yuuka, Yuurei and the Society's money are gone. Yuunagi took the families underground. Yuumi and Yuusha went with Kagiya. Yuura does not speak. Langley is still driving. Yuusei confesses the shot. She does not confess the forty minutes.
- **September:** Kurata, one-eyed, has reported a clean operation, listed no human accomplices and credited his partner with the kill. He has also seen the phone log. He puts a new briefcase on the desk. By custom, the quinque belongs to the investigator who earned it. Bikaku type. The laboratory has asked what she would like to call it.
- **Character:** She understands that it is a gift, a punishment and a leash. She understands what would happen to it if she refused.
- **Ease Out:** That night she puts the kettle on in an empty flat, sits down across from the case, and for the first time in her life lets it whistle. When it stops, she says the name first.
- **Contribution:** Every question of Book One is answered. The family is not.

---

## 8. Chapter-Specific Production Notes

Word targets show **blueprint → recommended**. Reading time uses 200 to 250 words per minute on the recommended figure. `F-` numbers refer to §10.

### 8.1 Scene breakdowns

#### Part One. Two Tables

**Ch. 1. The Weight of a Man.** 3,800 → 3,800 (15 to 19 min). POV Yuuri.
1. *04:30, preparation room (900).* Washing. Her steadiness, his history. Place the scale in view as ordinary equipment.
2. *Mid-morning (900).* Yuumi and the photograph. The widow. The hem.
3. *The half hour (300).* Narrated by its edges: door locked, white cloth, Yuuna with dry ice. Yuuri's attention slides away, visibly.
4. *Evening, kitchen (1,200).* Two tables. All six ghoul sisters are needed here, so Yuurei, Yuunagi and Yuusha join the supplied cast without introductions. The word "ghoul" arrives here.
5. *Coffee (500).* Yuusei's empty chair, Yuuki asleep over rice, the scale that will not read zero.
- *Watch:* do not name every sister at once. Five names by the end of scene 2, the rest by gesture.

**Ch. 2. Night Watch.** 3,500 → 3,500 (14 to 18 min). POV Yuume.
1. *22:00, roof (700).* Flyer, stopwatch, sightlines of lane and door.
2. *Midnight, lane (1,000).* Parcels, Riku, Genda's recital of the rules for a new member.
3. *02:30 (1,000).* The stranger. Teach loading door, lane stairs, passage and culvert mouth through movement, because Ch. 25 uses the same ground.
4. *Dawn (800).* The lie about having eaten. Coffee from Yuunagi.
- *Clues:* 1. *Canon texture:* Genda mentions the Blades (F-11).

**Ch. 3. Briefcase.** 3,800 → 3,800 (15 to 19 min). POV Yuusei.
1. *Office (900).* Visitor's badge. Kurata. The clean background check. Her family trade is mentioned and joked about (F-01).
2. *The street (700).* How to look.
3. *The nest (1,100).* Geography, then the grocery bag. Her own quinque stays shut (F-13).
4. *Tea (400).* His mother, the insurance story.
5. *Hall, night (700).* Report to Yuuka. The kettle.

**Ch. 4. Standard Deviation.** 3,000 → 3,000 (12 to 15 min). POV Yuuko.
1. *The florist (600).* Comic. Seijirou's slips are gentle.
2. *The books (900).* Yuuka hands them over. Second ledger seen. "The little one from Adachi."
3. *Library (800).* The model, using §6.2. The 2009 step.
4. *Kitchen (700).* Yuusha. The margin note.
- *Watch:* Yuuka gives Yuuko the books herself. She must have a reason: Seijirou can no longer do them and Yuuka cannot refuse without explaining why (F-15).

**Ch. 5. Good China.** 4,000 → 4,000 (16 to 20 min). POV Yuume.
1. *The tail (600).* Train fare. A ward away from the 7th.
2. *The room (1,000).* Beauty first, honestly.
3. *Conversation (700).* Tsukiyama, once. "Medicated."
4. *The entertainment (1,000).* Both sisters' faces across the room. Do not restage the canon show's format.
5. *Last train (700).* Trains stop shortly after midnight, so this scene begins no later than about 00:20.

**Ch. 6. What Father Said.** 3,200 → 3,200 (13 to 16 min). POV Yuuri.
1. *Arrival (500).* The suit. 2. *Cards with Fusa (1,300).* 3. *Corridor (600).* Yuuka adored. The nurse stops herself. 4. *Seijirou's remark (400).* 5. *The promise (400).*
- *Watch:* the home must smell of food and floor polish, not menace. Fusa's son is described only through details already given to Kurata.

**Ch. 7. A Face for Yuura.** 3,300 → 3,300 (13 to 17 min). POV Yuume.
1. *Studio, 4th Ward (1,100).* 2. *Café, 20th Ward (1,300).* Yoshimura's question. The broken cup. 3. *Roof, dusk (900).* The freight train. Yuume's own mask described closely.

**Ch. 8. Order of Entries.** 3,000 → 3,000 (12 to 15 min). POV Yuuko.
1. *Soup (600).* 2. *Matching (900).* Show the two records side by side with a `fablefold-document` card. 3. *Yuurei (700).* Everything she says is true. She omits. 4. *Yuuki (200).* 5. *Cold room (600).*
- *Open thread:* Langley's crossed-out line is never explained in the blueprint (O-01).

#### Part Two. Winter Appetite

**Ch. 9. White Flowers for a Dove.** 3,200 → 3,200 (13 to 16 min). POV Yuusei.
1. *Cemetery (1,000).* 2. *Archive (1,400).* The file as a document card. Kettle detail corrected (F-08). 3. *Stairs at home (800).* Humming.

**Ch. 10. The Eleventh Ward.** 4,300 → **4,700** (19 to 24 min). POV Yuusei.
1. *In the van, 15:00 (400).* 2. *The line, dusk to 20:00 (900).* The squad must be liked before it breaks. 3. *The break (1,300).* Hino, Baba, Nagamochi. 4. *The culvert (800).* The boy. Senzaki's angle of sight fixed here. 5. *Cochlea news and the drive (500).* 6. *Preparation room, 03:00 (800).*
- *Canon clock:* assault 20:00. Suzuya's pass goes just before 20:00 or after 23:05.
- *Extra room:* aftermath only, not more combat. This is also where her issued quinque is broken (F-13).

**Ch. 11. The Queue.** 3,800 → **4,500** (18 to 23 min). POV Yuume.
1. *Sunday, counting (700).* 2. *Monday, tunnels (1,000).* The baby. Alone, without music. 3. *Kagiya (1,100).* His argument must be good. 4. *Dinner arithmetic (900).* "I'll manage it." 5. *Christmas night (800).* The coupon.
- *Overload:* five major beats over three days. The baby's death cannot share a page with the recruiter's charm.
- *Canon fix:* no rabbit mask, no Ayato (F-05).

**Ch. 12. Winter Roses.** 3,600 → 3,600 (14 to 18 min). POV Yuuri.
1. *Repotting (700).* 2. *Two men (600).* Exits, hands, keys. 3. *Yuunagi (1,100).* 4. *Retort (700).* "Light at the back." 5. *Bells (500).*

**Ch. 13. First Visit of the Year.** 3,000 → 3,000 (12 to 15 min). POV Yuuko.
1. *Leaving the house (700).* 2. *Shrine (1,000).* 3. *Toki's memorial (600).* 4. *Night, February 2010 (700).*
- *Fix:* the family is fourteen with Seijirou (F-18). Do not print a count.

**Ch. 14. Empty Stomach.** 3,500 → 3,500 (14 to 18 min). POV Yuume.
1. *Chocolate, the text message (600).* 2. *The run (500).* 3. *The roof (1,200).* Yuume is weak and slow to heal, which canon supports. 4. *After (700).* Mizuki. Yuuki grey and shaking. 5. *Home (500).*
- *Limit:* two fourteen-year-olds. The horror is appetite and friendship, nothing else.

**Ch. 15. The Sleeper.** 3,200 → 3,200 (13 to 16 min). POV Yuuko.
1. *The bag (500).* 2. *The gate (700).* 3. *The chart (900).* 4. *What she is (700).* She has no word for it, since none exists outside the Sunlit Garden. 5. *Bench (400).*

#### Part Three. The Schedule

**Ch. 16. Late Blossom.** 2,800 → 2,800 (11 to 14 min). POV Yuuri.
1. *Blossom on the ground (700).* 2. *She guesses (900).* 3. *The nurse's question (500).* 4. *Ten years (700).* Window and clipboard placed mid-scene, not at the end.
- *Compact on purpose.* Do not pad. Its lightness is the dread.

**Ch. 17. Names in the Hem.** 3,400 → 3,400 (14 to 17 min). POV Yuuri.
1. *Collection sheet (400).* 2. *The face (900).* 3. *The portion (1,100).* One continuous scene, no cut. 4. *The card (400).* Handwriting recognised, not named. 5. *The hem (600).*

**Ch. 18. Chief Mourner.** 4,000 → 4,000 (16 to 20 min). POV Kurata.
1. *Ironing (400).* 2. *The black apron (900).* 3. *Alone with her (1,400).* 4. *Thanking Yuuri, counting cups (600).* 5. *Crematorium, Friday (700).*
- *Needs F-01 settled first.* This chapter does not work as written without it.

**Ch. 19. The Reserve Ledger.** 3,500 → **3,800** (15 to 19 min). POV Yuuko.
1. *Lock-picking (600).* 2. *Payments (900).* 3. *Yuurei unsmooth (900).* She admits knowing. Denying it here would be a lie the reader could later hold against us. 4. *The card, the handwriting (900).* 5. *The stairs (500).*

**Ch. 20. (title under review, F-19b).** 5,000 → **5,900** (24 to 30 min). POV Yuuka.
1. *Tea (600).* 2. *2009, the first man, then the second (1,100).* 3. *The third (600).* 4. *Winter 2009 to 2010, Toki's table (1,300).* 5. *The question and the names (1,200).* 6. *The night of the two little girls (300).* 7. *Morning (800).*
- *Overload:* three pasts and the central confession. The Toki sequence is the emotional floor of the trilogy and must not be summary.
- *Names:* a few people remembered exactly, then rhythm. Never the full list.

**Ch. 21. What Burns.** 3,600 → **4,800** (19 to 24 min). POV Yuusei (scene 1, proposed), then Yuume.
1. *Fri 14 June, Kurata's car (1,000).* **Proposed**, F-04. 2. *Roof (500).* 3. *Shroud and retort (900).* 4. *Yuurei's answer (800).* 5. *Asahina (900).* 6. *Bag and board (700).*

#### Part Four. Send-Off

**Ch. 22. The Little One from Adachi.** 3,300 → 3,300 (13 to 17 min). POV Yuuko.
1. *Paper wishes (600).* 2. *Seijirou tells it (1,400).* Proud, unhurried. 3. *Checking (500).* 4. *Yuuki in the doorway (400).* 5. *Four wishes (400).*
- *Pay off clue 10 here as well,* with one line about Yuuri crying.

**Ch. 23. Eighteen.** 4,000 → 4,000 (16 to 20 min). POV Yuume.
1. *No fuss (600).* 2. *One table (1,300).* 3. *Small gifts, in pairs (1,000).* 4. *Langley and the plan (300).* 5. *Yuura on the roof (400).* 6. *Dawn (400).*

**Ch. 24. Forty Minutes.** 4,200 → **4,600** (18 to 23 min). POV Yuusei.
1. *09:00, HQ (700).* 2. *15:00, Yuuko (1,200).* 3. *18:30, Kurata's evidence (1,200).* 4. *19:40, laundromat (1,200).* 5. *20:20, two rings (300).*
- *Fix the clock:* she is in Kurata's company from 18:30 until about 19:35. 19:40 is the **first moment she is alone**, which is why the delay counts from there.
- *Last line:* unlabelled speech, then the identification.

**Ch. 25. The Loading Door.** 6,000 → **8,500** (34 to 43 min). POV Yuume, then Yuusei. See §8.3 and §8.4.

**Ch. 26. Kotsuage.** 4,000 → **4,500** (18 to 23 min). POV Yuusei.
1. *The fire on the pavement (600).* 2. *Bones (1,200).* 3. *Where everyone is (700).* Through Yuuki, partial and honest about it. 4. *What she confesses, what she does not (500).* 5. *6 September, the desk (900).* 6. *The flat (600).* The 49th day, stated once, plainly.

### 8.2 Viewpoint balance

| Viewpoint | Chapters | Blueprint words | Longest gap |
|---|---|---:|---|
| Yuume | 2, 5, 7, 11, 14, 21, 23, 25 | about 30,200 | 14 → 21 |
| Yuusei | 3, 9, 10, 24, 25 (end), 26 | about 21,000 | **10 → 24 (13 chapters)** |
| Yuuko | 4, 8, 13, 15, 19, 22 | about 19,000 | 8 → 13 |
| Yuuri | 1, 6, 12, 16, 17 | about 16,800 | silent after 17 |
| Yuuka / Kurata | 20 / 18 | 5,000 / 4,000 | single use |

Yuume carrying nearly a third is right for the ending. Yuusei's gap is the main structural weakness (F-04).

### 8.3 Ch. 25 minute plan (`DEFAULT`)

**Throughput test.** Forty people, half children, one adult or two children at a time = 30 passages. Eighty minutes gives one passage every 2 min 40 s. The blueprint's figures are consistent: a 19:40 call clears the building at 21:00, a 20:20 call leaves half of them inside.

**Order matters.** If children simply went first, all twenty would be through by 20:47, before the breach, and there would be nobody to hold the door for. So families refuse to be separated and go through as units. About twenty people, ten of them children, are still inside at 20:52.

| Time | Event |
|---|---|
| 20:20 | The call. Yuume answers |
| 20:24 | First family enters the culvert. Yuuko counts and orders them |
| 20:35 | Langley leaves with the first load from the far end |
| 20:50 | Yuuka walks out of the front door. Kurata listens |
| 20:52 | Senzaki breaches the lane early. Hotaru dies over Riku. Genda dies |
| 20:55 to 21:15 | Yuunagi and Yuusha hold the ground-to-basement stair. The culvert stops moving for about 15 minutes |
| about 21:05 | Coal hatch: Yuuna throws Yuura through, loses the forearm, shuts it |
| about 21:15 | Kurata asks for the last name. Yuurei's call goes unanswered |
| 21:25 | The front hall comes down. Yuurei takes Yuuka out by the sleeve. Kurata is cut off and goes round to the lane |
| 21:35 | Kurata enters by the loading door. Yuume holds the passage |
| about 21:50 | The last family is through. Seijirou, clear-headed, lights the retort and begins the names |
| about 22:05 | Yuusei comes down the lane stairs. The shot. Yuusha drags Yuumi into the culvert |
| 22:10 to 23:10 | Yuusei's section. The kettle. The core burns |

The fire must start **after** the last family is through, because the retort shares the basement with the only way out. Smoke rises through the old wooden core first, which gives the passage its last minutes of air.

### 8.4 Fixed geography

```
BACK LANE ── loading door ── loading bay (ground level)
                               │            └─ coal hatch ─┐  (small, drops to the passage)
                          lane stairs                      │
                               │                           │
BASEMENT        cold room ── PASSAGE ──────────────────────┴── culvert mouth ── tunnel ── river outfall (Langley)
                               │
                          boiler room / retort
                               │
                       main stair (Yuunagi, Yuusha)
                               │
GROUND FLOOR     ceremony rooms ── reception ── FRONT DOOR (Kurata, Yuuka)
```

**Two hatches, not one.** In the blueprint Yuuna closes "the hatch", yet later people still leave by the tunnel. Defining a separate **coal hatch** solves it: she seals the lane team off from the passage and is left outside, a wounded human, which is also how she survives and is not caught in the basement.

### 8.5 Where each person is on 20 July

| Person | Position (`DEFAULT` where the blueprint is silent) | Leaves by |
|---|---|---|
| Yuuka, Yuurei | Front / office telephone | Smoke, together (BLUEPRINT) |
| Yuuna | Loading bay | Lane, ambulance |
| Yuunagi, Yuusha | Main stair, then passage | Culvert |
| Yuuri | Takes the public dead waiting upstairs out of the front with her notebook, at 20:50, because she will not leave them. `DEFAULT` | Front, as a human |
| Yuusei | With Kurata's team | n/a |
| Yuumi | Passage end, pairing children | Culvert, dragged |
| Yuuko | Culvert mouth, counting | Culvert |
| Langley | River outfall | Hearse, two trips for the wounded and smallest. The rest scatter on foot |
| Yuuki | Inside the tunnel, passing children forward. `DEFAULT` | Culvert |
| Yuume | Passage | Dies there |
| Yuura, Riku | Loading bay, then through the coal hatch | Culvert |
| Seijirou | Kitchen, then retort | Dies there |

"Kurata has four people" = Senzaki, two investigators and Yuusei. This matches the Ch. 25 cast.

### 8.6 Companion and immersive plan

- **Enabled, restrained.** `map.mode: "floorplan"` with levels for ground, basement, upper floors and roof. Tab labels: House, Family, Notes, Days.
- **Directives:** at most one or two `fablefold-scene` changes per chapter. Low effects. Document cards for Langley's log, the portion card, the Kettle file, the call log. One tactical diagram may help in Ch. 25, placed before the violence.
- **Technical leak found in the reader code:** locked rooms and locations still send their raw `id` to the browser (`src/lib/reader/companion.ts`, locked branches of `filterCompanionForChapter`). So IDs must be neutral (`room-b3`, not `room-retort`). Set `hiddenUntilUnlock: true` on the boiler room and culvert.
- **Unlocks:** Fusa Ch. 6 with no family note. Kurata as her son, Ch. 18 update only. Asahina at first appearance, as "from the pension office". Yuuka's entry stays neutral until a Ch. 20 update. Causes of death appear only as updates in the chapter where they happen.
- **No** relationship line, codex category or timeline title may hint at guilt, half-human status, or the trade before its chapter.

---

## 9. Important Clues and Continuity Details

This section is the working draft of the production-only `CLUE_LEDGER.md`.

### 9.1 Clue ledger

`G` genuine, `M` misleading, `I` incomplete. Every entry is `open` until drafted.

| ID | Detail | Category | Planted | What the reader is shown | Who knows more | Truth | Type | Payoff |
|---|---|---|---|---|---|---|---|---|
| CLU-01 | Sweet, bitter taste | evidence | 2, 5, 17 | A complaint, then snobbery, then a smell | Yuunagi has noticed. Yuuka, Yuurei know | Overdose at the home | G | 19, 20 |
| CLU-02 | Shortage that never came | anomaly | 4 | Yuuko's delight in an error | Yuuka, Yuurei | Killings began in 2009 | G | 19, 20 |
| CLU-03 | Cards dated two days early | evidence | 8, 17 | Two records that disagree | Yuuka, Yuurei. Yuuri from 21 May | Yuuka's schedule | G | 19 |
| CLU-04 | Yuurei's locked ledger | object | 4, 8 | Politeness at the wrong moment | Yuuka | Kakuhou payments | M | 19, 21 |
| CLU-05 | Yuuka knows who has no visitors | character | 6, 16 | Kindness | Yuurei | Selection | G | 20 |
| CLU-06 | "I'll manage it" | promise | 11 | Relief | Yuurei | More deaths | G | 20 |
| CLU-07 | Kettle lifted early | character | 3, 9 | A tic | Seijirou, Yuuka, Yuurei | Memory of 1994 | G | 22, 24, 25, 26 |
| CLU-08 | Humming | evidence | 9 | A threat on the stairs | Same three | Toki | I | 22 |
| CLU-09 | "The little one from Adachi" | character | 4 | A slip of memory | Same three | Yuuko's origin | G | 22 |
| CLU-10 | "The other two just held the kettle" | character | 6 | Nonsense | Same three | Yuuri beside the two new girls, 1994 | G | 22 (add one line) |
| CLU-11 | Yuuki's sleep, grey hair, long-arm reading, speed | anomaly | 1, 8, 14 | Laziness, a joke | Yuuka, Onizuka | Rapid ageing | G | 15 |
| CLU-12 | Insurance, menthol, a case | character | 3, 6, 16 | A neglectful son | Kurata, Fusa | He is Kurata | G | 18 |
| CLU-13 | Bodies "light at the back" | evidence | 12 | Thieves | Yuurei, Yuuka | Kakuhou removed | G | 21 |
| CLU-14 | Yuurei's collar and guarded back | character | 8, 19, 21 | Vanity | Asahina | Her own kakuhou | G | **Book Two** |
| CLU-15 | Background check too clean | anomaly | 3 | Luck | Yuurei | Asahina | G | 21, 24 |
| CLU-16 | Toki "wouldn't eat" | character | 13 | Illness | Yuuka, Yuurei | Refusal | G | 20 |
| CLU-17 | Yuume's instructions to Langley | promise | 23 | Small talk | Langley half-guesses | Her plan | G | 25 |
| CLU-18 | Senzaki saw the boy spared | evidence | 10 | A glance | Kurata suspects | Why he breaches early | G | 25 |
| CLU-19 | The call log | evidence | 24 | Procedure | Kurata | His hold on her | G | 26, Book Two |
| CLU-20 | Loading door, lane stairs, passage | location | 2, 11, 21 | Yuume's rounds | n/a | Battlefield | G | 25 |
| CLU-21 | Yuume gives her food away | character | 2, 11, 14 | Bad lies | Yuunagi | She fights starving | G | 25 |
| CLU-23 | Direct cremations from one address, treated differently | evidence | 1, 4 | Unease, then a second column of figures | All who work downstairs know of the practice. Only Yuuka and Yuurei know why it grew | Selection and yield | G | 17, 19, 20 |
| CLU-22 | Yuume's mask | object | 7, 23 | Craft, a private lining | Yuumi | Comes off for her sister | G | 25 |

CLU-14 is deliberately left for Book Two. That does not cheat Book One, because its central question does not depend on it.

### 9.2 Threads the blueprint opens and does not close

| ID | Thread | `DEFAULT` handling |
|---|---|---|
| O-01 | Langley's crossed-out log line (8) | She logged Yuuka returning from Shirasagi-en at an hour with no collection, then struck it out of loyalty. Paid off in one line in Ch. 19, where she is present |
| O-02 | The nurse who has begun counting (6, 16) | She is how Kurata links the home to the hall in June. Named in his Ch. 24 evidence |
| O-03 | The expired coupon (11) | Yuume has it on her in Ch. 25. Yuusei does not learn what it means |
| O-04 | Yuuki's "Don't add those up" (8) | Suspicion only. She has seen Yuuka and Onizuka go silent when she enters. She does not know |
| O-05 | Yuurei writing after Seijirou's remark (13) | She records that he is becoming a risk to the secret. Visible in the ledger in Ch. 19 |
| O-06 | Kagiya's two missing men (12) | See F-21 |
| O-07 | Dr. Onizuka's fate | Unstated. Ch. 26: he has retired and does not answer letters. Kept for Book Two |
| O-08 | Senzaki's fate | Lives. He is the only witness besides Kurata who distrusts Yuusei. Useful in Book Two |

### 9.3 Knowledge matrix

✔ knows. `?` suspects. `–` does not know. Number = chapter in which it is learned.

| Person | Portions | Yuuka's killings | Toki killed the Tatenos | Kakuhou trade | Yuurei's mutilation | Yuuki's condition | Why Toki died | Fusa is Kurata's mother | The forty minutes |
|---|---|---|---|---|---|---|---|---|---|
| Yuuka | ✔ | ✔ | ✔ | ✔ | – | ✔ | ✔ | 24 May | – |
| Yuurei | ✔ | ✔ | ✔ | ✔ | ✔ | ? | ✔ | 24 May | – |
| Yuuri | ✔ | ? 17, ✔ 19 | – | 21 | – | – | 20 | 20 | – |
| Yuuko | ✔ | ? 8, ✔ 19 | 22 | ? 19, ✔ 21 | – | 15 | 20 | 20 | ? (she alone could work it out) |
| Yuuna | ✔ | 19 | – | ? 12, ✔ 21 | – | – | 20 | 20 | – |
| Yuunagi | ✔ | ? 7, ✔ by 21 | – | 21 | – | – | by 21 | by 21 | – |
| Yuumi | ✔ | by 13 June | – | 21 | – | – | by 21 | by 21 | – (sees only the shot) |
| Yuume | ✔ | 13 June | – | 21 | – | – | by 21 | by 21 | – ("You're late" is not an accusation) |
| Yuusha | ✔ | by 21 | – | 21 | – | – | by 23 | by 21 | – |
| Langley | ✔ | 19 | – | ? 19, ✔ 21 | – | – | by 21 | 20 | – |
| Yuuki | ✔ | by 21 | 22 | 21 | – | ✔ | by 21 | by 21 | – |
| Yuura | ✔ | – (told gently, incompletely) | – | – | – | – | – | – | – |
| Yuusei | ✔ | by 14 June (F-04) | 24 | by 24 | – | – | – | 18 | ✔ |
| Seijirou | ✔ | – | ✔ (fragments) | – | – | ✔ (fragments) | "she wouldn't eat" | – | – |
| Kurata | 18 | by 24 | – | by 24 (partly) | – | – | – | ✔ | 26 |
| Genda, Society | ✔ | Genda 21 | – | 21 | – | – | – | – | – |
| Asahina | ✔ | ? | – | ✔ | ✔ | – | – | – | – |
| Dr. Onizuka | ? | ✔ | – | – | – | ✔ | – | ✔ | – |

**Rule for the breakfast in Ch. 20.** Yuuka, Yuuko, Yuuri, Yuuna, Yuurei and Langley know. The others come down, sense it, and nobody says it. The complicity is the silence. The truth then leaks over ten days, which is how Yuume hears it on 13 June. This reconciles Ch. 20 with Ch. 21 (F-12).

### 9.4 Injury and state ledger

| Person | Injury or state | From | Carried through |
|---|---|---|---|
| Yuume | Underfed, giving rations away | 2 | 25 |
| Yuume | Left forearm bitten to the bone, slow healing, scar | 14 | 25. She guards that side |
| Yuuri | Throat bruising | 12 | about two weeks, scarf in 13 |
| Yuusei | Hands raw from scrubbing. Issued quinque broken | 10 | 11, 24 |
| Yuunagi | None visible. Stops touching the roses | 12 | 21 |
| Yuuki | Slower after each exertion | 14 | 26 |
| Yuurei | Back always covered, avoids people behind her | always | Book Two |
| Seijirou | Declining, with clear spells | 4, 6, 13, 22 | 25 |
| Yuuna | Left forearm lost | 25 | permanent |
| Kurata | Left eye lost | 25 | permanent |
| Yuusha | Koukaku cracked | 25 | Book Two |
| Yuura | Does not speak | 25 | Book Two |

### 9.5 Deaths in Book One

Fusa (night of 20 May), Hotaru, Genda, Yuume, Seijirou (all 20 July). Also Hino and Baba (19 December), the refugee baby (24 December), Kagiya's two men (31 December). All permanent.

---

## 10. Narrative, Scope and Technical Risks

### 10.1 Seven decisions for the Creative Director

Each has a recommendation. "Approve all defaults" adopts every one of them.

**F-01. Kurata should already know whose hall it is. (Ch. 18, 3)** `DECISION`
All sisters share one legal surname and Kurata has read Yuusei's file. He would connect "Hafuri" with a hall named Hafuri long before the wake. As chief mourner his own name would also be on the paperwork and the entrance board from Tuesday, so Yuurei would recognise it. The Ch. 18 shock fails twice.
*Recommendation:*
- In Ch. 3 Yuusei jokes that her family "does funerals" and Kurata lets it go.
- To protect his insurance story, Kurata is registered at Shirasagi-en under his mother's surname, as Minegishi Gen. The hall's papers carry that name.
- The home sends the body through its standing contract. He is on duty and only learns which hall when he reads the sign on Thursday.
- The mutual recognition survives and gets sharper. She learns whose mother it was. He learns whose table she eats at.

**F-02. Did Yuuka know Fusa was Yuuri's friend? (Ch. 16, 20)** `DECISION`
Yuuka defends the choice by saying nobody visited. But Yuuri visited for six months and Yuuka watched the two of them in the garden. As written, she is either lying or careless, and she is neither.
*Recommendation:* she knew, and says so. She had counted Yuuri as family and therefore not as a visitor. It is the one flaw in her method, it is entirely in character, and it makes her answer to Yuuri unbearable without making her a monster.
*Alternative:* she did not recognise Yuuri from the window. Weaker, because everyone at the home talks to Yuuka.

**F-03. The killings do not feed enough people. (Ch. 4, 11, 19, 20)** `DECISION`
An under-the-robe portion from one body feeds about two adults for a month. Yuuka cannot close a gap of 140 mouths that way, and Yuuko would notice in seconds.
*Recommendation:* residents without family receive direct cremation, with no wake, no viewing and nobody to pick the bones. Nothing needs to be left. One such death yields four or five times a normal portion. This explains **why** she chooses people without visitors: concealment *and* yield. It also makes Fusa's case the exception that destroys them, because a son appeared and there had to be a wake.
*Number:* the blueprint has Yuuko ask how many but gives no figure. Proposed: **53** between September 2009 and May 2013. About one a month until December 2012, then about three a month. The number carries no symbolism.

**F-04. Yuusei disappears for thirteen chapters, and the silence creates a plot hole. (Ch. 11 to 23)** `DECISION`
She has no viewpoint scene between Ch. 10 and Ch. 24, yet the book ends on her choice. Worse, after Ch. 18 she knows Kurata was alone with his mother's body. She is the family's ear. If she says nothing for two months, the forty minutes stop being her one failure. If she reports it, the family should have run.
*Recommendation:* add one Yuusei scene of about 1,000 words at the start of Ch. 21, on Friday 14 June, in Kurata's car. It does three jobs: he asks one mild question about sewing, she has already told Yuurei who the mourner was, and she now knows about Yuuka. Yuurei took the warning to Asahina, who promised it was handled. The family stays because it believes it has paid for safety. This also strengthens the unanswered telephone call in Ch. 25.

**F-05. Ayato cannot be in the queue at Christmas. (Ch. 11)** `DECISION`
In canon he is severely injured on the night of 19 to 20 December and does not yet use the rabbit mask.
*Recommendation:* drop him from Ch. 11. The figure behind Kagiya is an original Aogiri boy, in the plain mask of the low ranks. If the crossing matters, Kagiya can mention "a kid younger than you who holds a building by himself". One less canon cameo costs the book nothing.

**F-06. The climax is under-allocated. (Ch. 25)** `DECISION`
About a dozen separate actions, four deaths, two maimings, a viewpoint change and three floors do not fit in 6,000 words without becoming a list.
*Recommendation:* one chapter of about 8,500 words with clock headings, using the minute plan in §8.3. Splitting it would create a 27th chapter and break the momentum. Not advised.

**F-07. After the raid, the CCG has obvious questions. (Ch. 26)** `DECISION`
A human family was feeding two hundred ghouls. Its surname is on an investigator's badge. Another sister applies to the CCG three weeks later. Yuuna is in hospital with a quinque wound. Yuuri has confessed. And Kurata's report lists no human accomplices.
*Recommendation:* his report, filed on 21 July, calls Yuusei his **inside source**. That one sentence saves every human sister, explains Yuuko's acceptance, and makes the leash absolute, because he can withdraw it. Yuuri walks in during early August, after the report is closed. The CCG seals her statement rather than tell grieving families what was done, and keeps her under guard. This leads straight into her position in Book Two.

### 10.2 Smaller findings with defaults already chosen

| ID | Ch. | Problem | `DEFAULT` |
|---|---|---|---|
| F-08 | 9, 22 | A kettle cannot scream until dawn. It boils dry within the hour. | The neighbour heard it scream, then stop. The file notes that **no kettle was found**, which is how the case got its nickname. Seijirou explains in Ch. 22 that one child would not let go of it. This also makes clue 10 literal |
| F-09 | 15 | Rc gates exist only in CCG and government buildings | Use a **metropolitan public hospital** fitted with a trial gate after the Cochlea breakout. The doctor's letter names ROS, a real canon illness |
| F-10 | 6, 16, all | "Tamaki" duplicates a canon surname | Rename the nurse **Sugaya Sanae**. Done throughout, outline included |
| F-11 | 2, 11 | Canon gives the 18th Ward's ghoul underground to the Blades | Genda mentions that the Blades hold the deep tunnels and leave the hall alone because it feeds the weak. Kagiya operates with their tolerance. **Miza never appears** and gains no invented history |
| F-12 | 20, 21 | "All of them come down" suggests all know, but Yuume learns on 13 June | See the rule in §9.3 |
| F-13 | 3, 10, 24, 25 | A Rank 2 ghoul investigator has a quinque. Yuusei uses only a pistol, and Ch. 26 calls the briefcase "new" | She is issued a low-grade loan piece, dislikes it, and it is broken on 19 December. The replacement is delayed. She carries Q-bullets. The briefcase in Ch. 26 is her first of her own |
| F-14 | 20 | A starving ghoul loses control within weeks. Toki lasted three months among human children | She had practice at starving from 1994. She drank coffee, slept in the locked cold room at the end, and Seijirou sat outside the door. This is why it was slow and why he remembers it |
| F-15 | 4, 20 | No reason is given for the 2009 shortage | Membership grew to about 60 while Seijirou's early illness lost two temple contracts. Yuuka hid his mistakes first, then the shortage |
| F-16 | 26 | Old Tokyo districts often keep Obon in July, and custom delays a first Obon until after the 49th day | One line: they missed the neighbourhood's own in July, so they use everyone else's. Yuuki knows it is too early and lights it anyway |
| F-17 | 26 | Bones would not lie in the ruin for 24 days | The CCG sealed the site, took ghoul remains only, and logged Seijirou as missing. The seal comes off on 12 August. The sisters know to look by the retort |
| F-18 | 13 | "Thirteen people attempting to leave one house" omits Seijirou | Never state a number. This also respects the repo rule on 12 and 13 |
| F-19 | 14 | Yuume and Yuuki reach Yuura's roof very fast | The middle and high schools share a site. Third-years are free in February, so Yuuki is asleep in the library |
| F-19b | 20, 22 | **Chapter titles are visible in the app's chapter list before reading.** "Yuuka" as the title of the chapter after the reveal, and "The Little One from Adachi", both give things away | Public titles: Ch. 20 **"Tea First"**, Ch. 22 **"Paper Wishes"**. "Forty Minutes", "The Loading Door" and "Empty Stomach" are safe |
| F-20 | 4, 22 | Yuuko knows she was adopted. "Adachi" could give her the answer at once | She knows her birth surname and that her parents died, not where. Yuusei mentions Adachi after Ch. 9. Yuuko recalls Ch. 4 and assumes Father simply knew her birthplace |
| F-21 | 12, 14, 25 | Kagiya never asks about two missing men | One line in Ch. 14 or 21: he knows, and calls it a fair price. It chills Yuumi and does not stop her later |
| F-22 | 20 to 25 | It is never said whether Yuuka stops | She stops on 3 June. Rations fall again. That is why forty people are in the basement on a Saturday distribution, and why Yuume is starving at the end. The family's one moral act costs her life |
| F-23 | 4, 8, 25 | Langley turned 18 two weeks before the story and drives a hearse at night | Licence obtained in mid-October. Correspondence high school. The compulsory new-driver mark on a hearse is a good joke |
| F-24 | 8, 17 | Why would a careful woman write a date before the death? | The card's date is the day a portion is **promised** to a member. She will not promise food she does not have. Her honesty in small things exposes her |
| F-25 | 26 | Yuuko cannot be a working investigator by November 2013 | Ch. 26 says only that she has applied. Book Two decides when she qualifies |
| F-26 | 1, 12 | Lighter bodies would burn faster at an outside crematorium | Dry-ice handling and age explain small differences. One crematorium worker is a member. Mention once |
| F-27 | 21 | How do two hundred members react to being robbed? | Genda speaks for them. Most stay because there is nowhere else to eat. Some leave with Kagiya |
| F-28 | 20 | Toki's body and kakuhou are never accounted for | Burned whole by Yuuna in the private retort, untouched. Asahina asked. Yuurei paid with her own instead. **Reserve this for Book Two** |
| F-29 | 18, 24 | Kurata, a detective, lets the key evidence be cremated | Deliberate. A post-mortem would have opened her again. By July he has only his own eyes, the nurse's count, cups and a draught, which is why the order is unsigned |
| F-30 | 25 | A kettle left on since 20:20 would be dry before the end | It is filled and set on the ring by Seijirou on his way down, about 21:45 |

### 10.3 Craft risks

| Risk | Chapters | Control |
|---|---|---|
| Thirteen sisters, all with similar names | 1, 2, 13, 23, 25 | Introduce by task. Two Yuu- names beside each other need a physical anchor. Labels help. Yuuka / Yuuko / Yuuki and Yuumi / Yuume / Yuuna are the worst pairs |
| Reader solves it early | 6, 11, 16 | Acceptable. Dread replaces surprise. Yuurei must be a fair suspect with a true crime |
| Yuuka reads as a villain | 20 | Her logic must be hard to answer. No smile, no speech |
| Horror goes numb | 10, 12, 17, 18, 25 | Each has a different kind: chaos, courtesy, duty, love, loss |
| Middle sag | 11 to 16 | Ch. 13 and 16 are light on purpose. No filler elsewhere |
| Canon cameo overload | 5, 7, 9, 10 | One short pass each. Itori is cut unless Yuusha needs one line |
| Ending has no air | 25, 26 | The extra words in 26 are for silence and bones, not explanation |
| Kurata softened too far | 24, 26 | He is right about the crime and wrong in what he does with Yuusei |

### 10.4 Technical risks

- Locked map entries leak raw IDs (§8.6). Chapter titles are public (F-19b).
- Speaker labels: no periods. "Dr. Onizuka" must be `**Onizuka:**`.
- Ch. 25 at 8,500 words is within limits. No reader or database cap exists.
- `CHAPTER_SUMMARIES.json` entries for 8, 17, 20, 22 and 25 need the most care: that chapter's facts only.
- Commit messages must stay neutral, for example "add Book One planning files".
- This is private, non-commercial fan fiction in a private library. No canon dialogue, panel or artwork may be reproduced, and no cover may use official art.

---

## 11. Suggested Improvements (optional, none adopted)

1. **The family kettle is the Tatenos' kettle.** If F-08 is approved, the kettle Yuusei has lifted off the stove all her life is the one from that night. Reveal in Ch. 22 in a single clause.
2. **Fusa and Ch. 23.** Leave one cup unfilled at the pushed-together table, unexplained. Yuuri placed it.
3. **The stranger from Ch. 2** could be among the families in Ch. 25, repaying Yuume by carrying Riku.
4. **Yuuka's list.** While she recites names at the front door, Yuume can hear fragments through the floor. The two halves of the climax then touch.
5. **Langley's log as a frame.** One short entry may close each of the four parts. Costs about 400 words in total.
6. **Election weekend.** A national election was held on Sunday 21 July 2013. Loudspeaker vans stopping at 20:00 the night before would give Ch. 24 a real, sudden silence. Verify before using.

---

## 12. Agreed Manuscript Scope and Reading Experience Plan

### 12.1 Verdict

**Aligned, with one adjustment.** Twenty-six chapters support a novel of about 96,000 words with no padding. The supplied chapter figures sum to exactly 96,000, and all four part subtotals are correct. The first half is well measured. The second half is slightly **under**-allocated: eight chapters carry more than their figure allows, and the finale most of all. No chapter is too thin. Ch. 13 and 16 are short by design and should stay short.

| | Blueprint | Recommended |
|---|---:|---:|
| Part One (1 to 8) | 27,600 | 27,600 |
| Part Two (9 to 15) | 24,600 | 25,700 |
| Part Three (16 to 21) | 22,300 | 24,700 |
| Part Four (22 to 26) | 21,500 | 24,900 |
| **Total** | **96,000** | **102,900** |
| Reading time | 6.4 to 8.0 h | 6.9 to 8.6 h |

The increase is about 7 percent and stays inside "about 96,000 words" as planning guidance. It is not permission to pad. If the Creative Director prefers to hold 96,000, the correct cut is **not** Ch. 20, 25 or 26. Trim Ch. 5 and Ch. 10 first.

### 12.2 Changed chapters

| Ch. | From | To | Reason |
|---:|---:|---:|---|
| 10 | 4,300 | 4,700 | Aftermath |
| 11 | 3,800 | 4,500 | Five major beats |
| 19 | 3,500 | 3,800 | Yuurei's partial confession |
| 20 | 5,000 | 5,900 | Toki's winter must be lived, not summarised |
| 21 | 3,600 | 4,800 | New Yuusei scene, three confrontations |
| 24 | 4,200 | 4,600 | Two revelations and the wait |
| 25 | 6,000 | 8,500 | See F-06 |
| 26 | 4,000 | 4,500 | Bones and silence |

### 12.3 Distribution and rhythm

- **Compact, up to 3,200:** 4, 6, 8, 9, 13, 15, 16
- **Medium, 3,300 to 3,800:** 1, 2, 3, 7, 12, 14, 17, 19, 22
- **Long, 4,000 to 5,900:** 5, 10, 11, 18, 20, 21, 23, 24, 26
- **Centrepiece:** 25

All figures are references, never caps or floors. Any drift of more than about 15 percent in a chapter is recorded in `PRODUCTION_LOG.md` with its reason.

### 12.4 Proposed production batches

Ch. 1 to 8, 9 to 15, 16 to 21, 22 to 26. Update the timeline, continuity and clue files after each batch, then run continuity and prose checks before the next.

---

## 13. Long-Term Continuity and Franchise Plan

### 13.1 Closure check

Does Book One resolve its own question? **Yes.** Who chose the dead, how, why, and what each sister does about it are all answered on the page. What stays open is the family.

### 13.2 `CONFIRMED CANON` once Book One is approved: facts later books must keep

| Subject | State at 6 September 2013 |
|---|---|
| Dead | Yuume, Seijirou, Fusa, Hotaru, Genda |
| Yuusei | CCG. Holds a bikaku quinque made from Yuume. Has confessed the shot, **not** the forty minutes |
| Kurata | One eye. Has the call log. His report protects the human sisters and can be withdrawn |
| Yuuri | In CCG custody, writing the names. Her notebook exists |
| Yuuko | Has applied to the CCG. She alone could reconstruct why the call was late |
| Yuuka, Yuurei | Gone, with the Society's money. Yuuka has the full list in her memory |
| Yuunagi | Underground with the families, including Riku |
| Yuumi, Yuusha | With Kagiya. Yuumi saw only the shot |
| Yuuna | Lost her left forearm. Free. Knows about the shot |
| Yuuki | Free, ageing. Knows about the shot and what her birth cost |
| Yuura | Silent, with the families. Mizuki still knows what she is |
| Langley | Still driving. Her logs survive the fire in the hearse (`DEFAULT`) |
| Asahina | Unharmed, unnamed as V. Owns the knowledge of Yuurei's back |
| Objects | The empty urn, the briefcase, the register, the reserve ledger, the rules board (burned) |

### 13.3 Confirmed Continuation Plans (`PLANNED DEVELOPMENT`)

| ID | Type | Title | Depends on Book One for | Must preserve |
|---|---|---|---|---|
| PLAN-01 | trilogy-installment | Book Two, *The Empty Urn* (Nov 2013 to late 2015) | The unspoken forty minutes, the quinque, the call log, Yuumi's partial witness, CLU-14 | Quinque named Yomawari. Yuusha's death between Yuumi and Yuusei. Yuuka's network works. Asahina's superiors adopt it |
| PLAN-02 | trilogy-installment | Book Three, *One Table* (late 2015 to 2017) | Yuuri's notebook, Yuuka's list, the empty urn, the two tables, the 1771 texture | Yuurei's and Yuuki's deaths. Consent as the answer. Origin account stays one family's testimony and obeys the handling note |

**Continuity notes for those briefs (no outlining done here)**
- Book Two's end falls beside canon's large CCG auction operation of 11 November 2015.
- Yuuko's training time, F-25.
- Yuuki was judged "past forty" at 18. If she lives until 2017 her decline must stay consistent with "four or five years".
- Bureau investigators do not carry quinque in canon. Yuuko must not.
- The date on which Tokyo Ghoul:re opens is unverified.
- The Blades are absorbed into Aogiri and later into another group. Yuunagi's underground families would be their neighbours.

### 13.4 Potential Future Opportunities (`SPECULATIVE OPPORTUNITY`, not canon)

| ID | Idea | Status |
|---|---|---|
| OPP-01 | Prequel, Toki and Seijirou, 1993 to 2010 | speculative-optional |
| OPP-02 | Short spin-off following Langley's night log | speculative-optional |

Nothing in Book One is withheld to feed either.

### 13.5 Records to maintain

- In this folder at Pass 2: the files listed in the repo's Pass 2 template, with §9 moved into `CLUE_LEDGER.md`.
- Because the trilogy is confirmed, create one private `story-workspace/universes/tokyo-ghoul-the-ghoul-society/UNIVERSE_CONTINUITY.md` at Pass 2. **Not created now.**

---

## 14. Open Questions and Pass 1 Record

### 14.1 Questions

| ID | Question | Default if unanswered |
|---|---|---|
| Q-01 | Dialogue format. The library uses speaker labels everywhere. This book is quieter | `mixed`, per §6.4 |
| Q-02 | F-01 to F-07 | The recommendation in each |
| Q-03 | Total of 53 deaths, and whole-body use for direct cremations | As proposed |
| Q-04 | Public titles for Ch. 20 and 22 | "Tea First" and "Paper Wishes" |
| Q-05 | Whether Yuuna's coal hatch, Yuuri's exit and Yuuki's tunnel post are acceptable | As in §8.5 |
| Q-06 | Any manga owner available to confirm chapters 89 and 125, and `:re` 43 and 83 | Proceed. Wording on the page is deliberately vague |

### 14.2 Pass 1 checklist

- [x] Repo guidelines, genre modules, reader parser and companion code inspected
- [x] Scope tested against the outline
- [x] Dates, weekdays, ages, school years, injuries and knowledge tested
- [x] Canon items checked through the wiki's manga citations (manga itself not available)
- [x] Clue ledger drafted, future-book continuity recorded
- [x] No other story, canon pack or guideline changed
- [x] **No manuscript text written. Nothing published. Nothing committed**

---

## Appendix A. Creative Director Blueprint, Parts 3 to 8, 10 and 11 (verbatim)

> Kept here so that Pass 2 can run in a fresh session without the original message. Part 9 is in §7. This text is authoritative on story.

## PART 3. STORY FOUNDATION

### 3.1 The premise

The Hafuri family runs a funeral hall in Tokyo's 18th Ward. Human families pay a small monthly fee into its mutual-aid society, a normal Japanese arrangement, and in return their dead are washed, dressed and cremated with great care.

The Society has a second membership. For eighteen years the hall has quietly fed the ward's ghouls from the bodies in its cold room, taking flesh from where the burial robe covers it and packing the space with the dry ice that would be there anyway. The families pick clean bones from the ashes and never know.

Upstairs live thirteen sisters. Some are human, some are ghouls, and one is neither. They were raised at two dinner tables and one coffee pot, on one absolute rule: **nobody in this house kills to eat.**

In autumn 2012 the most mathematical sister takes over the accounts and finds portions ordered for people who had not died yet.

### 3.2 The central question

*Who has been choosing the dead, and what does each sister owe once she knows she was fed, paid or protected by it?*

### 3.3 The answer

It is **Yuuka**, the eldest, who is human. She has never eaten anyone. Since 2009 she has been ending lives at a care home so that her ghoul sisters would never have to.

### 3.4 Themes

- Love that does harm on someone else's behalf without telling them.
- The person who eats and the person who provides the meal. Which one is the monster?
- What the dead are owed: a name, a witness, the truth.
- Both sides desecrate. The hall sells ghoul dead to the CCG for quinque, just as it feeds human dead to ghouls.
- Family is who sits at the table. The trilogy is about whether two tables can ever become one.

### 3.5 Why the family splits

The client asked for conflict that comes from inside the family rather than sisters simply being issued to different factions. Every later allegiance must grow out of one of these wounds:

| Wound | Who carries it |
|---|---|
| Yuuka killed for the family and hid it | Everyone, differently |
| Toki, the ghoul mother, killed Yuusei and Yuuko's parents in 1994, then raised the girls | Yuusei, Yuuko, Yuuki |
| Toki did it because she was starving herself on human food to keep the unborn Yuuki alive | Yuuki, who learns what her birth cost |
| Toki later starved to death rather than eat what Yuuka provided | Yuuka, Yuurei |
| Yuusei warned the house forty minutes late, on purpose | Yuusei alone, until Book Two |
| Yuusei fired the shot that ended Yuume | Yuusei, and Yuumi, who saw only that |
| Yuurei sold the family's own dead to buy its safety | Yuuna, Yuunagi, the Society |

No sister is simply right. Each one can defend her choice in a sentence the reader would hesitate to argue with.

---

## PART 4. WORLD AND CANON RULES

### 4.1 Biology

- Ghouls are **born** ghouls. There is no infection, no bite transformation and no sister who suddenly becomes one. The client specifically found sudden transformation unconvincing.
- They digest only human or ghoul flesh. Animal meat, bread and rice are foul and make them ill. Coffee and water are fine.
- A small number of human and ghoul couples have children. Most pregnancies fail. A ghoul mother's body tends to absorb the child as food unless she weakens herself by eating human food. Survivors are usually **half-human**: no kagune, faster and stronger than normal, able to eat ordinary food, and short-lived because they age quickly.
- **No sister is a one-eyed ghoul.** None is chosen, prophesied, uniquely powerful or related to a canon family.
- Kagune come from the kakuhou, an organ at the back. Quinque are weapons built from a ghoul's kakuhou. Investigators carry them in briefcases.
- Types: ukaku (shoulders, fast, tires quickly), koukaku (shoulder blade, heavy, slow), rinkaku (lower back, tentacle-like, strong healing, brittle), bikaku (tailbone, balanced).
- Hunger is physical and humiliating: the smell of a stranger's scalp on a train, saliva that will not stop, a headache behind the eyes, then thoughts that are not quite yours.

### 4.2 How the hall works

- After a death, the body is collected, chilled on dry ice, washed and dressed (encoffining), waked, and cremated no sooner than 24 hours after death. The family then lifts the bones into an urn with chopsticks, two people to one bone, feet first so the dead stand upright inside.
- The hall takes a **portion** before dressing, only from under the robe, never the face, hands, feet or anything the family might touch.
- Portions are wrapped in white furoshiki cloth and labelled with the person's name. Whoever eats must say the name.
- Ghoul dead also come to the hall, by night, and are burned in a private retort that Yuuna built in the old boiler room.
- Members call it "the Society". The CCG does not officially know it exists.

**House rules, painted on a board by the kitchen**
1. Nobody in this house kills to eat.
2. Say the name first.
3. What is said at one table is not carried to the other.
4. Coffee is for everyone.

### 4.3 Factions

| Faction | Role in Book One |
|---|---|
| **The Society** (original) | The hall's hidden membership, about sixty ghouls in autumn 2012, over two hundred by spring |
| **CCG, 18th Ward office** (original staff) | Understaffed, overlooked, one honest and dangerous investigator |
| **Asahina's office** (original) | A polite man "from pensions" who buys kakuhou. A thread of V, not named as such until Book Three |
| **Kagiya's crew** (original) | Aogiri recruiters working the 18th Ward |
| **Shirasagi-en** (original) | A care home. Good food, kind staff, a rising death rate |
| Anteiku, Aogiri, the Clowns, CCG headquarters (canon) | Weather. They shape events and are never redirected by the sisters |

### 4.4 Canon use and verification

**Permitted.** World rules, organisations, locations and short original crossings with canon characters.
**Not permitted.** Copied dialogue, recreated manga scenes, invented deaths or secrets for canon characters, or a sister causing, preventing or explaining a canon event.

**Canon crossings in Book One**

| Ch. | Crossing | Limit |
|---|---|---|
| 5 | Shuu Tsukiyama at the Ghoul Restaurant | One conversation |
| 7 | Uta's mask shop. Anteiku: Yoshimura, Touka, an eyepatched boy drying cups | Kaneki is never named |
| 9 | Koutarou Amon at a colleague's grave | A few lines |
| 10 | Juuzou Suzuya seen at work, at a distance | Not spoken to |
| 11 | Ayato Kirishima behind the recruiter | Seen, not named by the POV |
| 13 | Itori's bar, mentioned by Yuusha | Optional |
| 24 | Kishou Arima passes in a corridor | Silent |

**Verify before drafting.** A fan-made timeline supplied these dates, so treat them as working anchors:

- Kaneki leaves hospital: 21 October 2012
- Aogiri operation in the 11th Ward, with the Cochlea breakout: 19 December 2012
- CCG operation against Anteiku in the 20th Ward: shortly before 22 July 2013. This is the least certain date. Sources did not confirm the month
- Tokyo Ghoul:re opens: June 2015 (sources differ on whether the gap is two or three years)

**Fallback.** The family's own dates do not move. In Chapters 24 to 26 the canon event is called only "the operation in the 20th". If the manga places Anteiku's fall in another month, replace it with an invented large CCG deployment elsewhere in the city. The plot needs only this: that night, headquarters is looking the other way.

Also verify: whether the manga establishes anything about the 18th Ward, which ranks may carry a quinque, whether Rc scanners exist outside CCG buildings (Chapter 15 uses one at a hospital), half-human details, and that no original surname below duplicates a canon character.

### 4.5 Setting

**Hafuri Funeral Hall, Minami-Senju, 18th Ward (Arakawa).** Three storeys, 1960s concrete around a wooden core. Low, old, working neighbourhood in Tokyo's northeast: rail lines, small factories, temples, the Sumida River.

- **Ground floor:** reception, two ceremony rooms, office, loading door on the back lane
- **Basement:** cold room, preparation room, boiler room with the private retort, a sealed culvert that joins the ghoul-dug tunnels
- **Upper floors:** family rooms, one long kitchen with two tables
- **Roof:** Yuunagi's greenhouse

The district once held the Kozukappara execution ground, where physicians watched a famous dissection in 1771. Use it lightly in Book One as local texture. It matters in Book Three.

**Handling note.** Work with corpses and executions in historical Japan was often imposed on outcast communities who still face discrimination. Never link ghouls, cannibalism or moral taint to that community or its descendants. The Hafuri ancestors are contracted temple undertakers, and the text treats the work as honourable.

---

## PART 5. THE SISTERS

### 5.1 Configuration for this AU

| Item | Status |
|---|---|
| Thirteen sisters as one family | **Modified.** Full, half and adoptive sisters with one legal surname |
| The six canon family branches, parents and surnames | **Discarded** |
| Fukuoka, the mansion, cars, dog, modern-day household | **Discarded** |
| Personalities and speech patterns | **Retained, grounded.** No catchphrase performance. They drop their usual manner under pressure |
| Langley | `langley_form: human-au`. Verica Langley, human, adopted. No droid traits |
| Axel, any brother or cousin figure, any reader stand-in | **Excluded permanently** |
| Pronouns | she/her for all |

**Surname.** 祝, read *Hafuri*. The character normally means "celebration". The old reading refers to one who tends the gods and the dead. Mourners remark on it.

**The shared syllable.** Every girl was given a name beginning "Yuu" when she entered the family. Yuusei and Yuuko were too small to remember other names. Yuumi and Yuume do remember. Langley arrived at fifteen and refused.

The number of sisters is never commented on as meaningful.

### 5.2 Who they are

| Sister | Born | Nature | Blood | Work in October 2012 |
|---|---|---|---|---|
| **Yuuka** | 14 Apr 1985 | Human | Seijirou and his first wife, Misao | Runs the hall and holds power of attorney |
| **Yuuna** | 2 Nov 1987 | Human | Same as Yuuka | Boilers, hearses, the private retort |
| **Yuurei** | 19 Jan 1988 | Ghoul, rinkaku (never shown) | Toki and her first husband | Client relations, archive, negotiations |
| **Yuunagi** | 6 Jun 1990 | Ghoul, rinkaku | Same as Yuurei | Flowers, greenhouse, peace between members |
| **Yuuri** | 27 Feb 1991 | Human | Same as Yuuka | Encoffiner. She does the cutting |
| **Yuusei** | 8 Sep 1991 | Human | Adopted. Born Tateno | CCG investigator, Rank 2, newly posted |
| **Yuusha** | 21 Aug 1992 | Ghoul, koukaku | Same as Yuurei | Carries coffins by day, plays bass by night |
| **Yuumi** | 11 Dec 1992 | Ghoul, ukaku | Adopted. Full sister of Yuume | Make-up and restoration of the dead. Art student |
| **Yuuko** | 30 May 1993 | Human | Adopted. Full sister of Yuusei | Statistics student. Takes over the accounts |
| **Langley** | 4 Oct 1994 | Human | Adopted, no relations | Night desk and hearse driver |
| **Yuuki** | 9 Mar 1995 | **Half-human** | Seijirou and Toki. Half-sister to six others | Third-year high school, mostly asleep |
| **Yuume** | 17 Jul 1995 | Ghoul, bikaku | Adopted. Full sister of Yuumi | Second-year high school. Night watch |
| **Yuura** | 1 May 1998 | Ghoul, ukaku | Foundling from the tunnels | Second-year middle school |

Yuuki is the only person related by blood to both halves of the original family.

### 5.3 Inner lives

**Yuuka.** Calm, kind, exact. At nine she let Toki in through the back door with blood to her elbows and two small girls in tow, and washed the girls' hands herself. She concluded that love means doing the worst job so nobody else has to. She remembers every person she has killed and visits their graves.

**Yuuna.** Loud, blunt, loyal. She burns the ghoul dead alone and says a rough goodbye to each. She notices when a body weighs less than it should.

**Yuurei.** Courteous and unreadable. Records everything. She is the reader's best suspect and is guilty of something else. In 2010 she let Asahina's people cut out half her kakuhou while she was awake, as the price of the CCG leaving the house alone. She wears high collars and never lets anyone stand behind her.

**Yuunagi.** Gentle, still, frightening when she must be. She plants something for each ghoul member who dies.

**Yuuri.** Anxious with the living, completely steady with the dead. She sews each person's name inside the hem of the robe so that someone has written it down. She keeps a notebook of every name.

**Yuusei.** Overworked, funny, permanently on her fourth coffee. She joined the CCG because the family needed an ear inside it. Privately she is also looking for the ghoul that killed her birth parents. She lifts the kettle off the heat before it can whistle and does not know why.

**Yuusha.** Easygoing, affectionate, usually on blood wine. When she is sober she says the true thing nobody wanted said.

**Yuumi.** Proud, precise, cutting. She gives the dead back their faces. She dreams of a world where ghouls have galleries and restaurants instead of parcels. Yuume is the one person she is soft with.

**Yuuko.** Brilliant, talkative, tactless. She believes a true number is a kindness. She learns otherwise and does not entirely change her mind.

**Langley.** Dry, watchful, unsentimental. Her father, an American contractor, died in Tokyo in 2009 and his body came to the hall. Nobody claimed him or her. She slept beside the coffin for three nights, and Seijirou set out a cup for her. She writes the night log in clipped bracketed entries, which sometimes slip into something human.

**Yuuki.** Deadpan, sleepy, sharper than she lets on. She plucks grey hairs, holds her phone at arm's length and sleeps fourteen hours a day. Everyone calls it laziness. She has known since she was fifteen that she is dying of age.

**Yuume.** All bark, terrible at accepting thanks, obsessed with discounts because she remembers being poor. She walks the roof and the lane every night so the others can sleep. **She is the heart of Book One.** The reader must love her without noticing it happening.

**Yuura.** Fast, curious, starving in the way only a growing ghoul can be. She has a human best friend at school, Mizuki.

### 5.4 Parents

**Hafuri Seijirou** (human, 61). Fourth-generation undertaker. In 1993 he found a ghoul sitting in his cold room beside a body, apologising to it. He asked if she wanted a plate. He now has dementia and is forgetting which secrets are secret.

**Hafuri Toki** (ghoul, died 11 February 2010). She hummed as she washed people. On Wednesday 14 December 1994, six months pregnant and wrecked by months of forcing down human food for the baby, she lost control and killed a young couple, the Tatenos, in an Adachi apartment. Then she heard the children. The kettle was still screaming on the stove. She took the girls home. Seijirou held the parents' funeral himself.

**Hafuri Misao** (human). Seijirou's first wife. She died on 3 March 1991, days after Yuuri's birth.

---

## PART 6. SUPPORTING CAST

| Name | Who | Function |
|---|---|---|
| **Kurata Gen**, 47 | First Class Investigator, 18th Ward. Human | Yuusei's partner. Patient, fair, tired, relentless. Smells of menthol plasters. Hides his work from his mother |
| **Minegishi Fusa**, 84 | Resident at Shirasagi-en. Human | Yuuri's friend. **Kurata's mother**, under a remarried name. In good health |
| **Asahina** | "From the pension office" | Attends every ghoul funeral and leaves with a cool box |
| **Dr. Onizuka Reiji**, 58 | GP to Shirasagi-en | Signs the certificates. Knows, and has stopped asking |
| **Sugaya Sanae**, 34 | Night nurse | Has begun counting |
| **Nakahara Hotaru**, 29, and **Riku**, 8 | Ghoul mother and son | The Society at its best. Riku follows Yuume everywhere |
| **Genda**, 66 | Ghoul, retired knife-sharpener | Steward of the old members. Believes in the rules |
| **Kagiya Ren**, 26 | Ghoul, Aogiri recruiter | Charming, wounded, sometimes right |
| **Mizuki**, 14 | Human, Yuura's classmate | What Yuura stands to lose |
| **Tateno Haruo and Sachi** | Yuusei and Yuuko's birth parents, killed 1994 | The case file the CCG nicknamed "Kettle" |

Kurata is an antagonist, not a villain. The reader should want him to be told the truth.

### Who knows what at the start

| Secret | Known by |
|---|---|
| The portions | All sisters, Seijirou, the Society |
| Yuuka's killings | Yuuka, Yuurei, Dr. Onizuka |
| Toki killed the Tatenos | Yuuka, Seijirou, Yuurei |
| Kakuhou sold to Asahina | Yuurei, Yuuka |
| Yuurei's mutilation | Yuurei only |
| Yuuki's condition | Yuuki, Yuuka, Dr. Onizuka |
| Why Toki died | Yuuka, Yuurei |
| Fusa is Kurata's mother | Kurata, Fusa. Yuusei knows only that he has a mother in care |

---

## PART 7. STYLE DIRECTION

- **POV.** Close third, past tense, one viewpoint per scene. Main viewpoints: **Yuuko, Yuusei, Yuume, Yuuri.** Single exceptions: Kurata (18) and Yuuka (20).
- **Fair play.** Never enter Yuuka's, Yuurei's, Yuuki's or Seijirou's viewpoint before the truth is out. If a POV sister knows something the reader does not, let her visibly avoid the thought.
- **Prose.** Clear, concrete, restrained. The more horrible the thing, the plainer the sentence. Smell and temperature first.
- **Dialogue.** A real family: interruptions, unfinished arguments, jokes at bad moments. No speech where everyone takes a turn. Usually three to six sisters in a scene. Others are elsewhere, living their lives.
- **Terms.** Introduce a Japanese or canon term once, in context, then use it. Never more than two new terms on a page.
- **Fights.** The reader always knows where the exits are, who is hurt, what each person wants, and what it costs. Short. Ugly. Injuries persist.
- **Gore.** Explicit and specific, as the client asked. Bodies come apart like bodies. Hunger is as disturbing as violence. Do not soften consequences or cut away from the ones that matter. Do not repeat an effect until it goes numb.
- **Limits.** No sexual violence and no sexualised gore. No sexual content involving any minor. Deaths at the care home are shown through people and aftermath. Give no drug names with doses and no usable method.
- **Comedy.** Allowed, and needed. The coffee mornings are genuinely warm.
- **Recurring images.** The kettle. Chopsticks. White cloth. Names in hems. The two tables. Weight.
- **Chapter flow.** Ease In, Develop, Ease Out. Chapters 10 and 25 may begin or end abruptly.
- **Reader attention.** Important details are repeated naturally from a new angle. Never "she would later remember".

---

## PART 8. BOOK ONE ARC

**Working title:** Book One, *The Cold Room*

| Part | Chapters | Movement | Words |
|---|---|---|---|
| One. Two Tables | 1 to 8 | Learn to love the house. Accept the unacceptable. The first wrong number | about 27,600 |
| Two. Winter Appetite | 9 to 15 | War sends hungry strangers to the door. The rule begins to bend | about 24,600 |
| Three. The Schedule | 16 to 21 | A friend is chosen. The truth comes out in pieces | about 22,300 |
| Four. Send-Off | 22 to 26 | The last coffee, the raid, the bones | about 21,500 |

**Central conflict.** The family's survival against the truth of how it survives.
**Secondary conflicts.** Yuusei's two loyalties. Aogiri's offer against the Society's patience. Yuura's hunger. Yuuki's time. Kurata's grief.
**Suspicion path.** Dr. Onizuka, then Yuurei, then a brief fear that it was Toki, then Yuuka.
**Climax.** The night of Saturday 20 July 2013. Kurata raids the hall while headquarters is occupied elsewhere. Yuusei delays the warning. Yuume holds the loading door so the children can leave.
**Resolution.** The question of who chose the dead is fully answered. The hall is gone, the family is broken, and Yuusei is handed a briefcase.

**Permanent losses in Book One:** Yuume, Seijirou, Fusa, Hotaru, Genda. Yuuna loses her left forearm. Kurata loses his left eye.

---

## PART 10. CLUE LEDGER (PRODUCTION ONLY)

| # | Clue | Planted | Reader likely thinks | Truth | Paid off |
|---|---|---|---|---|---|
| 1 | Sweet, bitter taste in portions | 2, 5, 17 | Hospital patients | Overdose at the care home | 19, 20 |
| 2 | Shortage that should have begun in 2009 | 4 | Yuuko's error | Yuuka began then | 19, 20 |
| 3 | Cards dated before the deaths | 8, 17 | Pre-arrangement, or Yuurei | Yuuka's schedule | 19 |
| 4 | Yuurei's locked ledger | 4, 8 | She is the killer | Kakuhou sales | 19, 21 |
| 5 | Yuuka knows who has no visitors | 6, 16 | Kindness | Selection | 20 |
| 6 | "I'll manage it" | 11 | Competence | A decision to kill more | 20 |
| 7 | Yuusei lifts the kettle early | 3, 9 | A tic | Memory of 1994 | 22, 24, 25, 26 |
| 8 | Humming | 9 | The killer is out there | Toki | 22 |
| 9 | "The little one from Adachi" | 4 | Dementia | Yuuko's origin | 22 |
| 10 | "The other two just held the kettle" | 6 | Nonsense | Yuuri as a child in 1994 beside the two new girls | 22 |
| 11 | Yuuki's sleep, grey hair, long arm reading | 1, 8, 14 | Laziness | Rapid ageing | 15 |
| 12 | Fusa's son: insurance, menthol, a case | 3, 6, 16 | A bad son | Kurata | 18 |
| 13 | Bodies "light at the back" | 12 | Hungry thieves | Kakuhou removed | 21 |
| 14 | Yuurei's collar and guarded back | 8, 19, 21 | Vanity | Her own harvested kakuhou | **Book Two** |
| 15 | Yuusei's background check was too clean | 3 | Luck | Asahina arranged it | 21, 24 |
| 16 | Toki "wouldn't eat" | 13 | Illness | Refusal | 20 |
| 17 | Yuume's evacuation instructions | 23 | Small talk | Her plan | 25 |
| 18 | Senzaki saw Yuusei spare the boy | 10 | Nothing | He distrusts her and breaches early | 25 |
| 19 | The phone log | 24 | Procedure | Kurata's hold over her | 26, Book Two |

**Reader Attention Details.** Lean on these naturally: the loading door and culvert, the dates on the cards, the kettle, menthol, the names in the hems, and that Yuume always gives her food away.

---

## PART 11. BOOKS TWO AND THREE (PRODUCTION ONLY)

These are confirmed installments. The directions below are committed unless the Creative Director revises them. Detailed outlines will come in their own Pass 1 prompts. **Do not outline or draft them now.** Use this section to protect continuity.

### Book Two, working title *The Empty Urn* (November 2013 to late 2015)

- **Situation.** Yuusei carries Yuume's quinque and has named it Yomawari, "night watch". Yuuko is a Bureau Investigator. Yuuri works under guard in a CCG mortuary. Yuuka has rebuilt the Society across many wards, and it works: hunting has almost stopped and fewer people are dying than before, all of them chosen by her.
- **Dilemma.** What do you do with a murderer whose system saves lives?
- **Opposition.** Yuumi, now Aogiri, hunts Yuusei. Yuunagi shelters those who refuse Yuuka's food. Yuura learns to hunt. Yuurei stays beside Asahina and waits.
- **Only Yuuki still speaks to everyone.**
- **Permanent death:** Yuusha, stepping between Yuumi and Yuusei.
- **Ending.** Yuuka's network is broken open. Asahina's superiors do not destroy her schedule. They adopt it.

### Book Three, working title *One Table* (late 2015 to 2017, beside :re)

- **Origin of ghouls.** The Hafuri family's oldest register gives a partial, human account. In the famine years, a trade in medicines made from human organs. A patient with a swelling sickness, fed on them, who changed. Children born from her who were not human, and an undertaker who fed them instead of killing them. Ghouls were once somebody's daughters. This must sit beside the manga's own late hints as one family's testimony. It never claims to replace or fully explain canon, and it obeys the handling note in Part 4.5.
- **Reckoning.** The surviving sisters sit down with Yuuka to judge her.
- **Permanent deaths:** Yuurei, taking Asahina with her. Yuuki, of age, leaving instructions that her body be shared: a portion to one side of the family and her bones to all of them.
- **Resolution.** Yuume's quinque is burned and its remains are picked from the ash, two to a piece, so her urn is empty no longer. Yuuka surrenders with the full list of names so the families can be told. Yuuri's notebook completes it. The two tables become one, built on consent.

### Speculative only (not canon commitments)

- A prequel about Toki and Seijirou, 1993 to 2010.
- A short spin-off following Langley's night log.

---

## Appendix B. Pass 2 Brief from the Creative Director (verbatim, highest authority)

# GREG: PASS 2 EXECUTION PROMPT

**Project:** Tokyo Ghoul: The Ghoul Society (trilogy), Book One
**Review outcome:** **B. APPROVED WITH NOTES**
**Authorisation:** Apply the notes below to `STORY-PRODUCTION-PLAN.md`, then draft the full manuscript. No further approval round is needed.
**Client reading mode:** SPOILER-BLIND

> **CLIENT: STOP HERE.** Part 1 is safe. Everything after the spoiler line contains twists, deaths and the ending. Hand the whole file to Greg.

---

## PART 1. HOW TO RUN THIS PASS

1. Read `STORY-PRODUCTION-PLAN.md` in full, including Appendix A, and the repo's Pass 2 template and guidelines.
2. Apply every note in this file to the plan first. Mark each finding resolved. The order of authority is: **this file, then the plan's approved defaults, then the original blueprint.**
3. Confirm the story folder follows repo convention. Your report shows it under `story-workspace/universes/`. If stories belong elsewhere, move it before drafting and leave no duplicate. The universe continuity record is separate from the story folder.
4. Create the production files your Pass 2 template requires, including `CLUE_LEDGER.md` and the private `UNIVERSE_CONTINUITY.md`.
5. Draft in four batches: Chapters 1 to 8, 9 to 15, 16 to 21, 22 to 26. After each batch, update the timeline, knowledge, injury and clue records, run the checks in Part 7, fix what fails, and continue without waiting.
6. Build reader-facing summaries and companion data last, checked chapter by chapter for leaks.
7. Follow the repo's normal validation. Do not commit, push or publish unless the client has asked you to or the repo's own Pass 2 instructions authorise it. Otherwise stop at ready-to-publish and say so.
8. Report back spoiler-free: chapters completed, total words, reading time, validation results, and any blocker in neutral wording.

**Agreed size:** 26 chapters, about **99,400 words**, roughly 6.6 to 8.3 hours. The client asked for 6 to 8 hours and put cohesion first. Treat this as guidance. Do not pad, and do not rush a scene to hit a number.

---

# ⚠ SPOILERS BEGIN BELOW THIS LINE ⚠

---

## PART 2. RULINGS ON THE SEVEN DECISIONS

| ID | Ruling |
|---|---|
| **F-01** Kurata and the Hafuri name | **Approved with additions**, see 2.1 |
| **F-02** Yuuka knew Fusa was Yuuri's friend | **Approved as recommended** |
| **F-03** Yield and the number 53 | **Approved with corrections**, see 2.2 |
| **F-04** New Yuusei scene in Chapter 21 | **Approved with additions**, see 2.3 |
| **F-05** Ayato removed from Chapter 11 | **Approved.** Use the original Aogiri boy. Remove Ayato from the crossings table |
| **F-06** Chapter 25 expanded, kept as one chapter | **Approved at about 7,800 words**, with the revised plan in Part 4 |
| **F-07** Kurata's report names Yuusei as his inside source | **Approved with an addition**, see 2.4 |

### 2.1 F-01: why he does not see his mother sooner

Your fix explains the name but leaves a gap: a son would not wait from Tuesday to Thursday without seeing her.

- Kurata is on a closed operation in another ward from Monday, phone surrendered. The home leaves messages for "Minegishi Gen".
- He gets them late on Tuesday morning and telephones the **home**, not the hall. He asks for a wake. The home passes it on.
- He is released on Thursday afternoon, goes straight there, and reads the sign.

### 2.2 F-03: the direct cremations

**Correction A. This collides with Chapter 17 as written.** If residents without mourners are used whole, Fusa's body would have been too, and no wake could follow. Resolve it like this:

- On Tuesday at 05:00 the sheet says *direct cremation, no mourners*. The expected take is everything.
- Yuuri does not do that. She takes only the ordinary portion under the robe, then washes, dresses and makes up a woman nobody is supposed to see, because she promised.
- Near noon the telephone rings. There is a son. He wants a wake.
- Yuuri's small disobedience is the only reason a wake is possible, and so the reason Kurata finds out. Do not have anyone point this out in Chapter 17. Yuuka may realise it in Chapter 20.

**Correction B. The practice must be planted early or it is not fair.** The family's public rule is "only under the robe". The sisters who work downstairs know that people with no mourners are treated differently, and dislike it. Put one uneasy reference in Chapter 1 or 2, and let Yuuko count direct cremations separately in Chapter 4. The rise in them from autumn 2009, all from one address, becomes a clue in plain sight. Add it to the ledger as **CLU-23**.

**Correction C. Keep kilograms off the page.** The model in 6.2 is not really anchored to canon. If one body sustains one ghoul for one to two months, 3 kg a month is far below a full diet. Use the model privately. On the page, count in *portions*, *households* and *weeks*. The Society keeps its members alive and never full. That is already what the story says.

**The number.** 53 is approved. In spring she can only make the shortage survivable. She never closes it.

### 2.3 F-04: what Yuusei already knows by Chapter 24

Approved: Friday 14 June, Kurata's car, about 1,000 words. The consequence must be carried through:

- On 24 May Yuusei tells **Yuurei** who the mourner was. Yuurei tells **Yuuka** only. Yuuko, Yuuri, Yuuna and Langley learn it in Chapter 20. That is where Yuuri discovers that the courteous man who thanked her hunts ghouls. The others know by Chapter 21. Replace every "after 18" in the matrix with these dates.
- By 14 June Yuusei knows her sister killed her partner's mother, and she sits beside him saying nothing. Play the whole scene on that.
- In Chapter 24, therefore, his evidence is not news to her, and he sees that it is not. He asks how long she has known. She tells him the truth. It is the last honest thing between them.
- What **is** new to her on 20 July is the truth about the Tatenos. Keep that as the blow that lands.

### 2.4 F-07: the name he leaves out

Kurata's report omits Yuuka as well. He is not protecting her. If her name goes in, someone above him will take her, and he wants to find her himself. He says so to Yuusei in one sentence in Chapter 26. The rumour that Yuusei was the "inside source" also reaches the scattered family. Record it for Book Two and do not play it out here.

---

## PART 3. RULINGS ON THE SMALLER FINDINGS

Every default from **F-08 to F-30**, **O-01 to O-08** and **Q-01 to Q-06** is **approved**, with these changes:

| ID | Change |
|---|---|
| F-08 | Approved, together with improvement 1: the family's kettle **is** the Tatenos' kettle. The neighbour heard it scream, then stop, because Toki lifted it off. Yuusei has been repeating that gesture all her life |
| F-10 | Approved: **Sugaya Sanae**. Run the new surname through the same canon check. Replace Tamaki everywhere, including the preserved outline |
| F-13 | Approved. The seven-month wait for a replacement needs a cause: stock went to the wards hit by the breakout, and after December Kurata quietly stopped chasing her request |
| F-14 | **Changed.** Toki must not sleep in the cold room, which is full of food. At the end she sleeps in the **old boiler room**, locked at her own request, with Seijirou outside the door. The ghoul sisters were told she could not keep anything down, and Yuunagi half knew better |
| F-16 | Use this logic: the neighbourhood kept its Obon in July, a week before the fire. They light theirs in August with everyone else. Yuuki knows it is too early for a first Obon and lights it anyway |
| F-22 | Approved, and made visible. Nobody votes in Chapter 20. In the morning Yuuka takes the care-home calendar off the wall herself. Fewer parcels follow |
| F-29 | Add the evidence that turns suspicion into certainty. Kurata, in Chapter 24: nobody has died at the home since the second of June. That is how he knows |
| Q-01 | `mixed` is approved, but choose **one mode per scene** and hold it. Labels for crowded family scenes. Quoted prose for Chapters 17, 18, 20 and 26, the call in 24, and all of 25 |

**Knowledge correction, Chapter 19.** The matrix has Yuuko and Langley learning of the kakuhou trade in Chapter 19 while Yuuna, in the same room, learns in 21. That cannot hold. In Chapter 19 the ledger shows only boxes, dates and sums. Yuurei says that what she sold was already dead, and no more. Yuuko suspects. Everyone learns in Chapter 21.

**Improvements from section 11.** Adopt all six:
1. The kettle, as above.
2. One unfilled cup at the joined table in Chapter 23. Yuuri placed it. Nobody explains it.
3. The stranger from Chapter 2 is among the families in Chapter 25 and carries Riku.
4. Yuume hears pieces of Yuuka's list through the old ventilation shaft.
5. One Langley log entry closes each of the four parts, about 100 words each, inside the existing totals.
6. The election vans. National campaigning by loudspeaker stops at 20:00 the night before a vote. The street goes silent halfway through Yuusei's wait. No parties, candidates or issues. The vote on Sunday 21 July 2013 is confirmed (House of Councillors). Confirm the 20:00 loudspeaker rule before relying on it.

---

## PART 4. CHAPTER 25, REVISED

Your minute plan solves the tunnel. Four problems remain, and these rulings settle them.

**1. The front hall falls before anything is on fire.** You have the collapse at 21:25 and the retort lit near 21:50. So the collapse is **not** caused by fire, and Yuurei brings Yuuka out through **dust**, not smoke. Nagamochi and Yuusha's shield meet at the head of the main stair, under a 1960s ceiling hung on a much older wooden frame, and the ceiling loses.

**2. Yuusei is missing for an hour and three quarters.** She rings at 20:20 and arrives at 22:05. Kurata has posted her at the front to receive the human sisters. Then she goes round to the lane and finds Yuuna.

**3. Nobody explains why Yuume is alone.** Three other ghoul sisters are in the basement. Yuunagi has gone ahead carrying two wounded. Yuumi spent her ukaku pinning the loading bay and has no clear line past her sister in a passage one person wide. Yuusha's koukaku is cracked, and Yuume orders her to get Yuumi out. Put this on the page.

**4. A half-hour duel is too long.** Kurata has to circle a blocked block to reach the lane. He enters at 21:48. The fight lasts about a quarter of an hour with pauses. Most of it is Yuume getting up.

### Scene structure (about 7,800 words)

| Scene | POV | Clock | Words |
|---|---|---|---:|
| 1. The basement | Yuume | 20:20 to 20:55 | 1,700 |
| 2. The front step | Yuusei | 20:50 to 21:25 | 1,300 |
| 3. The passage | Yuume | 21:05 to 22:05 | 3,000 |
| 4. The shot and after | Yuusei | 22:05 to 23:10 | 1,800 |

The added Yuusei scene lets the reader witness Yuuka's list directly and keeps Yuusei's guilt in motion. Four scenes, two viewpoints, one viewpoint per scene.

### Revised clock

| Time | Event |
|---|---|
| from 19:30 | Lane and front are already watched. The culvert is the only way out |
| 20:20 | The call. Yuume answers |
| 20:24 | First family enters. Yuuko counts. Families go as units and will not be split |
| 20:35 | Langley leaves the outfall with the first load |
| 20:50 | Yuuri comes out of the front pushing one coffin on its trolley, the only public client in the house. Yuusei crosses the road and helps her push it. No other human sister comes. Then Yuuka comes out |
| 20:52 | Senzaki and the two investigators breach the lane early. Hotaru dies over Riku. Genda dies |
| 20:55 to 21:08 | The culvert stops. Yuumi pins the loading bay until she has nothing left. Two of the lane team push through the ground floor for the main stair. Yuunagi and Yuusha hold it |
| about 21:05 | Coal hatch. Yuuna throws Yuura and Riku through, loses the forearm to Senzaki, shuts it |
| 21:08 | The culvert moves again |
| about 21:12 | Yuuka finishes the list. Kurata asks for the last name. She gives it. He goes in, and she turns and follows him |
| about 21:15 | Asahina does not answer the telephone |
| 21:25 | The front ceiling comes down. Yuurei takes Yuuka out through the dust. Kurata is on the wrong side of it |
| about 21:35 | The lane team falls back to the lane mouth with a wounded man |
| about 21:40 | Yuusei finds Yuuna in the lane, ties the arm off with an apron cord and calls an ambulance. Seijirou, clear-headed, fills the kettle, sets it on the ring and comes down what is left of the stair. Yuunagi leaves with the wounded |
| 21:48 | Kurata enters by the loading door. Yuume meets him on the lane stairs and gives ground slowly |
| about 21:56 | The last family is through. Seijirou lights the retort, leaves its door open, and begins the names. Fire climbs the wooden core first |
| 22:05 | Yuusei comes down the lane stairs with Yuuna's blood on her hands. The mask. The shot. Yuumi sees only that. Yuusha drags her into the culvert |
| after 22:05 | Kurata carries Yuume up the stairs himself. Yuusei follows. This is why the urn is empty |
| by 23:10 | The kettle, through the fire |

**Tone of the last exchange.** Few words, no speeches, no slow motion. Yuume is embarrassed to be seen like this. Do not explain her forgiveness. Do not tell the reader what Yuusei feels.

---

## PART 5. APPROVED WORD PLAN

| Ch. | Words | Ch. | Words | Ch. | Words |
|---:|---:|---:|---:|---:|---:|
| 1 | 3,800 | 10 | 4,300 | 19 | 3,700 |
| 2 | 3,500 | 11 | 4,200 | 20 | 5,600 |
| 3 | 3,500 | 12 | 3,400 | 21 | 4,500 |
| 4 | 3,000 | 13 | 3,000 | 22 | 3,300 |
| 5 | 3,600 | 14 | 3,500 | 23 | 4,000 |
| 6 | 3,200 | 15 | 3,200 | 24 | 4,400 |
| 7 | 3,000 | 16 | 2,800 | 25 | 7,800 |
| 8 | 3,000 | 17 | 3,600 | 26 | 4,300 |
| 9 | 3,200 | 18 | 4,000 | **Total** | **99,400** |

Part totals: 26,600, then 24,800, then 24,200, then 23,800. Public titles: Chapter 20 is **Tea First**. Chapter 22 is **Paper Wishes**. All other titles stand.

If a chapter needs more room, the ones that have earned it are 17, 20, 25 and 26. If one needs less, look first at 3, 5 and 7.

---

## PART 6. DRAFTING STANDARDS

Section 6 of your plan is approved. Hold these hardest:

- **Love first.** Chapters 1 to 8 succeed only if the reader wants to live in that kitchen.
- **Everyone has a reason.** Yuuka, Kurata, Yuurei, Kagiya and Yuusei must each be right for at least a page.
- **Plain sentences for terrible things.** No ornament on a wound. Do not cut away from the ones that matter: Hino and Baba, the greenhouse, Fusa, Kurata alone with his mother, Toki's winter, Yuume.
- **No announced meaning.** Do not state the theme, close a scene on an aphorism, or have a character explain the symbolism of the kettle, the tables, the names or the bones.
- **Avoid these habits:** "not X, but Y" constructions, lists of three as a reflex, one-line paragraphs used for drama more than rarely, characters who release breaths they did not know they were holding, and similes stacked two to a sentence.
- **Thirteen distinct people.** If a line of family dialogue could be given to another sister unchanged, rewrite it.
- **Humour stays alive until Chapter 23.** It should hurt when it stops.
- **Limits stay absolute.** No sexual violence, no sexual content involving minors, no drug names with doses or usable method, no copied canon dialogue or restaged manga scenes, no link between ghouls and historical outcast communities.
- **Exclusions stay absolute.** No Axel, no brother or cousin figure, no reader stand-in. The number of sisters is never remarked on.

---

## PART 7. CHECKS AFTER EACH BATCH

1. **Fair play.** Reread each planted clue as a first-time reader. It should be visible and misread.
2. **Honest narration.** No viewpoint character thinks something false in order to protect the twist. She may avoid a thought. She may not lie in it.
3. **Clock and calendar.** Every date, hour, age and travel time against the ledger.
4. **Knowledge.** No one acts on something she has not learned yet. Check Chapters 19 to 24 twice.
5. **Injuries.** Carried forward, including Yuume's left arm.
6. **Hunger.** The ration level is consistent with the month.
7. **Canon.** Crossings stay brief and change nothing.
8. **Leaks.** Titles, summaries, companion entries, neutral IDs, file names and commit messages.
9. **Read it aloud.** Fix anything that sounds written.

**Before finishing:** read Chapters 1, 17, 20, 25 and 26 in one sitting. They are one line of thought. Fix whatever breaks it.

---

## PART 8. CONTINUITY TO RECORD FOR LATER BOOKS

Section 13 of your plan is approved. Add:

- Yuuri's disobedience over Fusa is what exposed the house.
- Kurata is hunting Yuuka privately, and his superiors do not know she exists.
- The "inside source" rumour is loose.
- Yuusei tied off Yuuna's arm. Yuuna knows she came from the lane side and has not asked when she arrived.
- The kettle was the Tatenos' and burned with the hall. The kettle in Yuusei's flat in Chapter 26 is new.
- Yuuko begins Book Two in training. She does not carry a quinque.
- Book Two and Book Three remain confirmed. The prequel and Langley spin-off remain speculative. **Do not outline or draft either book now.**

---

## PART 9. FINAL INSTRUCTION

Apply these notes to `STORY-PRODUCTION-PLAN.md`. Then draft Book One in full, batch by batch, without a further approval round. Stop only for a genuine blocker. Report back spoiler-free.

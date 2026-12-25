# ONE WARFARE: The Broken Shield: Production Log

> [!CAUTION]
> **PRIVATE PRODUCTION DOCUMENTATION: NEVER PUBLISH.** Contains full spoilers. All events here are `PLANNED DEVELOPMENT` unless tagged otherwise.

## Planning decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-12-24 | Theatre is a southeastern strait held by Toren | Campaign I left Toren as the member that paid but would not serve; reversing its position gives the alliance question teeth |
| 2026-12-24 | The home side commits the central wrong | Avoids repeating Campaign I's hidden instigator |
| 2026-12-24 | All five returning principals share small responsibility | Makes them necessary to this plot instead of guests |
| 2026-12-24 | Harren dies at midpoint | Real cost to an established, liked character; no principal dies |
| 2026-12-24 | Seven principals omitted, Yuuka limited to one chapter | No ensemble cramming |

## Validation

Planning audit results are recorded in the [master plan](../one-warfare/ONE-WARFARE-MASTER-FRANCHISE-PLAN.md#19-planning-audit-record).

Manuscript checks, run on 2026-12-25:

| Check | Result |
|---|---|
| Chapters and titles | 24, in blueprint order, titles unchanged |
| Words | About 54,200 (target 48,000-54,000; 200 over) |
| Parser, speaker labels, banned characters and terms | Pass, `tests/unit/one-warfare-the-broken-shield.test.ts` |
| Companion gating and summaries | Pass, same test |
| Weekday and date pairs in the prose | Pass, script |
| Casualties | Prose equals the ledger: 46 dead, 67 wounded |
| Type check, lint, full test suite, production build | Pass |
| Independent second reader | Not done |

## Deviations from the blueprint

No ending, principal's fate or published fact changed. Where these differ from `CHAPTER_SUMMARIES.md`, **the manuscript is right**.

| # | Ch. | Manuscript | Reason |
|---|---|---|---|
| 1 | 19, 21, 22 | The raid boats launch from the Toren frigate *Ardmore*, 22 miles off the beach, not from Port Sabrin | 220 km in 53 minutes was impossible |
| 2 | 19-22 | Ferries run to "the Pans", a sheltered anchorage behind Little Ember, and the hospital ship *Sister Agnes* | A ferry could not make the long crossing twice in one night |
| 3 | 10, 13, 14 | Relief ships: *Petrel Bay, Blue Marten, Anselm Grey, Corvina*. The convoy makes nine knots and is hit fifteen miles short of Wickhaven. *Ardent* stays in port with a cracked shaft | Distances |
| 4 | 15 | Nine burn patients, seven survive | The blueprint gave no number |
| 5 | 15 | Yuuki cleaned the *Heron* recording for Yuura. Yuura gives her own name to Toren control | Links two threads |
| 6 | 18 | Nadim attends the public inquiry in a wheeled chair. The judge is Ansel, of Meren | Gives the hearing its witness |
| 7 | 12 | Article Four vote: two for, three against, Nerris abstains | The blueprint gave no count |
| 8 | 22 | Arden telephones the Chancellor from Vesper Head. Red flares are the abort signal. Major Hassan Qadir is among the nine Ilmari dead | Puts Arden beside the picture |
| 9 | 22 | Broadcast batteries die at 04:10 and ships are called by voice. Bashir pulls Edda from the sea; it is their first real meeting | Follows from the storm |
| 10 | 21, 23, 24 | Chapter 21 ends at 23:04. Talks on 10 December are at the pilot house. The caveats rule has five points. Toren's exit is announced on 8 December | Small timing changes |
| 11 | All | New minor names: Nell Costa, Lieutenant Sayid, Corporal Hobb, Master Fenwick, Ruth and Arthur Penhale, Ferrar, Meg, Petty Officer Tarrant, the eleven named dead of *Heron*, Tamir Oudeh, patrol vessel *Fourteen*, tanker *Sweet Return*, ship *Qamar* | Needed on the page |

## Future execution

1. Drafting, summaries, companion data and the test are done.
2. Published on 2026-12-25. See Publication below.
3. The ferries are *Lantern Lass, Two Sisters, Saint Brannock, Kittiwake, Grey Wether, Constant Anne, Island Pride, Ember Maid* (2,306 people). *Blue Watch* reuses *Kittiwake*.

## Publication, 2026-12-25

- Owner approval: "publish all".
- Supabase story ID `3486eb90-c2f0-4104-99e6-ec914f16543f`, `published` / `completed`: 24 chapters with summaries, 54,301 words, 1 Story Guide row.
- Uploaded as a hidden draft, compared with the local files, then made live and compared again. The other 23 stories were unchanged. Private records were not uploaded.
- Published without a full read-through by a second reader.

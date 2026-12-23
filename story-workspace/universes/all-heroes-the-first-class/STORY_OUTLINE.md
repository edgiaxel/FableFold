# ALL HEROES: THE FIRST CLASS — Pass 2 Execution Outline

> [!CAUTION]
> **STRICTLY PRIVATE PRODUCTION DOCUMENTATION — NEVER PUBLISH.**
> Authoritative Pass 2 execution outline reflecting **Approved With Notes (`R-01`–`R-12`)**. Master detailed scene plans remain in `STORY-PRODUCTION-PLAN.md` §7 (zero duplication).

---

## Locked Pass 2 Execution Decisions (`R-01`–`R-12`)
- **R-01:** Staggered protagonist introduction across Ch. 2 (8 focal threads) and Ch. 3 (4 remaining focal threads); zero roll calls.
- **R-02:** `L.A.N.G.L.E.Y.` carries **no surname**, civic registry **`AC-04`**, zero `Verica`, speaker label **`**LANGLEY:**`**.
- **R-03:** 4-year collegiate academy (`KCA`); ages 18–19 entering (Yuuna & Yuusei 1-year vocational gaps -> 19 to 20); Yuume DOB Feb 29 PT 76, **Feb 28 birthday observance** in non-leap year PT 95.
- **R-04:** Commonwealth of Aldera, Korshaven (6 wards), `PT 94–95` (`2114–2115` weekday parity).
- **R-05:** Political fiction is a central Layer 3 dramatic pillar woven through scenes and dialogue.
- **R-06:** Period-free speaker labels, zero raw HTML, zero em/en dashes or `--` in prose/JSON, validated via `parseChapterMarkdown`.
- **R-07:** Strict `ABILITY_REGISTER.md` ceilings; pros, EMS, municipal engineers, SRD, and Baselines remain decisive.
- **R-08:** Location-based `COMPANION_DATA.json` (`Korshaven Metropolitan Region` + `Korshaven Civic Academy` layers; codex categories `ability`, `institution`, `science`, `law`, `record`; strictly chapter-gated).
- **R-09:** Directory remains `story-workspace/universes/all-heroes-the-first-class/`.
- **R-10:** Romance optional/organic only; zero forced pairings.
- **R-11:** Crisis clock locked: **Ch. 20 Sat May 18 `10:00–21:58`** (Fri May 17 storm buildup context), **Ch. 21 Sat May 18 `21:58–23:55`**, **Ch. 22 Sun May 19 `00:00–08:30`**.
- **R-12:** Max 1–2 unfamiliar terms per scene, grounded immediately in physical/practical meaning; plain language thereafter.

---

## 24-Chapter Execution Index (5 Batches · Target ~80,000–100,000 Words · Midpoint ~91,500)

| Batch / Arc | Ch | File | Date (PT 94–95) | Core POV Rotation | Target Ref |
| :--- | :---: | :--- | :--- | :--- | :---: |
| **Batch 1 · Arc I** | 1 | `01-an-ordinary-extraordinary-world.md` | Sun, Sep 2, PT 94 | City slices (ordinary commuters) | ~3,400 w |
| **Batch 1 · Arc I** | 2 | `02-different-starting-lines.md` | Mon, Sep 3, PT 94 | Yuuna, Yuura, Yuume, Yuuka, Yuumi, Yuuri, Yuusei, Yuunagi | ~4,100 w |
| **Batch 1 · Arc I** | 3 | `03-admission.md` | Wed, Sep 5, PT 94 | Yuuki, Yuuko, Yuusha, Yuurei (+Solis closing) | ~4,000 w |
| **Batch 1 · Arc I** | 4 | `04-first-impressions.md` | Mon, Sep 10, PT 94 | Yuume, Yuuna, Yuuki, Yuuri, Yuuka | ~3,300 w |
| **Batch 1 · Arc I** | 5 | `05-the-institution.md` | Wed, Sep 12, PT 94 | Yuuka, Yuurei, Yuuna | ~3,100 w |
| **Batch 2 · Arc II** | 6 | `06-what-an-ability-cannot-do.md` | Mon, Sep 24, PT 94 | Yuuna, Yuura, Yuuri, Yuuki, Yuume | ~3,600 w |
| **Batch 2 · Arc II** | 7 | `07-beyond-combat.md` | Mon, Oct 8, PT 94 | Yuuka, Yuuri, Yuusei, Yuusha | ~3,700 w |
| **Batch 2 · Arc II** | 8 | `08-the-ranking-problem.md` | Mon, Oct 22, PT 94 | Yuumi, Yuume, Yuunagi | ~3,800 w |
| **Batch 2 · Arc II** | 9 | `09-unpowered.md` | Mon, Nov 5, PT 94 | Yuuko, Yuura, Yuuri, Yuusha | ~3,600 w |
| **Batch 2 · Arc II** | 10 | `10-a-different-kind-of-strength.md` | Mon, Nov 19, PT 94 | Yuuna, Yuuri, Yuuki, Yuume | ~3,500 w |
| **Batch 3 · Arc III** | 11 | `11-the-professional-world.md` | Mon, Dec 10, PT 94 | Yuumi, Yuurei, Yuuka, Yuuna | ~3,800 w |
| **Batch 3 · Arc III** | 12 | `12-the-city-has-other-problems.md` | Mon, Jan 14, PT 95 | Yuuna, Yuuka, Yuusha | ~3,700 w |
| **Batch 3 · Arc III** | 13 | `13-field-assessment.md` | Mon, Jan 28, PT 95 | Yuuko, Yuuna, Yuuki, Yuumi, Yuunagi | ~4,300 w |
| **Batch 3 · Arc III** | 14 | `14-public-expectations.md` | Mon, Feb 11, PT 95 | Yuumi, Yuume, Yuuri, Yuurei | ~3,400 w |
| **Batch 3 · Arc III** | 15 | `15-the-cost-of-intervention.md` | Mon, Feb 25, PT 95 | Yuura, Yuuri, Yuuka, Yuusei | ~4,300 w |
| **Batch 4 · Arc IV** | 16 | `16-questions-of-authority.md` | Mon, Mar 18, PT 95 | Yuuka, Yuurei, Yuuki | ~3,700 w |
| **Batch 4 · Arc IV** | 17 | `17-the-unlicensed.md` | Mon, Apr 1, PT 95 | Yuura, Yuuna, Yuuri | ~3,600 w |
| **Batch 4 · Arc IV** | 18 | `18-fault-lines.md` | Mon, Apr 15, PT 95 | Yuurei, Yuuko (+Osei/Kowal/Mina intercut) | ~4,000 w |
| **Batch 4 · Arc IV** | 19 | `19-what-we-believe.md` | Mon, Apr 29, PT 95 | Yuumi, Yuuko, Yuura, Yuunagi, Yuurei | ~4,000 w |
| **Batch 4 · Arc IV** | 20 | `20-consequences.md` | Sat, May 18, PT 95 (`10:00–21:58`) | Yuusei, Yuuki, Yuume, Yuuna (+Osei/Mina) | ~4,300 w |
| **Batch 5 · Arc V** | 21 | `21-the-line-we-cross.md` | Sat, May 18, PT 95 (`21:58–23:55`) | Breakwater, Yuuri, Yuumi, Yuuka, Yuuna (+Osei/Mina) | ~4,400 w |
| **Batch 5 · Arc V** | 22 | `22-no-perfect-victory.md` | Sun, May 19, PT 95 (`00:00–08:30`) | Yuurei, Yuuko, Yuuna, Yuume, Yuunagi, Yuusha, Yuusei | ~4,700 w |
| **Batch 5 · Arc V** | 23 | `23-after-the-incident.md` | Mon, May 27, PT 95 | Yuuka, Yuurei, Yuunagi, Yuuna | ~4,000 w |
| **Batch 5 · Arc V** | 24 | `24-the-first-year.md` | Mon, Jun 17, PT 95 | Yuume, Yuumi, Yuuri, Yuusei, Yuuna, Yuurei | ~3,200 w |

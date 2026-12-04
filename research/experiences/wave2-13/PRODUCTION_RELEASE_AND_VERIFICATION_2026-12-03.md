# Celebrate The Game — Experiences Wave 2 (13 Schools) Production Verification

**Release date:** December 3, 2026. **Database release:** Completed and independently confirmed. **Website page rendering:** Not independently confirmed because the site's pages are inaccessible via web retrieval.

## Baseline and release
- Project: `uvyojkqnuaxxellhomsp`, table `public.experiences`.
- Before: **427 active articles**, **113 covered schools**, last ID **551**.
- Added **39 unique, complete Experience articles** across **13 formerly uncovered schools**, exactly three each. Inserted **IDs 552–590**.
- After: **466 active Experience articles**, **126 schools with three or more**, **12 schools with zero**, **zero with one or two**.

## New schools
| School | School ID | Added |
|---|---:|---:|
| Florida Atlantic | 77 | 3 |
| Charlotte | 75 | 3 |
| North Texas | 80 | 3 |
| Kennesaw State | 90 | 3 |
| Liberty | 91 | 3 |
| Middle Tennessee | 93 | 3 |
| Sam Houston | 95 | 3 |
| Central Michigan | 102 | 3 |
| Eastern Michigan | 103 | 3 |
| Kent State | 104 | 3 |
| Northern Illinois | 106 | 3 |
| Nevada | 115 | 3 |
| New Mexico | 116 | 3 |

## Asset locations
- Research branch: `research/ctg-experiences-wave2-13-2026-12-03`; Vercel automatic deployment disabled specifically for this branch in `vercel.json`.
- Primary source/selection ledger: `research/experiences/wave2-13/SELECTION_AND_SOURCE_LEDGER.md`.
- 39 original Markdown drafts in school subfolders beneath `research/experiences/wave2-13/`.
- 39 complete, school-scoped JSON release records in four files `research/experiences/wave2-13/release-staging/GROUP_A.json` to `GROUP_D.json`.

## Publication safety
A single atomic PostgreSQL `BEGIN/COMMIT` transaction verified expected prior counts (427, 113, max ID 551), exact target school IDs, absence of any prior records for these schools, and no duplicate slugs. It inserted only rows for the selected schools. In-transaction postflight asserted 466 active records, 126 distinct covered schools, 39 new IDs, 39 distinct slugs, valid HTTPS sources, long-form paragraph-separated bodies, NULL image URLs, and exactly three active rows per target school. The transaction **committed**.

Independent read-only queries after the commit returned:
- **39** new rows, **13** distinct schools, **39** distinct slugs.
- **39/39** source URLs HTTPS, **39/39** with paragraph breaks, **39/39** image URL NULL.
- All **39** articles within **315–349 words**, independently recounted from the persisted descriptions.
- Every selected school has **3** active rows.
- Whole database: 138 schools total, 126 with >=3 Experiences, zero partial, twelve uncovered.

## Editorial checks and qualifications
Original warm, family-friendly prose uses direct university and athletic source anchors, preserving qualifications for historically retired traditions and older visit schedules. The group covers campus ecology, mascots, student traditions, local history, stadium entrances, cheer rituals, music and school identity rather than just win/loss records.
- Florida Atlantic burrowing owl habitat demands animal welfare.
- Charlotte’s 49ers nickname honors 1949 university permanence (not 1849 gold rush); local gold history remains relevant to Norm.
- Central Michigan uses respectful language regarding the Chippewa name and avoids cultural appropriation.
- Kent State’s laundered-color story is explicitly labeled a *legend*, not proven history.
- Eastern Michigan’s wall ceremony emphasizes only legal football contact.
- Nevada’s literary chant is described without reproducing copyrighted passages.
- New Mexico’s men’s and women’s crowd-standing customs differ and are described accurately.
- No third-party images, logos, copyrighted audio, lyrics, or mascot art were inserted.
- This was **assistant-led factual and editorial review**, not an independent blind human archival audit of every line; further fact-checking is appropriate where official source pages are outdated.

## Website QA limitation
Direct retrieval of these three URLs returned website-inaccessible tool errors:
- https://celebratethegame.org/experiences/eastern-michigan-gray-turf
- https://celebratethegame.org/experiences/kent-state-flash-egg
- https://celebratethegame.org/experiences/new-mexico-stand-until-score

Thus record publication and school coverage are independently proven in the production database, but the webpage output was not confirmed in browser. No app-code deployment was necessary for a database-only content release.

## Rollback (NOT performed)
First back up the exact new rows, verify no later editorial edits, images, or fan dependencies exist, and reconcile slugs against the staging JSON. If separately approved, deactivate only the exact IDs **552–590** within a guarded transaction. Do not remove content by school ID and do not touch the prior 427 records. Verify post-rollback totals if ever executed.

## Next
The final **12** previously uncovered schools need **36** distinct Experience articles for 138/138 school coverage. If no intervening additions, that would bring the article total to **502**.

**Cheer for your team. Respect your opponent. Celebrate the game.**

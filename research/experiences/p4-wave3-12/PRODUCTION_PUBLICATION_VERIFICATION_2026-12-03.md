# Celebrate The Game — Power Four Wave 3 Production Release

**Date:** December 3, 2026  
**Founder instruction:** "Wonderful. No proceed with these other schools." Interpreted with the preceding discussion as proceeding with the twelve researched schools.  
**Result:** 36 text-only Experiences published across twelve previously uncovered ACC and Big Ten schools, three each.

## Released schools and exact rows

| School | ID | New Experience IDs |
|---|---:|---|
| Duke | 3 | 353–355 |
| Louisville | 6 | 356–358 |
| Miami | 7 | 359–361 |
| NC State | 8 | 362–364 |
| Pittsburgh | 11 | 365–367 |
| Virginia | 13 | 368–370 |
| Indiana | 17 | 371–373 |
| Michigan State | 21 | 374–376 |
| Minnesota | 22 | 377–379 |
| Purdue | 28 | 380–382 |
| UCLA | 30 | 383–385 |
| Washington | 33 | 386–388 |

**Production Supabase project:** `uvyojkqnuaxxellhomsp`, table `public.experiences`.

## Source research and quality

- All 36 original research manuscripts were read programmatically from this branch, verified **300–500 words** each and at least **four distinct story paragraphs**, and staged in twelve school-scoped JSON files plus three SQL fragments in `release-staging/`.
- Each production card has a purpose-written, complete-sentence teaser; neither card nor article includes authoring dates, word count, approval notes or source audit headings.
- Material records checked with official university sources include Duke student camping and nickname, NC State 1981 mascot wedding, Minnesota's divergent Ski-U-Mah origin accounts, Purdue's official train, UCLA's Victory Bell and Eight-Clap, Michigan State's Sparty statues and mascot, Washington's 1981 Wave claim, Indiana's Hep's Rock chronology, Virginia's school song and NC State's Belltower.
- Three source/copy corrections were committed: NC State mascot wedding was **at halftime**, Louisville's name misspelling, and Washington's original 2003 athletic media guide for its Wave account.
- **Limit:** this was a substantive source check by the same assistant that drafted the stories, **not** an independent human or exhaustive claim-by-claim archival audit. Particularly ambiguous claims remain attributed or qualified, including Minnesota's oral Ski-U-Mah etymology and the disputed origin of the Wave. More archival corroboration and future source corrections remain appropriate.
- No unlicensed university photographs, mascot artwork, music recordings, lyrics, video, or other protected visual material included.

## Transaction and validation

- Preflight production database: **228** Experiences, max ID **352**, identity sequence **352**, zero existing records for twelve targeted school IDs.
- SQL was assembled from **36** validated rows in three staging fragments. Executed **one guarded BEGIN/COMMIT transaction** with asserts on prior max/sequence and target-school emptiness.
- Transaction verified precisely **36 new rows** IDs **353–388**, 36 unique slugs, twelve school IDs, three per school, `active_flag=true`, `image_url IS NULL`, HTTPS school source URLs present, and actual paragraph boundaries in `full_description`.
- Existing Experience entries left unchanged.
- Independent post-insert SELECT: **138 schools total, 59 covered, 79 uncovered, 264 active Experiences**, 36 new records active with null images; sequence reached **388**.

## Production UI verification

- Production code was already merged into `main`; no code changes or new Vercel build required for this text-only database release.
- Vercel production deployment `dpl_3cQRAxixt7qJjCiZvBULRwdB6Ngb`, matching previously merged paragraph fix `7a056f39e20f44140e5893d37c75edde65671737`, remained **READY**.
- All **12** production school pages returned HTTP **200** and displayed precisely **three links** to the new school-specific Experiences.
- A representative article for **each of the twelve schools** returned HTTP **200**, rendered **6–8 actual paragraph elements**, and contained **no** leaked date/word-count/editorial notes in the article body.
- Sample URLs:
  - https://celebratethegame.org/experiences/duke-krzyzewskiville
  - https://celebratethegame.org/experiences/north-carolina-state-mr-and-ms-wuf
  - https://celebratethegame.org/experiences/minnesota-ski-u-mah
  - https://celebratethegame.org/experiences/purdue-boilermaker-special
  - https://celebratethegame.org/experiences/washington-the-wave

## Rollback — NOT executed

If a rollback is explicitly authorized, first back up the affected records and check whether new user or other references were attached to any stories since publication. Verify all exact Experience ID and slug pairs against staged JSON files. Then deactivate or delete only IDs **353–388** in a transaction. **Never delete all records by school ID** because subsequent stories might have been added.

## Status and next wave

Wave 3 **published and verified at the database and HTML level**. Automated check is not a manual human inspection of every article at all screen sizes. With 59 covered schools, **ten Power Four schools** remain uncovered; other uncovered schools are G6/independents. Detailed school selection can be prepared for the final P4 group.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.

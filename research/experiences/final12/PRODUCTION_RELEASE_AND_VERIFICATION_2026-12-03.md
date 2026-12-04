# Celebrate The Game — Final 12-School Experiences Release and 138-School Coverage Verification

**Released:** December 3, 2026  
**Status:** Production database release completed and independently verified. Live rendered website page QA remains unverified because web retrieval returned an accessibility error.

## Milestone achieved

The production database contains **502 active Experiences across all 138 schools**. A fresh, independent grouped verification query after publication returned:

- Total schools: **138**
- Schools with **3 or more** active Experiences: **138**
- Schools with **1 or 2** active Experiences: **0**
- Schools with **zero** active Experiences: **0**
- Minimum active Experiences on any school: **3**
- Maximum active Experiences on any school: **6**

## Final release details

- Database project: `uvyojkqnuaxxellhomsp`; table `public.experiences`.
- Prior guarded baseline: **466** active articles, **126** covered schools, max experience ID **590**.
- All 12 target school IDs had zero prior records before insert.
- Published exactly **36** original articles, three per school, using atomic SQL transaction with `BEGIN`, preflight exceptions, INSERT, postflight exceptions, `COMMIT`.
- New article IDs: **591–626**.
- Independent read-only query confirmed 36 new records assigned to 12 schools, 36 distinct slugs, all 36 with HTTPS source URLs, proper paragraph breaks, and image URL NULL.
- Word count range from persisted database: **300–340 words**.
- No preexisting Experiences were overwritten; prior 466 active rows remain.
- No new licensed photos, songs, lyrics, recorded audio, logos or third-party artwork was used.

| School | School ID | Added |
|---|---:|---:|
| Arkansas State | 129 | 3 |
| Georgia State | 125 | 3 |
| Missouri State | 138 | 3 |
| North Dakota State | 136 | 3 |
| Old Dominion | 128 | 3 |
| Sacramento State | 137 | 3 |
| San José State | 118 | 3 |
| Akron | 98 | 3 |
| Louisiana–Monroe | 135 | 3 |
| UMass Amherst | 73 | 3 |
| South Alabama | 131 | 3 |
| Southern Miss | 132 | 3 |

## Branch and research assets

- Branch: `research/ctg-experiences-final12-2026-12-03`.
- The branch is explicitly suppressed from Vercel auto-deploy in `vercel.json`. No application-code production release was required: records were inserted into existing schema.
- Original sourced drafts: `research/experiences/final12/<school>/<slug>.md`.
- Final publication data: `research/experiences/final12/release-staging/GROUP_A.json`, `GROUP_B.json`, `GROUP_C.json`.

## Editorial notes and outstanding verification

This release uses assistant-written, original, family-friendly stories grounded in university/athletics sources. Historical qualifiers distinguish past schedules and retired traditions from verified 2026 events. For example:
- Missouri State 2026 Bear Walk uses two different routes.
- Arkansas State's Howl motorcycle entrance is documented in a 2025 game guide; avoid promising identical future presentation.
- San José State's Charge is a managed student-access event, not permission for unsanctioned field entry.
- Akron's Zips nickname originated in Zippers overshoes.
- UMass changed away from a former Native-themed nickname in response to concerns.
- South Alabama's early Jaguar Prowl at Ladd-Peebles Stadium is not represented as a current route at Hancock Whitney Stadium.
- ULM's alma mater is described without quoting lyrics.
- Southern Miss's documented historical painting and fountain traditions are not guaranteed at all 2026 games.
- NDSU special paid mascot and Stampede March experiences are distinguished from the public welcome.

**Editorial limitation:** Structural checks and assistant-led historical scrutiny were performed, but the batch has **not** received an independent human blind archival fact audit. A further source-by-source factual review is encouraged before asserting archival perfection.

**Web rendering limitation:** Attempts to open `https://celebratethegame.org/experiences/arkansas-state-howl-on-wheels` and `https://celebratethegame.org/experiences/southern-mississippi-eagle-walk` from the available web retrieval returned inaccessible-site errors. Publication is verified in the **production database**, but rendered page QA and visual display of 12 school profiles have **not** been independently confirmed in a browser.

## Rollback procedure — NOT executed

If a release defect is found, do not delete by school ID. First back up the exact records and check later edits/dependencies. Using the final JSON staging manifest, verify expected titles, slugs and school IDs. Only if authorized, deactivate precisely IDs **591–626** in a guarded transaction after checking they have not changed. Verify coverage after any rollback; do not touch 1–590.

## End state

**138 / 138 schools, at least 3 Experiences each, 502 Experiences in all.**

**Cheer for your team. Respect your opponent. Celebrate the game.**

# Celebrate The Game — 13-School Experiences Wave Production Release

**Date:** December 3, 2026  
**Database status:** COMMITTED and independently verified.  
**Website rendering status:** Not independently accessible through available website retrieval; manual/browser QA outstanding.

## Scope and baseline

- Production project: `uvyojkqnuaxxellhomsp`, table `public.experiences`
- Before release: **388** active Experiences covering **100** schools; max Experience ID **512**
- 13 newly covered schools had **zero prior Experience records** in read-only preflight
- Published **39 original 300–500-word experiences**, 3 per target school
- New Experience IDs: **513–551**
- After release: **427** active Experiences; **113** schools with **three or more** Experiences; **25** schools uncovered, **0** partially covered schools

## The thirteen schools

| School | ID | Added |
|---|---:|---:|
| San Diego State | 117 | 3 |
| Texas State | 133 | 3 |
| Temple | 83 | 3 |
| UTSA | 87 | 3 |
| Tulsa | 85 | 3 |
| Florida International | 88 | 3 |
| Jacksonville State | 89 | 3 |
| Louisiana Tech | 92 | 3 |
| Ball State | 99 | 3 |
| Miami (Ohio) | 105 | 3 |
| UNLV | 119 | 3 |
| Wyoming | 121 | 3 |
| UConn | 72 | 3 |

## Research assets

- Research branch: `research/ctg-experiences-wave-next13-2026-12-03`, Vercel branch auto deployment disabled in `vercel.json`.
- Source register: `research/experiences/wave-next13/SELECTION_SOURCE_LEDGER.md`.
- 39 complete markdown article drafts organized into school folders.
- Four release staging files in `research/experiences/wave-next13/release-staging/GROUP_A.json` through `GROUP_D.json`.
- Sources primarily official university/athletics histories and 2026 game-day guides.
- No unlicensed photos, logos, mascot art, lyrics, or recordings attached. Every new `image_url` is NULL.
- Historical narratives distinguish past from current customs, especially Jacksonville State's retired Elite Letterman's Club, older Miami hockey guide details, live animal appearance schedules, and evolving game-day logistics.

## Transaction safety

A single PostgreSQL `BEGIN/COMMIT` transaction checked the expected prior counts, maximum record ID, 13 exact target school IDs, complete absence of pre-existing target school records, and no colliding article slugs. After inserting 39 rows, SQL asserted exactly 427 active records and 113 covered schools, 39 new records and 39 unique slugs, HTTPS URLs, NULL media, paragraph breaks, and exactly three active records per new school. It committed successfully.

The follow-up independent read-only audit confirmed:

- 39 new articles, 13 distinct school IDs, 39 unique slugs
- All **39/39** have HTTPS source links, proper paragraph breaks, and NULL image URLs
- Word counts: **305–351 words** across all 39 articles
- Each of the 13 new schools has exactly 3 active articles
- Database-wide: **138 schools**, **113 with 3+**, **0 with 1–2**, **25 with zero**

## Editorial limitations

Drafts have been checked against first-party anchors and assistant-led structural and factual review. This is **not an independent human blind archival audit** of every sentence, and archival caveats should be retained. The selection intentionally includes mascots, regional identity, music, student sections, pregame rituals, and unique historical traditions without implying a ritual continues where it has ended.

## Live website verification limitation

Attempted the following URLs through web retrieval; site access produced an inaccessible-site/tool error, so the rendered pages were **not** independently verified:

- https://celebratethegame.org/experiences/texas-state-victory-star
- https://celebratethegame.org/experiences/jacksonville-state-elite-lettermen
- https://celebratethegame.org/experiences/uconn-jonathan-husky

Because the existing Next.js experience renderer already reads database-backed active records, a code deployment was not required for this data-only insertion. Nonetheless, claim database success only; do not claim manual device/page QA.

## Rollback plan (NOT executed)

Before rollback, back up target rows and confirm no later user changes or dependencies. Compare exact IDs/slugs/assignment against staged JSON. If expressly authorized, deactivate only exact new IDs **513–551** in a guarded transaction. Never bulk deactivate by school ID or touch prior IDs 1–512. Re-run covered-school and page checks afterward.

## Future milestones

Wave two: 13 more schools -> 126/138, 466 Experiences if no other additions. Final wave: 12 remaining schools -> 138/138, 502 Experiences.

**Cheer for your team. Respect your opponent. Celebrate the game.**

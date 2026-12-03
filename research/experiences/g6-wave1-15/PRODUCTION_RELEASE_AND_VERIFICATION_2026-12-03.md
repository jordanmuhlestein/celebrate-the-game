# CTG Experiences — First Non-Power-Four Wave Production Release

**Publication date:** December 3, 2026. **User instruction:** After the Power Four finish, proceed with the next group of 15 G6/independent schools. **Result: 45 published original Experiences across 15 previously uncovered schools.**

## Published school IDs and record IDs

| School | School ID | Experience IDs |
|---|---:|---|
| Oregon State | 70 | 419–421 |
| Washington State | 71 | 422–424 |
| Fresno State | 113 | 425–427 |
| Colorado State | 112 | 428–430 |
| Utah State | 120 | 431–433 |
| Hawaiʻi | 114 | 434–436 |
| Air Force | 110 | 437–439 |
| Army | 74 | 440–442 |
| Navy | 79 | 443–445 |
| Notre Dame | 10 | 446–448 |
| Memphis | 78 | 449–451 |
| Tulane | 84 | 452–454 |
| Toledo | 108 | 455–457 |
| Marshall | 127 | 458–460 |
| James Madison | 126 | 461–463 |

## Research and quality gates

- Research branch: `research/ctg-experiences-g6-wave1-15-2026-12-03`, **Vercel automatic deployment disabled** in branch-specific `vercel.json`.
- [Source/topic register](SELECTION_AND_SOURCE_LEDGER.md): 15 schools and 45 official university/athletics/archival source anchors. Each original article stored as `{school}/{slug}_RESEARCH_DRAFT.md`.
- [Editorial source audit and caveats](EDITORIAL_SOURCE_AUDIT_2026-12-03.md): specific corrections for JMU streamers (2004) and Utah State's Scotsman (1918 Ebenezer J. Kirkham, older borrowed forms), plus Memphis live-tiger discontinuation in 2020, Hawaiʻi cultural context, service academy animal care and respectful rivalry, Oregon State Miley singalong documentation limits.
- All 45 articles are **300–500 prose words** with 5+ distinct paragraphs. 15 school-scoped JSON release-staging files include 45 complete-sentence card teasers and HTTPS university source links, plus no media assets. Three SQL fragments (`GROUP_A.sql`, `GROUP_B.sql`, `GROUP_C.sql`) contain 15 rows each.
- This was a substantial source-oriented assistant self-review, **not an independent human blind audit or complete period-archival certification of every sentence**. Qualifications are retained for future traceable revisions.
- No copyrighted audio, song lyrics, videos, photos, school mascots' artworks or logos were embedded.

## Production transaction

- Production Supabase project `uvyojkqnuaxxellhomsp`, table `public.experiences`.
- Preflight: 294 existing rows, max Experience ID **418**, identity sequence at **418**, and zero Experience records for the fifteen targeted school IDs.
- Executed **one atomic PostgreSQL BEGIN/COMMIT** with asserts for expected prior ID/identity sequence, absence of any target school rows and precisely 45 unique new slugs.
- Post-insert checks inside transaction asserted **exactly 45 new records (419–463)**, exactly 15 school IDs, exactly 3 per school, all `active_flag=true`, all source URLs and nontrivial teasers present, all `image_url IS NULL`, all long-form bodies separated by actual paragraph breaks.
- Transaction **committed successfully**. Existing Experience rows and school data unchanged.

## Post-release totals (independent database query)

- **138** total CTG schools
- **84** schools with active Experiences
- **54** without active Experiences
- **339** active Experience entries
- **45/45** new rows active and image-free
- Identity sequence value **463**

## Live website QA

- Site remains on READY production Vercel deployment `dpl_3cQRAxixt7qJjCiZvBULRwdB6Ngb`, originally created from paragraph-safe merged commit `7a056f39e20f44140e5893d37c75edde65671737`. The data release did not require an application code change or an additional deployment.
- All **15** school profile pages returned **HTTP 200** with exactly three links to newly published Experiences.
- One article per school (**15/15**) returned **HTTP 200** with 6–7 separate paragraph elements and **zero** leaked research headers, dates or word counts in the body.
- Representative URLs:
  - https://celebratethegame.org/experiences/washington-state-ol-crimson
  - https://celebratethegame.org/experiences/colorado-state-painting-the-a
  - https://celebratethegame.org/experiences/fresno-state-green-v
  - https://celebratethegame.org/experiences/utah-state-scotsman
  - https://celebratethegame.org/experiences/hawaii-rainbow-wahine
  - https://celebratethegame.org/experiences/army-army-mules
  - https://celebratethegame.org/experiences/navy-bill-the-goat
  - https://celebratethegame.org/experiences/notre-dame-trumpets-under-the-dome
  - https://celebratethegame.org/experiences/memphis-tom-the-tiger-legacy
  - https://celebratethegame.org/experiences/toledo-rocky-the-rocket
  - https://celebratethegame.org/experiences/marshall-memorial-fountain
  - https://celebratethegame.org/experiences/james-madison-purple-streamers

## Rollback scope (NOT executed)

Before rollback, back up all targeted records and confirm no later dependent user content or images were added. Verify each exact ID/slug against `release-staging/*.json`. Deactivate or delete only the explicitly authorized **IDs 419–463**, inside a guarded transaction. Never remove all entries by school ID, as later content could have been added. No rollback was performed.

## Remaining work

- Keep improving archival verification, particularly Native Hawaiian contextual wording, Oregon State Miley singalong song/origin attribution, service-academy schedules and the JMU streamer history.
- Automated production HTML tests and prior renderer checks do not constitute manual visual inspection of every one of the 45 pages on every device.
- **54** schools still lack Experiences. Continue G6/independent batches with the same 300–500-word storytelling, source-based source/audit, read-only previews where needed and no unlicensed media.

**Cheer for your team. Respect your opponent. Celebrate the game.**

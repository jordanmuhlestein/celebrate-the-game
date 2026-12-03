# CTG Experiences — Final Power Four Ten-School Production Release

**Published December 3, 2026.** Founder: “Wonderful. Next!” continuing the preceding ten-school finish plan. Thirty original Experience stories across the last ten uncovered Power Four schools.

## Release and rows

| School | School ID | New Experience IDs |
|---|---:|---|
| Boston College | 1 | 389–391 |
| California | 66 | 392–394 |
| SMU | 67 | 395–397 |
| Stanford | 68 | 398–400 |
| Syracuse | 12 | 401–403 |
| Wake Forest | 15 | 404–406 |
| Illinois | 16 | 407–409 |
| Maryland | 19 | 410–412 |
| Northwestern | 24 | 413–415 |
| Rutgers | 29 | 416–418 |

## Source research and editorial standards

- Thirty original 300–500-word manuscripts, with 6–8 paragraphs, were committed under `research/experiences/p4-final10/{school}/` on the deployment-suppressed branch `research/ctg-experiences-p4-final10-2026-12-03`.
- The school/subject/source selection is in [SELECTION_AND_SOURCE_REGISTER.md](SELECTION_AND_SOURCE_REGISTER.md), and the factual-review limitations and historic corrections are in [EDITORIAL_SOURCE_REVIEW_2026-12-03.md](EDITORIAL_SOURCE_REVIEW_2026-12-03.md).
- All 30 story bodies and complete-sentence card teasers mechanically passed review for length, paragraph breaks, unique source URLs and absence of writing-process headers. All use official university or athletics history. No copyrighted lyrics, audio, photography, mascot graphics, or logos were copied.
- **Independent-review limitation:** source checks were completed by the writing assistant. These are not independently human-audited or exhaustively claim-certified; the archived evidence qualifications require continuing editorial attention.
- Special accuracy points: BC 2011 remembrance versus 2014 red-bandanna uniform, the 1923 bird actually being a hawk, Peruna 1932 pep rally versus football game accounts, Stanford's Native students and 1972 mascot retirement, Illinois' retired Chief symbol distinct from the Three-in-One, 1869 Rutgers rules unlike present football, and different university accounts of 1825/1826 bell donation.

## Guarded production transaction

- Production Supabase project: `uvyojkqnuaxxellhomsp`; table: `public.experiences`.
- Preflight: 264 rows, max Experience ID **388**, sequence **388**, no existing rows for any of the ten target schools.
- Ten `release-staging/{school}.json` files generated, with individual clean card descriptions and original narrative only; two SQL fragments `GROUP_A.sql` and `GROUP_B.sql`, 15 rows each.
- Executed **one** guarded `BEGIN/COMMIT` transaction. Verified unchanged max/sequence, no pre-existing school rows, exactly 30 new records, 30 unique slugs, ten unique school IDs, three per school, each active, image-free, HTTPS source URL and paragraph-separated article body.
- Transaction committed and produced ID range **389–418**. Existing Experience records untouched.

## Coverage verification

Read-only production SQL confirmed:

- **138** total schools
- **69** schools with an active Experience
- **69** schools without an active Experience
- **294** active Experience articles
- **Zero** missing Experience coverage among schools with Power Four conference IDs 1–4
- 30/30 new records active, image-free; sequence at 418

## Live page verification

- Existing Vercel production deployment `dpl_3cQRAxixt7qJjCiZvBULRwdB6Ngb` is READY, using commit `7a056f39e20f44140e5893d37c75edde65671737` with paragraph-safe Experience rendering.
- All ten school profile URLs returned HTTP **200** with exactly three proper new Experience links.
- Representative story URLs from **every school** returned HTTP **200**, rendered 6–8 separate story paragraph elements, and showed no draft dates, word-counts or audit notes in article prose.
- Verified representative examples:
  - https://celebratethegame.org/experiences/boston-college-red-bandanna-game
  - https://celebratethegame.org/experiences/cal-card-stunts
  - https://celebratethegame.org/experiences/smu-peruna
  - https://celebratethegame.org/experiences/stanford-stanford-tree
  - https://celebratethegame.org/experiences/syracuse-number-44
  - https://celebratethegame.org/experiences/wake-forest-demon-deacon
  - https://celebratethegame.org/experiences/illinois-three-in-one
  - https://celebratethegame.org/experiences/maryland-flash-mob
  - https://celebratethegame.org/experiences/northwestern-purple-clock
  - https://celebratethegame.org/experiences/rutgers-first-game

## Exact rollback scope (not executed)

Back up affected rows and check new dependencies before any rollback; verify all experience ID and slug pairs from staged JSON. Deactivate/delete only records **389–418**, in a guarded transaction, and never delete by school ID (which could remove other later stories). No deletion or rollback was performed.

## Remaining limitations and next batch

- Automated database, HTML and prior presentation testing does not substitute for manual viewing of all 30 live articles on phones and desktops.
- Continue historical review for disputed origins; fix any substantiated issue with a targeted update rather than removing entire school coverage.
- All Power Four schools in this CTG database now have at least one Experience. Continue remaining 69 G6/other schools with the same standards.

**Cheer for your team. Respect your opponent. Celebrate the game.**

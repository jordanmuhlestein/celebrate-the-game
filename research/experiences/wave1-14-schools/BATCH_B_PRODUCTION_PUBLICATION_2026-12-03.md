# Batch B — Production publication record

**Date:** December 3, 2026  
**Scope:** 21 CTG Experience research stories for Penn State, Iowa, Wisconsin, Clemson, Virginia Tech, Boise State and Appalachian State, three per school.  
**Founder authorization:** “OK. do the next steps. Let's get this published this morning.”  
**Status:** **21 records inserted and verified in production Supabase.** Long-form presentation improvement is **not merged** due GitHub branch-protection checks. The public site reads these rows dynamically, but a direct HTTP/browser rendering check was not available to the publishing assistant.

## Production transaction and audit

- Inserted **21 new** rows in `public.experiences` by a single checked transaction; primary IDs **301–321** assigned automatically using the table's `GENERATED ALWAYS` identity column.
- Every new `experience_slug` was unique, every referenced `schools.SchoolID` was checked in production before insertion, and no rows existed for these seven schools beforehand.
- The first attempt was rejected by database identity-column rules **without committing any rows**. Corrected by omitting `experience_id` in the successful insert and letting PostgreSQL assign IDs automatically.
- The successful transaction checked the maximum prior ID and sequence value (both 300), checked for slug/ID collisions, inserted the rows, and asserted **exactly 21** inserted rows before committing.
- Post-transaction production read confirmed **three active stories per school**, zero new image URLs, source URL for each story, and ID/slug/title mappings.
- No migrations, RLS policy changes, deletions, updates to existing experiences, image uploads, or service-credential exposure occurred.

| School | School ID | New Experience IDs |
|---|---:|---|
| Penn State | 27 | 301–303 |
| Iowa | 18 | 304–306 |
| Wisconsin | 32 | 307–309 |
| Clemson | 2 | 310–312 |
| Virginia Tech | 14 | 313–315 |
| Boise State | 111 | 316–318 |
| Appalachian State | 122 | 319–321 |

**Published copy archive:** [Seven school payloads](release-payloads/) in `release-payloads/{school}.json`. These archive the exact prepared article text and metadata used for the insertion. Corresponding original research articles, audits, and approved representative stories remain preserved in each school's folder.

## Presentation issue and protected branch

- [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40) provides a minimal, two-file improvement rendering newline-separated production stories in separate paragraphs, without changing existing BYU photo pilots.
- The final PR #40 commit **passed GitHub Actions two-job validation** (lint/types/regression and fixture preview isolation), and **Vercel preview built READY**, after correcting an initial TypeScript error.
- **Attempted protected-branch merge was blocked by GitHub HTTP 405**: “Repository rule violations found — 2 of 4 required status checks are expected.” The assistant did **not** bypass protection. PR #40 remains unmerged; production UI remains its previous one-paragraph presentation for database-backed Experience stories.
- This task does not authorize disabling branch protection. The repository owner should inspect main ruleset's required status checks and reconcile obsolete names or missing check producers before PR #40 can merge.
- No screenshot-based mobile/desktop visual QA or public-page HTTP verification was completed. Avoid claiming a fully polished visual release yet.

## Publication URLs for spot checks

- https://celebratethegame.org/experiences/iowa-kinnick-wave
- https://celebratethegame.org/experiences/wisconsin-bucky-badger
- https://celebratethegame.org/experiences/appalachian-state-yosef
- https://celebratethegame.org/experiences/penn-state-nittany-lion-shrine
- https://celebratethegame.org/schools/clemson
- https://celebratethegame.org/schools/virginia-tech

## Safe rollback plan (NOT executed)

Do not remove any production rows without explicit authorization and a fresh verification of row identity/content. In the event a rollback is required, validate all 21 slug/ID pairs against the archived payloads, inspect dependent `experience_photos` and other references, back up any changed data, and then use a single transaction to remove **only the exact verified release records**. Do not delete by school ID (it could remove unrelated or subsequently created content).

## Follow-up gates

1. Reconcile required GitHub branch checks and merge PR #40 through the normal protected flow; verify Vercel production READY.
2. Visit several released Experience URLs at mobile and desktop sizes, verifying real paragraph breaks, card links, brand palette and source/visit links.
3. Continue deeper archival checks and respond to corrections; do not assume university histories automatically reproduce period records.
4. Improve photos only when permission/documented licensing exists. Existing BYU photo pilot remains untouched.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.

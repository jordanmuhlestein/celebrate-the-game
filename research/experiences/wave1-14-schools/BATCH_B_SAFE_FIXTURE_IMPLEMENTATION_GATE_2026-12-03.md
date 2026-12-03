# Batch B — safe fixture implementation gate

**Prepared:** December 3, 2026. **Authority:** Founder approved eight representative articles' editorial direction and progression to next steps, **not production publishing**. All deployment and production data gates remain closed.

## Confirmed current implementation

- Existing [draft PR #37](https://github.com/jordanmuhlestein/celebrate-the-game/pull/37) contains a fixture-backed Experience path using `lib/experiences/experiencePilots.ts`, per-school modules such as `southCarolinaPilots.ts`, and `lib/preview/fixtures.ts` with matching `SchoolID`, `SchoolSlug` and Experience rows.
- `getExperiencePilot(schoolSlug, experienceSlug, fixtureMode)` resolves the approved BYU pilot regardless of fixture mode, while South Carolina, Tennessee, Texas and Vanderbilt are gated behind `fixtureMode`.
- `scripts/test-preview-fixtures.cjs` includes regression tests for Vercel preview/fixture isolation, production mode credentials, fail-closed Supabase mutations, BYU pilot continuity, and published SEC fixture-only routes. It loads pilot modules through a bespoke CommonJS TypeScript transpiler, **which must be updated** if new import files are added.
- The 21 metadata/ID/slug candidates are listed in [fixture handoff manifest](BATCH_B_FIXTURE_HANDOFF_MANIFEST_2026-12-03.json). These are **proposals**, not production DB rows or final slugs.

## Safe implementation design for next coding checkpoint

1. Verify seven school IDs and actual canonical `SchoolSlug` values against existing read-only `schools` fixtures and `main`'s live schema. Current research inventory suggests **Penn State 27, Iowa 18, Wisconsin 32, Clemson 2, Virginia Tech 14, Boise State 111, Appalachian State 122**; do not treat the list alone as proof all canonical slugs match.
2. Create per-school typed `Record<string, EditorialExperience>` modules using **the final source manuscript body only**, not research notes or metadata, with clear story chapters, no images and accurate `sources` records including actual primary title, URL, supported claim and checked access date.
3. Import and register those modules in `experiencePilots.ts`, **strictly under `fixtureMode`**. Do not change BYU pilot behavior or source permissions.
4. Add exactly three matching Experience fixture rows per school to the read-only `lib/preview/fixtures.ts` source. The source of truth for proposed slugs is the manifest, but reconcile actual IDs and slug conventions first.
5. Update the bespoke test `loadTypeScript` import map in `scripts/test-preview-fixtures.cjs` for each added per-school pilot module. Ensure the test fails closed when `fixtureMode=false`.
6. Run tests, TypeScript type check, ESLint, clean build using sanitized fixture-only env variables, Git diff checks, and targeted mobile plus desktop visual review. Test 21 exact article routes, 7 school discovery-card sections, source links, no blank hero and no unexpected BYU/SEC regression.
7. Check GitHub branch rules and actual Vercel suppression. Do not bypass preview DB isolation; deployment on the research branch stays suppressed until preview review is *separately* authorized and safety checks complete.
8. **Stop before production publication**. No live Supabase insert/update, schema migration, merged PR, production deployment, or unlicensed image/music/logo inclusion.

## Completion criteria

- 21 unique working **preview-only** story routes and all school discovery cards, each linking to the exact intended story and source claims.
- Regression tests prove isolation and fail-closed behavior. Photo-free presentation works at 375px mobile and desktop width, and existing BYU gallery works.
- Source review and founder-approved editorial direction are visible as **separate** controls from publication readiness; never mark as live.
- Archive remaining historical disputes, route logistics and photo permissions in source ledgers.
- Founder sees a safe reviewable fixture and may then explicitly authorize a publication release.

## Status as of preparation

**Research and handoff complete. No runnable Batch B fixture code generated yet and no tests executed for Batch B.** This document is an actionable implementation specification, not a claim that implementation/deployment occurred.

# Respectful Fan Pledge — development-only build

## Safety
- PR #89 remains a draft, and no route is published on the production site.
- The exact approved 40-word pledge remains unchanged.
- All pledge RPCs are callable by the Supabase service role only. No client credentials are sent to the browser.
- The database is **Celebrate The Game - Development**, ref `wkgyajmdxygnbfwxdgrz`, not production ref `uvyojkqnuaxxellhomsp`.
- A production Vercel environment or fixture preview cannot enable writes.
- Existing read-only fixture previews continue to render the pledge as a non-recording demo.

## Explicit opt-in for development-only local integration tests
Supply these server-side values privately in a development environment, never the browser or Git:
- `CTG_PLEDGE_DEV_WRITES_ENABLED=1`
- `CTG_PLEDGE_DEV_SUPABASE_URL=https://wkgyajmdxygnbfwxdgrz.supabase.co`
- `CTG_PLEDGE_DEV_SERVICE_ROLE_KEY` — development project service-role secret
- `CTG_PLEDGE_DEV_HASH_SECRET` — separate random secret (at least 32 characters)

Do not set them for Production. Never use `NEXT_PUBLIC_` for these secrets. No other key or project URL will be accepted.

## Recording and counting
POST /api/pledge creates a secure, HTTP-only, SameSite=Lax browser receipt if none exists. Its HMAC is stored; the raw receipt is not stored. Duplicate calls using that cookie do not add another affirmation. A transient hourly HMAC of the connection address is used for soft rate limiting (ten attempts per source per hour); address itself is never stored. These controls reduce duplicates and spam but do not verify unique people; reports say **online pledges recorded**, not verified unique participants.

GET /api/pledge returns a count only when development recording is enabled. No public user can fetch individual pledges. Team selections are optional and come after successful affirmation, with up to twelve distinct valid school slugs checked against the read-only directory.

## Remaining before release
- Complete current-commit CI and an automated browser print/a11y check. The development HTTP integration and desktop/mobile visual interaction tests have passed as noted below. Fixture CI on an earlier commit verified endpoints return 503 without writing.
- Test live dev endpoints with private development credentials, then remove synthetic test records before any publication.
- The optional printable keepsake at `/pledge/print` is in draft (no personal information); review its typography and printing before launch. A downloadable social image card is not yet implemented; review that separately.
- Add a production-specific, separately reviewed backend only after explicit owner authorization.
- Development recording now removes rate-limit hashes older than 48 hours on the next pledge submission. **Low-traffic caveat:** cleanup is opportunistic, not scheduled; dormant databases retain expired buckets until another submission. Review whether a scheduled cleanup is warranted when real traffic exists.

## Cleanup verification (development, December 7, 2026)
The `public.ctg_pledge_record_dev` database function now prunes old `ctg_pledge.rate_windows` rows (48-hour cutoff) inside the existing transaction. A rolled-back transaction verified old-bucket removal, ordinary recording and duplicate protection. Anonymous function execution remains blocked, and zero test pledges were retained. This change was made only in development; a separately reviewed production migration would be required later.

## Isolated live HTTP integration test (executed December 7, 2026)

We deliberately **do not** add development credentials to Vercel Preview: CTG's `next.config.ts` deliberately turns every Vercel Preview build into a no-database fixture build. The existing public Vercel project's no-preview deployment policy remains intact. No extra paid Vercel project is needed.

For a trusted local checkout of this draft branch, privately set the four `CTG_PLEDGE_DEV_*` server-side values described above. Do not paste any secrets into a chat, commit them to GitHub, or upload a local `.env` file. In local development only, the optional school selector uses CTG's **representative fixture directory** because the development Supabase project does not contain the full `public.schools` table. This is a test substitute, not the final school directory for production.

With Node.js 22+ and dependencies installed, create a **local-only** `.env.pledge.local` file containing the four named variables. CTG's `.gitignore` already excludes `.env*`. Verify it contains only development credentials; do not add or paste production values. Run:

```bash
node --env-file=.env.pledge.local scripts/check-pledge-development-http.mjs
```

Delete the local file when finished or keep it only in a trusted, unshared development directory. Never place the secrets in a GitHub issue, PR, CI log, or chat.

The script starts a local-only development server, creates one synthetic pledge, checks successful and duplicate HTTP submission, 403 for missing/forged Origin, the HTTP-only receipt cookie, accurate counter, duplicate team selections, rejection of an unknown school, and replacement of favorites. It then invokes `public.ctg_pledge_cleanup_test_dev` with the server-only development key to delete the exact synthetic pledge and rate windows. The cleanup RPC is restricted to `service_role`, not browser callers, and is **development-only**. In case the test aborts before receiving a receipt, confirm the development database is clean; never carry its cleanup RPC into production.

**Executed successfully with real development-only credentials on December 7, 2026.** All HTTP assertions passed, and the script reported synthetic-receipt cleanup. Separate desktop and mobile browser pledges were also successfully recorded and independently cleaned up. The development database was then checked: 0 affirmations, 0 favorite-school rows, and 0 rate-window rows. The fixture smoke test passed in CI on an earlier commit; the latest changes have not yet generated a verified CI run.

## Subsequent accessibility, print, and permissions checks (December 7, 2026)

- Manual Edge keyboard test confirmed a visible focus outline on the pledge button. Desktop and mobile interactions passed, and Edge showed a one-page printable keepsake without site chrome after the print CSS correction. The 200% zoom screenshot was readable in the portion examined, but no full WCAG/screen-reader certification is claimed.
- A later draft-only improvement moves focus to the confirmation heading, gives school-selection buttons explicit action labels, and returns focus to search after selection/removal. It also vertically centers the printed keepsake. These incremental changes have passed source-level checks but **still require current-commit browser/CI verification**.
- GitHub workflow `.github/workflows/pledge-visual-qa.yml` is now staged for read-only fixture desktop/mobile screenshots and a one-page PDF assertion. No successful run of this newly added workflow has been observed as of this note. Never supply database credentials to the fixture workflow.
- Development Supabase privilege inspection confirmed all four public `ctg_pledge_*_dev` RPC functions deny `anon` and `authenticated` EXECUTE while allowing `service_role`. All three `ctg_pledge` tables have RLS enabled, with no public policies. Supabase's 'RLS enabled, no policy' informational notices for these intentionally private tables are expected; do not add public RLS policies to silence them.
- No production migration, publishing, or new live website routes were authorized.

## Canonical school-slug compatibility audit (December 7, 2026)

- The read-only fixture directory has **102 distinct school entries**, not the full published school directory. It is a representative development sample only.
- Three canonical slugs in those fixtures have historically unusual URL forms: `san-jose-state-`, `miami-(ohio)`, and `nevada---las-vegas`. The earlier browser/API regular expression and development database check incorrectly rejected them even though they appeared in the selector.
- The development API now validates payload size and limits, then checks the **exact membership** of every requested slug in the trusted fixture directory. Never replace this allowlist with a permissive arbitrary-slug save.
- The **development-only** database check constraint and restricted `public.ctg_pledge_set_teams_dev` RPC were aligned with canonical slug characters. All three unusual slugs were saved successfully in a rolled-back development transaction. `anon`/`authenticated` still have no EXECUTE permission; `service_role` retains permission. Development pledge/teams/rate tables remained empty afterward.
- The local HTTP integration runner now tests all three odd slugs, and the static regression tests check that they remain recognized. **The extended HTTP runner has not yet been executed against the development server; current-commit CI is not yet verified.**
- Do not modify existing school URLs to make them match a simplistic slug regex. A separately approved production data model must use the authoritative full school directory and validate slug membership consistently on the server and in storage.

## Downloadable pledge image (December 7, 2026; draft)

- Added an original 1200×630 PNG keepsake endpoint at `/pledge/share-card`. It includes the exact approved four pledge sentences and CTG’s ivory, teal, and brass design; it contains no personal details, tracking, cookies, or uploaded assets.
- The confirmation screen now offers **Download a shareable pledge card** alongside the printable document. Both remain optional.
- Visual CI is configured to fetch the downloadable image, inspect PNG content type, attachment disposition, and dimensions, and include it in QA artifacts. This new image-rendering test is **pending verification**; do not describe it as passing until its new workflow run finishes successfully.
- A new source regression check ensures the share image preserves the pledge text. Screenshots and future editorial review should confirm readability and visual quality before release.

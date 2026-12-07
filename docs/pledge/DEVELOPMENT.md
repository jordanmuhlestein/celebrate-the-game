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
- Complete latest CI, browser accessibility/mobile checks, and enabled-development HTTP checks for same-origin and repeated-click behavior. Fixture CI now exercises actual HTTP requests and ensures endpoints return 503 without writing.
- Test live dev endpoints with private development credentials, then remove synthetic test records before any publication.
- The optional printable keepsake at `/pledge/print` is in draft (no personal information); review its typography and printing before launch. A downloadable social image card is not yet implemented; review that separately.
- Add a production-specific, separately reviewed backend only after explicit owner authorization.
- Development recording now removes rate-limit hashes older than 48 hours on the next pledge submission. **Low-traffic caveat:** cleanup is opportunistic, not scheduled; dormant databases retain expired buckets until another submission. Review whether a scheduled cleanup is warranted when real traffic exists.

## Cleanup verification (development, December 7, 2026)
The `public.ctg_pledge_record_dev` database function now prunes old `ctg_pledge.rate_windows` rows (48-hour cutoff) inside the existing transaction. A rolled-back transaction verified old-bucket removal, ordinary recording and duplicate protection. Anonymous function execution remains blocked, and zero test pledges were retained. This change was made only in development; a separately reviewed production migration would be required later.

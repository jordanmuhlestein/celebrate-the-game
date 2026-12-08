# Founder Pledge Insights — editor preview and launch boundary

**Branch:** `feature/ctg-pledge-insights-founder-preview-2026-12-07`  
**Status:** Design and regression testing only. No production data, secrets, migrations, preview-flag settings, merges or deployments authorized.

## Source and placement

The existing **protected contributor-pilot editor app** includes a Google sign-in flow and a server-side founder UUID allowlist in `lib/server.ts`. Pledge Insights belongs in `contributor-pilot/app/admin/pledge-insights/`, **not** in the public site's former `app/admin/contributions-preview` fixture.

The optional-name and pledge-recording work remains separately staged in [pledge PR #89](https://github.com/jordanmuhlestein/celebrate-the-game/pull/89).

## What the preview displays

- Total recorded commitments; counts for last 7/30 UTC calendar days; a daily 30-day trend.
- Number of schools chosen by at least one pledge and aggregate favorite-school selection counts.
- A **private names** tab showing only voluntarily shared names and pledge dates; no email or school preferences attached to individual names.
- An **aggregate-only CSV** export, excluding all names, receipt hashes, IP addresses and account identifiers.

Numbers and names from `lib/pledge-insights-fixture.mjs` are **fictional** and visibly labeled as such. No preview counts are being described as actual pledge signers. Production remains at zero pledge database tables until a separate migration is authorized.

## Fail-closed authorization

- `GET /api/editor/pledge-insights` calls the existing `requireFounder` server-side verifier. Its Google identity + explicit editor UUID allowlist are not weakened.
- The preview endpoint returns fictional data only if both `VERCEL_ENV=preview` and an explicitly configured nonsecret `CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE=1` are present. There is **no fallback** to production or development Supabase pledge records.
- No new production key is configured in Vercel, and no browser-side service key is introduced.
- Responses use `Cache-Control: private, no-store` and the page disables search indexing.
- The editor project's existing Vercel deployment protection remains separately necessary; a valid access token is not sufficient unless the verified account is founder-allowlisted.

## Proposed production reporting contract (NOT IMPLEMENTED)

A future approved **read-only** report source should return one sanitized document containing:

```text
asOf (UTC), timezone,
total, last7Days, last30Days,
representedSchools, pledgesWithFavoriteSchools,
privateNamesCount,
daily [{date, count}],
topSchools [{slug, count}],
namedParticipants [{name, pledgedAt}]
```

It must **not** return `receipt_hash`, IP digests, receipts, raw per-person favorites, email addresses, browser tokens, or provenance that could link a named signer to their school preferences.

The founder editor authenticates users in the dedicated contributor Supabase development project; the eventual pledge data will live in the separate production CTG database. **Do not silently reuse the editor service key against production or copy a broad production service-role key into the editor environment**. A separately reviewed narrowly scoped read-only reporting bridge or RPC with least-privilege credentials is needed after migration approval.

## Launch sequence

1. Complete isolated build, lint, type-check, auth/privacy regressions and preview HTTP denial tests.
2. Obtain founder review of the mock design (including names and school aggregations) before enabling even the nonsecret preview flag on any protected branch.
3. Resolve consent/retention and name deletion when the receipt cookie is lost, plus rules if a minor voluntarily shares a name.
4. Obtain separately reviewed production schema, least-privilege editor reporting API, real hosted Supabase and Vercel trust tests, and explicit founder go/no-go.
5. Wire the real source only through founder-verified server code and verify with *approved nonidentifying canary data*. Test that public and unauthorized accounts always fail.

No automatic scheduled jobs, paid services, new email requirements or public signer directory are included in this preview.

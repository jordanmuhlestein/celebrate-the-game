# Founder Pledge Insights — design proposal (review only)

**Status:** Founder dashboard proposed, not yet implemented. Optional private names are now explicitly founder-approved and staged in the development-only pledge experience. Date: 2026-12-07.
**Project:** Celebrate The Game Respectful Fan Pledge, draft PR #89.
**Owner:** founder-only via the existing protected editorial admin, not a public signers directory.
**Release:** no deployment, production migration or change to the pledge's anonymous data collection is authorized by this document.

## Current facts

The draft pledge database includes:
- `ctg_pledge.affirmations`: one receipt HMAC hash, creation timestamp, pledge version.
- `ctg_pledge.favorite_schools`: zero to twelve voluntarily selected canonical school slugs linked to that receipt hash.
- `ctg_pledge.rate_windows`: short-lived HMAC'd abuse-control buckets.
- `ctg_pledge.signer_names`: **optional private display name** linked to an already-recorded pledge; added to development only and separately proposed in the guarded production SQL. No public read API.

**Names are now optional after the pledge has already been recorded.** An explicitly chosen name will be saved privately for the founder; a person can leave it blank or remove a saved name while their browser retains the receipt. No email, login, contact info, raw IP, public profile, or verified identity is collected. A recorded pledge is not proof of a unique person. Favorite schools are affinity selections, not proof of alumni identity or geographic location.

The draft's development tests are not public pledges. Production has no pledge schema or production RPCs as of this review.

## Founder-only dashboard proposal

**Home:** `Pledge Insights` within the existing protected editorial administration experience. Implement in the editorial app only after confirming its repository/hosting/auth integration and founder authorization model. Do not assume the public website has an `/admin` route.

**Overview:**
- Total anonymous online pledges recorded, with plain-language qualification `Recorded pledges, not verified unique people`.
- Pledges recorded today, last 7 days, last 30 days.
- Daily pledge trend for 30/90 days; simple day/week selector.
- School representation: number of unique schools selected by at least one pledger; number of pledges with at least one selected school; most selected schools by count. Show `voluntary favorite selections`, never `alumni` or `official school members`.
- **Private named participants tab:** opted-in display names and pledge dates, founder-only and never on the public site. Do not publicly publish identities, link an individual's favorite-team selections to their name by default, or include names in aggregate exports.
- Friendly empty state while no public pledges exist. Do not show made-up trend or sample counts as real data.

**Exports:**
- CSV of **aggregated** daily counts and school-selection counts, with as-of date.
- Printable PDF summary in the editorial dashboard. Avoid raw receipt hashes, per-pledge rows, abuse-control records, raw IP addresses, or identifier-rich logs.
- For staff reporting, exports use server-side authorization and appropriate caching headers (`private, no-store`), not static public assets.

**Privacy:**
- Role check on **every** request, server-side, matching founder identity used by the existing editor. No public dashboard URL without authentication and authorization.
- Query aggregation server-side with a read-only privileged interface; never expose service-role credentials to the client, never give `anon` or `authenticated` permissions to read individual pledge rows.
- Do not display individual receipt hashes or per-person activity, and do not share favorite-team associations tied to a single pledge.
- School-level counts and dated trends may need small-count suppression or coarse grouping before public sharing to avoid exposing obscure combinations; the founder-only view need not be published.
- Daily refresh is sufficient for inexpensive reporting and aligns with the previously selected CTG Insights cadence. Manual refresh can be added with safe rate limits. Do not enable new recurring paid jobs without approval.

## Technical implementation sequence

1. Review where the currently protected editorial app's routes, Google sign-in and founder allowlist are maintained. **Do not invent an admin endpoint in the public website or bypass its Google authentication.**
2. Add a read-only aggregator or narrowly scoped server-only admin query after explicit production schema authorization. Read `created_at` and counts only; avoid return of `receipt_hash`.
3. On anonymous production launch, verify that a real recorded pledge increments the founder-only total; verify that selected favorite schools update aggregate counts without altering the pledge total.
4. Add source-of-truth tests: no public/unauthenticated access, count correctness, duplicate exclusion, zero-pledge empty state, deleted pledge reconciliation, CSV/PDF non-identifying output and daily reset boundary (choose UTC or site-local time explicitly).
5. Show the dashboard in a separately reviewed founder/editor deployment, then include it in the final launch checklist; no public recording until founder approval.

## Optional names and signer recognition — explicit separate decision

The founder has explicitly **approved optional names visible only to the founder**. The draft now offers a plainly labeled private-name step after confirmation, allows subsequent removal, validates names at the API, and uses a restricted table/RPC in the development project. No public name display, outreach list, required login, or email collection is approved. A future public signers directory would require entirely separate explicit opt-in consent and moderation, and is **not included**. Retention and deletion when cookies are lost still need a written policy before production.

The name choice has been expressly approved. Do not expand it to emails, public display, identity verification, per-signer school histories or marketing without separate consent.

## Release gates

This is a design artifact, not a completed dashboard. The existing pledge PR must remain draft/unmerged; the production recording switch must remain disabled. Await the separately reviewed production schema and a source-controlled founder-authenticated editorial app integration before connecting a live admin view; the optional-name choice is already approved.

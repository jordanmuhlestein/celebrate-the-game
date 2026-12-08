# Respectful Fan Pledge — production architecture proposal (NOT AUTHORIZED TO DEPLOY)

**Status:** design/review only, December 7, 2026. The existing pledge code is in draft PR #89. **No production migrations, keys, environment changes, deployment, or merge are authorized by this document.**

## Existing verified baseline

- Development-only API and private Supabase project `wkgyajmdxygnbfwxdgrz` tested successfully, including anonymous pledge recording, repeat-submission handling, HTTP-only receipt cookie, rate limiting and optional school selections.
- Production project ref `uvyojkqnuaxxellhomsp` already supplies the site's authoritative `public.schools` directory: 138 unique nonempty `SchoolSlug` values as of 2026-12-07. A read-only query verified the 138-school development snapshot exactly matches those public names/slugs.
- Current `developmentPledgeEnabled()` returns **false** when `VERCEL_ENV=production`; every existing pledge read/write route returns 503 in production. Do not loosen this guard as a shortcut.
- Read-only GitHub Actions validation on commit `c5cec107` passed 201 tests, fixture isolation, desktop/mobile capture, one-page print and shareable PNG.
- Development DB public RPC functions use `SECURITY DEFINER` and restrict EXECUTE to `service_role`; their privileged design needs independent review before any production equivalent.

## Proposed production design

### 1. Explicit feature gating and rollback

- Add a **new**, separate production module/config only after approval; never reuse `CTG_PLEDGE_DEV_*` variables, the development project, or `*_dev` SQL functions.
- Production writes should require **every** condition: `VERCEL_ENV === "production"`, `CTG_PLEDGE_PROD_ENABLED === "1"`, nonfixture mode, exact expected production Supabase project URL, valid server-only production secret, separate strong hash secret, and an explicitly configured canonical site origin. Missing or mismatched values => read/write endpoint **503**, never falling back to fixtures or development.
- **Default off** in Vercel production. A merge or deployment alone must never turn on pledge recording. Enable the switch only after founder explicitly authorizes launch and after backend migration and canary tests pass.
- Keep a fast rollback: set `CTG_PLEDGE_PROD_ENABLED=0` and redeploy/restart the affected functions as required by Vercel; rollback/promote a known good deployment if necessary. Validate the disabled API after rollback.
- Never add `NEXT_PUBLIC_` to service-role/hash keys. Use distinct secrets per environment and no secrets in GitHub Actions artifacts.

### 2. Data model and privacy

- Private schema `ctg_pledge` containing minimal `affirmations`, `favorite_schools`, and `rate_windows` tables. Do not clone test records; start at zero.
- `affirmations`: random receipt HMAC hash (unique), created_at, pledge version. No email, name, account ID, school authentication, user profile, raw IP address or raw receipt stored.
- `favorite_schools`: receipt hash foreign key with `ON DELETE CASCADE`; 0–12 canonical `SchoolSlug` values per receipt; preserve published school URLs. Use a *live existence check* against current production `public.schools` within the server-authoritative write path to avoid stale snapshot approval. Consider a FK to a stable school ID only after reviewing existing schema/relationships.
- `rate_windows`: keyed hourly HMAC bucket, attempt count, window_start; prune buckets older than 48 hours. If necessary schedule cleanup on existing free-tier-compatible infrastructure; do not introduce recurring compute costs without review.
- Minimize retention. Suggested policy for founder approval: pledge and optional teams retained until a purge request or policy revision, rate-limiting hashes 48 hours; no names, emails or personal contact data. Document whether receipt hashes can be deleted by users without identity verification and the implications of cookie loss before launch. Keep the public scoreboard labelled **Pledges Taken**, never a claim of unique verified humans.

### 3. Database privileges and migration

- Prepare a separate production migration, reviewed and testable on a disposable/staging DB **before** executing against production. Production schema does not exist by virtue of this draft.
- Private pledge tables require RLS enabled and no anonymous/authenticated direct access. Only narrowly scoped server-side routines should touch private records.
- If RPC functions in exposed `public` are required for PostgREST, revoke default `PUBLIC`, `anon`, `authenticated` EXECUTE for each signature, granting only `service_role`. Use fixed `search_path`, schema-qualified references, bounded inputs and database constraints. Prefer moving privileged functions into a non-exposed schema accessed through a server-only direct connection, where practical.
- Record and test function-owner privileges, grants, RLS, cleanup behavior, duplicate race cases and 12-team maximum. Preserve owner/rollback migration instructions. **Never bring development-only `ctg_pledge_cleanup_test_dev` into production**.
- In one atomic server/database operation, validate every selected school against **live** `public.schools` and replace favorites. Reject unknown schools even if supplied by a client using a stale list.

### 4. HTTP, cookies, abuse and fail-closed controls

- Require `HTTPS`, a fixed canonical site Origin allowlist (for example the approved `https://celebratethegame.org` origin; verify the actual canonical host/domain before launch), correct Host and no cross-site state-changing POSTs. Avoid relying solely on untrusted Host, `X-Forwarded-Host` or `X-Forwarded-For` to authorize or identify clients.
- For deployed requests, only trust documented Vercel-provided client IP information in a verified proxy trust boundary. Review effects of NAT, shared campus Wi‑Fi, carrier NAT and privacy tools so rate limiting does not exclude families. Design for abuse resilience, but don't promise one pledge per unique person.
- Use server-generated 256-bit receipt, HMAC at rest, secure HttpOnly SameSite=Lax cookie with appropriate expiry/domain. Handle double clicks and idempotency under concurrency; validate server requests size, content type, JSON schema and string bounds.
- Count should be an anonymous aggregate, not a dump of individual receipts or team choices; use `Cache-Control: no-store` where appropriate. Neither log nor return secrets or receipt hashes.
- Consider origin-specific CSRF and clickjacking tests, and avoid public user profile storage. Plan operational monitoring for repeated errors and rate-limit spikes without collecting raw IP addresses.

### 5. School-directory integration

- Existing `lib/pledge/schoolCatalog.ts` is an **exact but dated 138-school public-data snapshot** for fixture/local-development QA. Never treat this constant as the ultimate source of membership for production pledge writes.
- Display live canonical schools in production (the pledge page already has a read-only `schools` query fallback). Validate each submitted slug again server-side against the same authoritative production directory, with a database transaction preventing unsupported slugs and inconsistent team replacement.
- Keep legitimate existing punctuation in slugs, including `san-jose-state-`, `miami-(ohio)`, and `nevada---las-vegas`. Do not invent alternate URLs.

### 6. Deployment and launch sequence (requires separate explicit approval)

1. Founder approves final privacy wording, retention, deletion policy, abuse limits, and public copy. Confirm canonical domain and launch window.
2. Independent code/security review of the proposed production SQL and secret/Origin/rate-limit handling.
3. Apply/test migration to an isolated nonproduction staging database, verify grants/RLS with `anon` and service role; run full HTTP + accessibility + concurrency tests.
4. Create reviewed production migration but **do not execute it** until founder authorizes. Configure server-only secrets safely in Vercel without echoing them; keep `CTG_PLEDGE_PROD_ENABLED=0`.
5. Stage a production build without assigning the public domain, verify feature remains off and API responds 503; then run guarded canary once DB and explicit enable approval are obtained. Do not promote an unverified preview build.
6. After explicit go/no-go approval, enable the production switch deliberately and verify a scoped canary pledge, counter, teams, cleanup, and metrics. Remove only agreed synthetic canary records using a reviewed one-off admin procedure.
7. Monitor failures and abuse, and use the kill switch/rollback plan if problems emerge. Preserve unchanged site behavior while disabled.

## Open approval questions (not blockers for this design draft)

- **Domain inspection completed:** Vercel project `celebrate-the-game` currently has one attached, verified custom domain, `celebratethegame.org`. The draft gate now recognizes only `https://celebratethegame.org`, not `www`. Any additional host/redirect needs a separate Vercel configuration review before enabling the production switch.
- What user-facing deletion mechanism is appropriate if the receipt cookie is lost? How long should anonymous affirmations and favorite teams be retained?
- Which rate/abuse thresholds are proportionate for shared family/campus connections?
- Whether anonymous count includes staged canary records or test records; define a reviewable reset before launch.

## Current work limits

No production RPC, key, policy, table, SQL migration, feature switch, or live route has been enabled in this pass. This file is a release design document, **not** an approval to publish. A later launch requires the founder's explicit authorization.

## Staged implementation artifacts (review only; December 7, 2026)

The draft PR now includes:

- `lib/pledge/production-policy.mjs`: a pure, runtime-testable, **off-by-default** environment and Origin policy. Requires Vercel production, the exact expected production Supabase project URL, a valid-looking server secret, a separate strong hash secret, an approved canonical HTTPS origin, and deliberate `CTG_PLEDGE_PROD_ENABLED=1`. Mismatch or missing values fail closed.
- `lib/pledge/production.ts`: a `server-only` adapter that refuses to create a privileged Supabase client unless all policy conditions pass. **Neither this module nor its policy is imported by any live pledge route.** They are not a working production recording implementation yet.
- `docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql`: intentionally **nonexecutable** production schema and RPC proposal. The file begins with `BEGIN` and a mandatory `RAISE EXCEPTION` guard so even accidental execution fails/rolls back. It is **not** in a Supabase migration folder and has not been applied anywhere.
- Regression tests verify required production settings, HTTP Origin/Host/HTTPS checks, refusal of development credentials, no route wiring, and that SQL explicitly revokes browser roles and validates team slugs against live `public.schools`.

**Important limitations:** A green lint/type/fixture CI run is not a production SQL review or a credential-backed staging integration. The proposed SQL and client adapter need independent security review and a disposable/staging database test before removing the SQL guard, generating a properly named Supabase CLI migration, or wiring any production route. Validate the canonical host with the founder before setting `CTG_PLEDGE_PROD_CANONICAL_ORIGIN`. Do not provision production secrets or switch in advance.

### Verified Vercel domain (read-only inspection, December 7, 2026)

The existing Vercel project `celebrate-the-game` lists `celebratethegame.org` as an attached and verified custom domain with no redirect. The `www` host was not present in the project-domain list. The staged pure production policy therefore accepts only exact `https://celebratethegame.org` for a future production-write Origin and Host. This was a configuration **read**, not a Vercel change or a launch approval.

## Independent PostgreSQL 17 test evidence — December 7, 2026

The [disposable PostgreSQL staging workflow](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47972864536) has successfully tested the **proposed**, production-gated SQL as a transient copy in an empty GitHub Actions PostgreSQL 17 database. The guarded production SQL remains unchanged. Results include direct role grants, RLS, 16 concurrent duplicate submissions (exactly one recorded), 15 concurrent requests sharing one rate bucket (10 recorded, 5 limited), and simultaneous favorite selection replacements (atomic). Existing live school slugs, including those with punctuation, were accepted in a synthetic school table; removing a mock school made its slug invalid.

This **closes the independent PostgreSQL functional/concurrency test requirement**, not the complete Supabase launch gate. Still outstanding: actual PostgREST client permission probes, true Vercel TLS/client-IP trust verification, a independently reviewed CLI-generated migration, a genuinely isolated Supabase-compatible integration test if needed, retention/abuse approval, and founder-authorized release. No production schema or credentials were changed.

## Founder-approved anonymous-only scoreboard and invitation locations

The founder **superseded** the earlier optional-name concept. Neither names nor email addresses are collected. The name form, endpoint and name validator were removed from the public pledge draft, and the guarded future production schema contains no signer-name table or name RPC. Unused development-only name structures (which contain no signers) should be retired separately after appropriate review.

The pledge page now stages a classic stadium-style **Pledges Taken** display below the commitment button, with heritage teal, brass trim, traditional segmented digits, a brief glow when the count rises and a no-animation reduced-motion experience. In read-only/production-disabled previews, no live count is fabricated. The future public total must come from a safe **read-only aggregate** endpoint, never a browser-accessible service credential.

A gentle pledge invitation is staged in the standard navigation, an editorial homepage feature, and site footers outside the pledge pages. These links never gate access to schools, rivalries or stories. See [Invitation and Scoreboard UX](INVITATION-AND-NAME-UX.md). The protected editorial Pledge Insights PR #91 now includes **only anonymous aggregate statistics**, not a signers directory. Production remains blocked pending explicitly approved migration, verified infrastructure and release.


## Staged read-only public count (December 7, 2026; NOT LIVE)

The founder approved the final refined scoreboard proportions and authorized proceeding with secure count-service preparation, **not** enabling production writes or publishing the draft.

- `app/api/pledge/count/route.ts` is a read-only GET returning only `{count}` from the server-authorized `ctg_pledge_count_prod` RPC. It never queries individual rows in the browser or exposes a Supabase credential. Errors and disabled configurations return 503 with no-store headers.
- The distinct `CTG_PLEDGE_PROD_COUNT_ENABLED=1` switch is **off unless deliberately configured**. It also requires the existing strong production server-only credentials, verified Supabase URL, canonical origin and Vercel production execution. It does **not** require activating `CTG_PLEDGE_PROD_ENABLED` for writes. The existing production POST remains disabled; never use the count flag to authorize a write.
- On disabled, fixture or errored reads, the scoreboard displays six dashes rather than an invented value. Development uses its existing development-only endpoint. Once the read switch is approved and enabled, browsers poll the public aggregate route approximately every 45 seconds.
- **No count can be shown yet:** the guarded SQL is still unexecuted and the production table/RPC does not exist. Do not enable the count switch before approved staging tests and an authorized production migration, or the page will show an unavailable count.
- Security launch checks: verify read-only verb behavior, browser cannot call the protected Supabase RPC directly, no secrets in client bundle, endpoint payload contains only count, cache and error behavior, canonical host under real Vercel TLS/proxy, and burst polling impacts. Confirm no simulated/canary records remain before opening to the public.
- Keep PR #89 in draft until the separate audited production-recording service is implemented, independently reviewed, tested, and expressly approved for release.



## Guarded production recording route staged — December 7, 2026 (NOT ENABLED)

The draft now includes a protected production request adapter (\`lib/pledge/production-write.ts\`) and routes staged behind it. This supersedes older statements above that production routes have no wiring whatsoever. **It is not an authorization or proof of live readiness.**

Production POSTs require **all** of the following to be true before any database RPC can execute:
- The existing \`productionPledgeConfigured\` checks: Vercel production runtime, the exact production project URL, a server-held credential and strong HMAC secret, exact canonical HTTPS site origin, and explicit \`CTG_PLEDGE_PROD_ENABLED=1\`.
- Independent \`CTG_PLEDGE_PROD_COUNT_ENABLED=1\` and \`CTG_PLEDGE_PROD_PROXY_VERIFIED=1\` switches. None is configured or enabled by this PR.
- Server-derived single valid IP in \`x-vercel-forwarded-for\` plus \`x-forwarded-proto=https\`, without falling back to untrusted forwarded header chains, \`x-real-ip\` or client JSON.
- The request must satisfy the existing approved Origin and Host checks before any write.

A fixture-specific server stub replaces the production readers and writers during any read-only preview build. The UI only records a pledge after the recording gate passes, and still previews without recording when it is off. Read-only scoreboard totals are a separate capability.

**Remaining before release:** validate the actual Vercel proxy/HTTPS behavior using a safe no-write canary, review the rate threshold (currently 10 attempts per IP-hour), decide privacy retention/deletion terms, independently review the migration, apply it in authorized isolated staging, inspect production secrets without exposing them, test end-to-end with a real isolated Supabase deployment, and obtain the founder's explicit authorization for the production migration, switches, and domain launch.

Do **not** set the proxy-verification switch based only on documentation or simulated tests. Preserve draft status and leave production database untouched until approval.


## Read-only production schema inspection and proxy canary preparation (December 7, 2026)

The production `public.schools` directory was inspected without mutation: 138 records, 138 distinct slugs, 0 missing slugs, and **all 138 match** the proposed SQL favorite-school slug constraint. The table is a normal PostgreSQL table with RLS enabled. As of inspection there is **no** `ctg_pledge.affirmations` production table and neither the proposed production count nor recording RPC exists.

A new `app/api/pledge/proxy-diagnostic/route.ts` is staged, returning only Boolean transport checks. It is HTTP 404 unless `CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED=1` is explicitly configured in Vercel preview or production, and it refuses to run when `CTG_PLEDGE_PROD_ENABLED=1`. It has no Supabase access and cannot record pledges or set receipt cookies. The `proxy-boundary.mjs` helper is shared with the production write adapter, so the tested single-IP validation is the same logic that would be used to derive an HMAC-based rate bucket.

The planned live canary tests TLS forwarding, valid Vercel IP header, agreement of forwarded IP headers, Host/Origin, and whether a fake client-supplied `203.0.113.253` forwarded address is overwritten by Vercel. These are **staged tests only**, not yet performed on a deployed function. Keep `CTG_PLEDGE_PROD_PROXY_VERIFIED` off. See `POSTGREST-AND-VERCEL-BOUNDARY-REVIEW.md` for the complete opt-in test and cleanup checklist.

No production deployment, database schema, environment switches, routing, user data or keys changed in this pass.


## December 8, 2026 hardening results — reviewed branch only, no launch

1. The disposable PostgreSQL concurrency test caught a race in `ctg_pledge_record_prod`: simultaneous submissions of one already-owned receipt could exhaust a shared IP's hourly rate bucket and be mislabeled as rate-limited. The proposed guarded SQL now acquires a **transaction-scoped advisory lock on the receipt hash before checking existence**, and only charges the shared hourly rate bucket for a truly new receipt. The tests now assert 16 simultaneous duplicates create one pledge, exactly one charged attempt, and 16 parallel cross-rate duplicates stay idempotent. The independent 15-new-pledge rate-limit test also passed.
2. Actual protected Vercel preview verified spoofed `x-forwarded-for` / `x-vercel-forwarded-for` are overwritten, and forged Origin / forwarded host / HTTPS headers cannot turn a preview request into a production-domain request. Details and exact deployment ID are in `POSTGREST-AND-VERCEL-BOUNDARY-REVIEW.md`. **This does not verify the canonical Host/Origin on a real production-domain request.**
3. The latest SQL-fix source commit `f75b6c5` passed [site validation](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916043), [disposable PostgreSQL/PostgREST security](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916070), and [responsive/print QA](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916055).
4. Temporary preview share access was revoked, short-lived diagnostic switches were reset to zero, and the disposable remote testing sandbox was deleted. No publication, environment activation, production table, or production data change occurred.

**Remaining before launch:** production-domain Host/Origin trust check; final independent SQL/function/security audit; privacy retention and accessible abuse-limit policy for shared networks; authorized migration dry run with actual hosted Supabase; controlled live canary; and founder's explicit production publication approval. `CTG_PLEDGE_PROD_PROXY_VERIFIED`, pledge recording and count switches are still not enabled.


## December 8, 2026 — retention, fairness, and stale-count review (NO migration)

- The production project was inspected read-only: PostgreSQL **17.11**; `pg_cron` extension version 1.6.4 **available but not installed**; there is still no production pledge table. Current per-write deletion of stale rate buckets is *opportunistic* and does not guarantee a 48-hour maximum lifetime. A separately guarded cron-job proposal `docs/pledge/PROPOSED-HOURLY-RATE-RETENTION.sql` and policy review `docs/pledge/PRIVACY-RETENTION-AND-ABUSE-REVIEW.md` are now staged. They have not been executed.
- **Update to the original shared-network limit review:** The founder approved **250 new receipts per verified network address per hour**. The guarded SQL and tests now enforce this approved starting threshold, replacing the earlier provisional 10/hour policy. Retries of existing receipts do not count toward the limit. Production is not configured, and shared-network user messaging/monitoring remain launch checks.
- The privacy review records the actual 180-day browser receipt, HMAC receipt stored privately, optional favorite school slugs, hourly pseudonymous rate bucket, absence of names/emails/accounts, and **absence of a self-service deletion/withdrawal route**. Neither permanent retention nor a deletion promise is approved for launch. Define an honest user-facing retention/deletion policy before enabling writes.
- The scoreboard now clears a previously fetched count if subsequent polling fails or gives an invalid value, rather than presenting a stale total as live. Its classic visual style remains unchanged. Matching static regression assertions were added.
- Latest edits are limited to the staged draft and its tests. The approved live Vercel header-spoofing test remains valid for the **preview** environment; production-domain canonical Host/Origin tests and an authorized hosted Supabase staging migration are still required.


## Founder-approved shared-network rate policy — staged, NOT enabled

During the December 7–8 review, the founder expressly approved **250 new pledges per verified network address per hour**, replacing the earlier **10/hour** proposal. The guarded `PROPOSED-PRODUCTION-SCHEMA.sql` now contains `IF v_attempts > 250 THEN`; it remains protected by its intentional transaction-aborting review guard and has not been applied to production. The disposable PostgreSQL CI runs the *actual guarded proposal* after stripping the guard in its isolated database—not a separate test-only function—then submits 260 distinct receipts on one shared rate bucket (expecting **250 recorded, 10 rate-limited**). Separate concurrent-submission and duplicate-receipt tests remain intact, including no rate charge for retries.

The limit is per verified connection, not per identified individual. At larger events it can still block legitimate fans; the user-facing error and privacy-preserving handling of false positives remain to be reviewed. Approval of this threshold is **not** approval to merge PR #89, install the database schema/cron, enable production keys, or launch. The open retention/deletion, hosted migration, canonical production-domain, and independent security review gates remain unchanged.


## Anonymous withdrawal and pledge-record lifetime — December 8, 2026 (STAGED, NOT APPROVED)

The earlier text stating there is no withdrawal route describes an older revision and is **superseded here**. PR #89 now stages an account-free `POST /api/pledge/withdraw` with a subtle optional link below the pledge/scoreboard. The link requires explicit confirmation, remains hidden until production recording is enabled, and never requests a name, email, account, or a client-supplied receipt.

The guarded server handler requires the same verified production deployment switches, canonical Origin/Host/HTTPS, and trusted client transport. It hashes the existing 180-day HttpOnly receipt with the server HMAC secret and calls a service-role-only `ctg_pledge_withdraw_prod` RPC. The private SQL acquires the same receipt advisory lock used by recording, deletes the one matching affirmation with `favorite_schools` cascading, and returns a changed aggregate. Repeat withdrawals do not double-decrement; a successful response clears the browser receipt, while a database error retains it for retry. Anonymous/authenticated PostgREST invocation remains explicitly revoked.

**Retention policy is NOT yet decided.** The existing cookie expires after up to 180 days, but the database's hashed receipt is currently retained until explicit deletion/policy revision. If a visitor loses the original receipt or it expires, a name-free platform cannot later associate a specific stored pledge with that person. Never promise deletion through a name/email lookup or claim records automatically expire after 180 days. The founder still needs to approve the pledge record lifetime and honest lost-cookie disclosure. The hourly pseudonymous rate-limiter retention proposal and all other launch gates remain separate.

New CI regressions cover cross-origin/malformed withdrawal refusal, server-only PostgREST grants, database cascade, repeated and concurrent withdrawal, receipt-cookie clearing only on success, and fixture-preview 503. The approval to stage this design does not authorize any production schema change, deployment promotion, credential provisioning or live recording.


## Founder approved retention + staged repeat-pledge protection (December 8, 2026)

**The earlier "retention undecided" language above is superseded.** The founder approved retaining the *private* HMAC receipt and optional favorite teams **while an active pledge remains counted**, with atomic deletion of both on cookie-backed withdrawal. The browser receipt cookie lasts **up to 180 days**, not the pledge record; if the browser loses the receipt or it expires, CTG cannot reliably identify and withdraw the person's earlier record because names, email and accounts are deliberately not collected. The count is anonymous **active receipt records**, not verified distinct people.

To prevent ordinary repeat clicks from manipulating the scoreboard, PR #89 now stages:
- Server-only `ctg_pledge_receipt_status_prod(text)` (restricted to `service_role`), exposing **only a boolean**. Read-only `GET /api/pledge/status` derives the HMAC exclusively from a secure HttpOnly browser receipt, enforces canonical HTTPS host and production gates, and is `no-store`. A missing/invalid cookie returns `{pledged:false}` without DB access; server/database failures return 503, **never false**. The endpoint is 503 in read-only fixture previews.
- On initial page load with production recording enabled, the pledge button waits for that status; if already pledged, it stays disabled and says **Already counted in this browser**. A failed check leaves the button unavailable with an accessible retry action. No status check or tracking cookie is created for read-only previews.
- An immediate in-memory submission ref prevents rapid double-click re-entry before React disables the button. The unique receipt, PostgreSQL receipt lock and idempotent RPC still make simultaneous retries count once. The founder-approved **250 new receipts per verified network per hour** remains in force.
- A subtle expandable explanation of the counter/withdrawal limitations in the live-only pledge UI. Returning fans can print their pledge without being told their old favorite-team choices have been restored.
- Tests added for server-only RPC grants, correct pre/post withdrawal status, same-cookie retries, HTTP host denial and lookup outages, inaccessible fixture status, and front-end fail-closed double-click behavior.

**Honest limitation:** A visitor who deliberately erases cookies or changes devices can get a new random receipt; unique-person verification is not possible under the deliberate anonymous/no-account model. Monitor aggregate abuse indicators and consider a privacy-assessed bot challenge only if abuse warrants it. Do not claim the scoreboard represents unique humans.

No production Supabase migration, cron job, environment switch, merge or deployment promotion was authorized or performed. Complete all outstanding hosted integration and production-domain security gates and obtain explicit founder approval before release.

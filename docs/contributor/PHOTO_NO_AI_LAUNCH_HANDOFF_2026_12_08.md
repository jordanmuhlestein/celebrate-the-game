# CTG fan photo contributions — launch handoff (December 8, 2026)

Status: DEVELOPMENT ONLY. **Public uploads remain disabled.** Founder decisions recorded in issue #73. Existing private photo work: draft PR #74. Founder-dashboard controls: draft PR #93.

## Decisions that must survive the December 25 workspace transition

1. Anyone can submit without an account **after email verification**. Existing Resend sender/domain configuration should be reused where permitted; verify actual sending and delivery before rollout.
2. Subject matter: college sports campuses, stadiums, teams' traditions, bands, fans, families, tailgates and student sections. Additional permissions and review for identifiable persons and children.
3. **Per-photo v3 consent** permits CTG's website and CTG's official organic social posts; photographer retains copyright; explicit exclusion for paid ads, merchandise, resale and unrelated uses. Publication is always discretionary. Store exact text/hash and acceptance for EACH file, plus photographer credit and rights declarations. Have an attorney review.
4. **No reliance on Google image moderation or the rejected OpenAI CSAM service.** Nonetheless: private quarantine, secure upload constraints, verified file signatures, malware screening, isolated decoding, metadata stripping, verified rights, rate limits and individual founder approval. An upload cannot bypass missing screens or permissions. Document response to potential child-abuse imagery before any live intake. Do not suggest a ClamAV clean verdict identifies CSAM; it does not.
5. One editorial dashboard at editor.celebratethegame.org/admin. Founder's safe review queue, decisions and reusable approved photo library in that same app; approval is not automatic publication.
6. Controlled launch (B): 3 photos per verified contributor in a rolling 7-day window, at most 3 per submission. Founder can later select Open (A), which removes only the weekly account quota; safety rules remain. Emergency pause stops new intake. Server checks settings on each upload, never trusts browser-supplied counts or claims.

## Work now completed

- Photo PR #74: license text/version updated from v2 to v3 and required official-social consent; old v2 terms preserved in database archive. Contributor preview wording changed. Automated regression tests updated.
- Pure fail-closed photo launch policy in `lib/contributions/photo-launch-policy.ts`, with paused default and server-side independent email/safety/abuse gate requirements, tested in CI.
- Reproducible development-only SQL in `docs/contributor/PHOTO_LAUNCH_V3_DEV_PREP.sql`; applied to the dedicated **development contributor project** `wkgyajmdxygnbfwxdgrz`, never the content project.
- Database has distinct immutable v2 and v3 text archive records, a service-role-only singleton settings row and append-only settings change history. Test B-to-A update/audit succeeded inside an explicitly rolled-back transaction. Default row stays `controlled, paused=true`.
- Draft PR #93 adds server-founder-only `/api/editor/photo-settings` and `PhotoSettings` to the existing `contributor-pilot/app/admin/EditorDashboard.tsx`, not a new dashboard. Normal users never receive table write grants. Activation is locked behind a separate readiness gate. CI verified isolated editor app build, typecheck, lint and main-site isolation.

## Important technical dependency

The **old** PR #74 scanner pipeline and developer database evidence model still require actual specialized unlawful-content and AI-moderation verdicts. Those inputs are no longer available. **Do not set these booleans to true or replace them with fake 'cleared' results.** Instead design an explicitly versioned manual-first workflow with separate honest states and audit evidence, including whether and when a sanitized image can be viewed safely, quarantine escalation and a verified human decision. Migrate database constraints, views and promotion functions together. The original safety gates should not be bypassed piecemeal.

## Still required before a public launch

- Email-verification issuance/consumption using short-lived, one-use tokens, rate limits, and a verified contributor identity tied to each photo and weekly quota. Prevent unlimited re-requests and alias circumvention as practical.
- Private signed upload or server-side bounded streaming endpoint, receipt and consent association with immutable original digest. Reject unauthorized or unverified submitters.
- Operational isolated malware worker (test ClamAV adapter in PR #74 has passed a real-engine smoke test, but **no persistent worker is deployed**). Verify signature freshness and failure isolation.
- AI-independent lawful-content incident protocol, treatment of suspected CSAM, escalation/reporting process, safe retention and minimization, legal review. In the US, see 18 U.S.C. 2258A: https://uscode.house.gov/us/usc/119-124/t18/s2258A/. Applicability to CTG and current law must be reviewed by counsel; do not provide the founder unfiltered illicit material.
- Safe derivative processing, permission guards, separate human content review, founder-signed thumbnails, rights and credit decision controls, and approved reusable library.
- Withdrawal procedure: disable public asset, invalidate caches/reposts where possible, verify requester identity, preserve mandatory records.
- Abuse limits, duplicate suppression, cleanup for abandoned and malicious uploads, feature flag and emergency pause enforcement at the real upload endpoint.
- End-to-end negative tests: anonymous/expired token, forged role, oversize/bad magic, duplicate and quota races, paused mode, unsafe preview, permission mismatches, stale license, social-use scope, security events and withdrawal. Test real email delivery via Resend.
- Independently inspect actual protected editor deployment branch and staging preview, legal license/incident signoff, and **explicit founder approval** before enabling `CTG_PHOTO_LAUNCH_READY` and uploads.

## Operational constraint

No new third-party service purchased. No production schema, Vercel configuration, live deployment or public intake enabled by this work. Preserve this file and issue #73 for future GitHub-driven maintenance if paid ChatGPT access ends.


## Account-free verified-email milestone (December 8, continued)

- New `docs/contributor/PHOTO_EMAIL_VERIFICATION_DEV.sql` contains service-only, RLS-protected challenge and verified-session tables, atomic issuing/consumption SQL functions, 20-minute one-use challenges, 24-hour browser sessions, and database-enforced request limits (one per email per ten minutes, up to four per email per 24 hours, up to twelve per hashed visitor per 24 hours).
- Applied to the dedicated **development contributor Supabase project only**. SQL transaction regression checks covering throttling, first use, replay denial, expired token denial and non-public grants succeeded; all test data was rolled back. Reproducible checks saved in `PHOTO_EMAIL_VERIFICATION_TEST.sql`.
- `lib/contributions/photo-email-verification.ts` uses a secure random 32-byte URL-fragment link, HMAC email digest (no plaintext email in the verification tables), a hashed one-time token, Resend idempotent sending and an HttpOnly/Secure/SameSite cookie. Verification does **not** grant photo upload privileges.
- Added `POST /api/contribute/photo-email/request`, `/verify` and `/status`; GET returns 405. The fragment landing page removes the secret from browser history and posts it to the same-origin server.
- Contributor-facing `PhotoEmailStep` is staged inside the **existing** photo draft, but is hidden unless `NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED=1`. The server independently requires `CTG_PHOTO_EMAIL_VERIFICATION_ENABLED=1`, the protected contributor database config and verified Resend sender. **Both new flags remain unset in deployment**; do not enable without anti-abuse and production review. No live email was sent.
- `scripts/test-photo-email.cjs` mocks Resend and the database to verify formatting, never sending when throttled, HMAC storage instead of email, one-use tokens, and backend session checks. CI also tests fixture-build Supabase isolation; new helper must use the `@/lib/contributions/intake` alias.
- Email/session records need a reviewed expiry-cleanup retention schedule before activation. The later photo upload endpoint must confirm the email digest is bound to the actual submitted contributor address, and enforce weekly quota **atomically** under concurrent requests rather than trusting a client-side counter.

**Outstanding:** end-to-end real Resend delivery and bounce tests in an authorized staging environment; anti-bot defense and unsubscribe/support path for unwanted verification requests; exact browser/edge cookie behavior; contributor UX test; operational malware and unlawful-content handling; real uploads. Do not activate or merge for public intake yet.


## Private direct-upload milestone (December 8, continued again)

**Status: code staged, development-only schema applied and database tested; no public uploads are enabled.**

The 10 MB user-approved photo limit cannot pass through Vercel's default 4.5 MB Function request limit. Use a browser-to-Supabase *signed private upload URL* instead. Supabase signatures last two hours and **cannot be individually revoked**. An emergency pause blocks the issuance of new tokens and refuses post-upload completion; an already-issued signed URL can still transfer bytes into the quarantined bucket until expiry. Do not misrepresent emergency pause as deleting or revoking existing tokens. Source: https://vercel.com/docs/errors/function_payload_too_large and https://supabase.com/docs/guides/storage/uploads/standard-uploads .

### New source files

- `docs/contributor/PHOTO_DIRECT_UPLOAD_RESERVATIONS_DEV.sql` — private RLS-protected, service-role-only `ctg_photo_upload_reservations` table plus three service-only SQL functions: `ctg_photo_reserve_upload`, `ctg_photo_abort_upload`, `ctg_photo_complete_upload`.
- `lib/contributions/photo-direct-upload.ts` — requires all independent upload release approvals, server-side verified-email session, existing contributor project isolation, IP digest, strict photo input validation, server-generated quarantine path, transactional quota reservation, Supabase private signed-upload grant (upsert=false), rechecked founder pause, private readback type/size/SHA-256 validation, and finalization linked to the v3 license.
- `app/api/contribute/photo/upload-intent/route.ts` and `app/api/contribute/photo/finalize/route.ts` — small same-origin JSON POST only; no public GET or raw-image server proxy. No public read access or publicity on receipt.
- `app/contribute/PhotoSubmitControls.tsx` — direct HTTP PUT to Supabase's signed storage URL (per official Supabase API), with school name, individual caption, rights consent and separate receipt for each selected image. Only rendered if **both** browser feature flags `NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED` and `NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED` are `1`. The parent text-contribution form remains available and unchanged.
- `scripts/test-photo-direct-upload.cjs` — mocked protected-gate, verified ownership, founder pause, quota denial, safe readback and error-path tests. GitHub CI includes it in `scripts/test-*.cjs`.
- `docs/contributor/PHOTO_PRIVATE_UPLOAD_TEST.sql` — transactionally asserts controlled quota=3, open mode no weekly cap, paused rejection, no completion without stored object, aborted receipt denial and no access for ordinary Supabase roles. SQL tests are `BEGIN`/`ROLLBACK` and leave no records.
- Fixed verification session cookie path to `Path=/api/contribute`, so it accompanies photo-email status and upload endpoints (without being sent to general public pages).

### Database design

`ctg_photo_upload_reservations` has per-photo UUID, server-created private object path, **HMAC email identity** and hashed browser session, visitor digest, private school/caption/license selection, reported type/bytes, stored-state and expiration. The 3-photo rolling 7-day quota uses row locking/advisory transaction locks to prevent concurrent requests bypassing it. Open mode removes only the *weekly* quota. Burst limits remain (8 per email per hour; 35 per visitor digest per day), and count failed/abandoned attempts. Old reservations do not count against the rolling weekly limit after expiry unless already stored.

On successful readback, server invokes `ctg_photo_complete_upload`. That SQL function verifies the still-verified session, object inside the private quarantine bucket, exact license text/hash, status and emergency pause, and in a **single database transaction** stores `ctg_photo_submissions` as `awaiting_scan`, archives v3 license/credit acceptance, and marks reservation `stored`. It never marks `safe_for_review`, never authorizes public use, and never creates a founder preview. Pre-existing protected scan/preview promotion gates stay fail-closed.

### Unfinished / blocking launch checklist

1. **No operational worker or lawful-content response protocol yet.** The old PR #74 scanner still relies on unavailable specialist/AI provider evidence. Do not substitute dummy `true` booleans or expose raw objects to the founder. Design and review a versioned manual-first path with trustworthy isolated malware check and sanitized private previews, along with appropriate incident/reporting procedures.
2. **No actual Supabase Storage upload has been run.** API and UI tests are mocked; run a dedicated approved benign-fixture end-to-end transfer only after an authorized staging deployment and deliberate feature-gate setup. Verify browser CORS, cookies, consent, signed URL, digest readback, database receipt, and cleanup.
3. **Cleanup is required.** Signed URLs last two hours; orphaned quarantine objects and expired reservations require a bounded private retention/cleanup job with safeguards not to destroy lawfully preserved incident records.
4. **Photo review is not implemented.** Pending `ctg_photo_submissions` rows have no `source_asset_id` or `submission_id` in the ordinary founder queue. The safe review worker must attach approved review assets to the existing editor workflow only after actual scanner checks. Do not show originals.
5. **Email follow-up needs design.** Hash-only email identity verifies and rate-limits contributors but does not allow the editor to email a contributor later; store optional encrypted contact information with consent, or a verified secure reply relay.
6. **No public feature flags or database settings changed** beyond developer-only schema. Database remains `mode=controlled, paused=true`. No real photos, acceptances or reservations stored.

### Security checks

The development Supabase security advisor reports `rls_enabled_no_policy` INFO for private service-only photo tables; this is **intentional deny-by-default** and was verified with `has_table_privilege`/`has_function_privilege` checks. It also reports an unrelated warning about leaked-password protection; do not change organization auth settings as part of the photo pilot.

Launch flags required server-side: `CTG_PHOTO_UPLOADS_ENABLED`, `CTG_PHOTO_LAUNCH_READY`, `CTG_PHOTO_PRIVATE_WORKER_VERIFIED`, `CTG_PHOTO_MALWARE_WORKER_VERIFIED`, `CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED`, `CTG_PHOTO_REPORTING_PROCEDURE_APPROVED`, `CTG_PHOTO_ABUSE_CONTROLS_VERIFIED`, `CTG_PHOTO_QUARANTINE_RETENTION_VERIFIED`. All must equal `1`, along with separately configured `CTG_PHOTO_EMAIL_VERIFICATION_ENABLED` and existing production-origin + contributor-DB checks. **No flag may be set based solely on the presence of source code or a passing unit test.**



## Technical malware stage, cleanup and incident-response blueprint (Dec 8, continued)

New on draft PR #74:
- `lib/contributions/photo-clamav-health.ts`: fail-closed local Unix-socket PING and VERSION; validates real ClamAV engine, positive signature DB version and loaded signature publication timestamp (must be no older than 96 hours). Bad reply, dead socket and stale data are rejected. Verified with local fake-socket tests; **no persistent daemon has been deployed**.
- `lib/contributions/photo-malware-stage.ts`: deliberately narrow malware-only scan. Probes fresh clamd **before** fetching a stored private original, verifies photo magic/size/SHA-256 against the verified upload receipt, runs INSTREAM malware scan and persists a clean/blocked technical verdict. No image decoder or general AI call is made at this stage. **Clean stays awaiting_scan and is never content-safety clearance.**
- `lib/contributions/photo-malware-port.ts`: service-only adapter for the isolated development contributor DB, gated by `CTG_PHOTO_TECHNICAL_STAGE_ENABLED=1` and `CTG_PHOTO_UPLOADS_ENABLED=0` (not enabled). The component is a tested library, **not a running worker or scheduler**.
- `docs/contributor/PHOTO_TECHNICAL_MALWARE_ONLY_DEV.sql`: restricted RLS table and RPC for a real malware scan receipt. The RPC verifies actual stored reservation hash, private Storage object existence and signature age, and quarantines a blocked photo; clean does not touch its safety status.
- Founder queue view on draft PR #93 now additionally **requires a matching clean technical malware receipt**, beyond full lawful-content preclearance and safe derivative. The DB test confirms nothing is visible absent real evidence.
- `docs/contributor/PHOTO_EMPTY_RESERVATION_CLEANUP_DEV.sql` and `PHOTO_EMPTY_RESERVATION_CLEANUP_TEST.sql`: dry-run and bounded service-only cleanup for *empty* expired unlinked reservations. Do not automatically delete actual uploaded bytes or incident holds. All tests run inside transaction rollback.
- `ops/photo-malware/docker-compose.staging.yml` + README: reference for isolated official ClamAV daemon with no public port and persistent signatures. A host, worker process, and legally approved separate content-safety procedure are **still required**. No Docker services started and no budget spent.
- `docs/contributor/PHOTO_MANUAL_FIRST_SAFETY_PROTOCOL_DRAFT_2026_12_08.md`: explicit draft of a restricted human-first safety process, incident handling, rights/privacy/withdrawal and possible NCMEC reporting considerations. **Not legally approved.**

The core CI includes `scripts/test-photo-clamav.cjs`, `scripts/test-photo-technical-stage.cjs`, and other photo security tests; official builds, fixture isolation and regression suite pass on the corresponding commits. **Never enable public upload, the new malware stage, image review, or founder preclearance based solely on these unit tests.** No real end-to-end ClamAV service has been exercised with a development storage object. The founder must approve the operational path and legal process before any launch.


## Real ClamAV module integration test verified (December 8, 2026)

**Passing genuine-engine smoke:** https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/48108831545 . Actual production ClamAV scanner and PING/VERSION/loaded-signature-freshness modules ran in a disposable no-network Node probe against a genuine ClamAV 1.5.5 container. A separate no-user-data, temporary signature updater refreshed the official definitions to database version 28205 before offline scanning. Harmless generated PNG -> clean; harmless EICAR antivirus test signature -> blocked. No real or uploaded CTG photographs, Supabase keys or other CTG credentials accessed. The site regression suite also passed at https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/48108843946 .

**Still not complete:** no selected or deployed long-lived worker host, no persistent scheduling/retries, no actual Supabase Storage end-to-end photo, no legally approved human-first unlawful-content response/preclearance, no proof that all safety receipts and authorized sanitized previews can be generated in production, and no founder go-live approval. These cannot be inferred from a successful antivirus integration smoke. Stay Controlled B + paused.


## Credential-gated synthetic development Storage test prepared (December 8)

A new `scripts/photo-dev-storage-smoke.cjs` now provides a **reproducible,
credential-gated** real development-Supabase Storage test for a future trusted
Linux host with the actual ClamAV Unix socket. It refuses production projects,
active upload/review/launch flags, and absent secrets; requires the exact
dev contributor project URL. It verifies the quarantine bucket's private
status and 10 MiB size limit, generates a harmless PNG in memory, uploads and
downloads it via `@supabase/supabase-js`, compares SHA-256, uses the
actual CTG local ClamAV scanner, then deletes exactly the synthetic object
and confirms it is inaccessible. It makes no database photo/rights/approval
records and never generates a public URL.

`scripts/test-photo-dev-storage-smoke.cjs` has offline negative-case
regression coverage for URL/switch/credential gates, public or misconfigured
bucket, stale/unavailable scanner, bad bytes, blocked verdict, failed upload,
and failed cleanup. Automated CI passed after tightening the test assertions:
https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/48114519828 .

`docs/contributor/PHOTO_SYNTHETIC_STORAGE_SMOKE_RUNBOOK_2026_12_08.md`
documents a safe operator-controlled execution, required local environment,
and host criteria. **The actual credentialed storage roundtrip has NOT
executed yet**, because no private persistent ClamAV worker host/secret
environment is available to this chat. Never claim completion of that
integration solely from mocked tests. Existing real-engine *synthetic-only*
scanner integration separately passed in GitHub Actions run #48108831545.

A representative 4 GiB DigitalOcean Basic VM is $24/month (official
published price on December 8, 2026), before taxes/add-ons. No hosting plan
or subscription was purchased or deployed. Keep zero-cost staging preparation
until the founder explicitly approves a host and the independent content-safety
and legal incident response are finalized. Dev DB remains Controlled (B),
paused; no real photo submissions or malware results.

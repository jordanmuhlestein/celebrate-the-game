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

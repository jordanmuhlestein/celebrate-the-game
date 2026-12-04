# CTG Contributor Portal — Phase 1 security and deployment runbook

**Status:** Phase 1 private schema applied and smoke-tested against the isolated development project only. Public app intake remains disabled.
**Production project:** `uvyojkqnuaxxellhomsp` — untouched.
**Development project:** `wkgyajmdxygnbfwxdgrz` — ACTIVE_HEALTHY, quoted incremental project cost $0/month.

## Verified isolated development foundation

CTG's separate Free development project was created in the same `us-east-1` region with no production data or credentials copied. The branch remains Vercel-deployment-suppressed, and existing fixture previews must remain read-only with no Supabase credentials.

Applied the private schema only to the development project under migration `20261204031033_ctg_contributor_portal_private_foundation`. Its canonical portable SQL is checked in at `supabase/migrations/20261204031033_ctg_contributor_portal_private_foundation.sql`. Because the local CLI was unavailable, the filename reuses the migration version issued by Supabase's managed migration history. Reconcile migration history before a future CLI push. Do not auto-apply to the production project.

### Completed tests

1. Confirmed development had zero contributor tables/buckets before migration.
2. Verified five RLS-enabled private tables and a private 12 MiB JPEG/PNG/WebP quarantine bucket.
3. Verified anonymous and normal authenticated roles lack schema usage and direct table privileges; server role retains schema usage.
4. Ran transactional SQL smoke tests: blocked unreviewed publication, evidence tampering, unlicensed/unscanned photos, and republishing after license withdrawal.
5. Verified all synthetic records rolled back: **zero rows** in all five contributor tables.
6. Security advisors identified five informational no-policy RLS notices, expected for intentionally closed private tables. https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy

See `docs/implementation/CTG_CONTRIBUTOR_ENVIRONMENTS_AND_UPGRADE.md` for target separation, server environment guard and future Pro upgrade strategy.

## Data boundaries

- `ctg_contributions` is a non-exposed, dedicated schema. No direct `anon` or `authenticated` grants. Existing CTG school, Experience, photo and feedback tables remain unchanged.
- `contributor_submissions`: limited contributor identity and evidence, review status, hashed status token, timestamp. Contributor-supplied affiliation is unverified data, never an authorization claim.
- `submission_assets`: private object keys, content hash and scan state. Never store public URLs for unreviewed photos.
- `photo_permissions`: append-only, versioned explicit website permission, separate promotional scope and photographer credit options.
- `editorial_reviews`: append-only founder decisions, including individual image-rights approval.
- `submission_events`: append-only events for submission history, spam flags, contact, license withdrawals and publication milestones.
- A private, restricted `ctg-contributions-quarantine` bucket has no anonymous Storage upload or read policy. Only trusted server-side operations may place files there.

## App integration — NOT yet implemented

The server-only input and moderation validator lives in `lib/contributions/serverPolicy.cjs` and the fail-closed target guard in `lib/contributions/targetGuard.cjs`. It has no API endpoint and no connections to Supabase, mail, Auth, Vercel or published content. The forthcoming upload/intake workflow must:

- Authenticate the founder via server-verified identity and an administrator allowlist; never trust unverified JWT user metadata.
- Implement CSRF protection where sessions are used, size limits, submission throttling, bot defenses, strict evidence URL validation and clear abuse handling.
- Strip or restrict EXIF/GPS data, verify actual image magic bytes, scan files for malware and enforce image decompression/pixel limits. Do not trust browser-provided MIME or filenames.
- Store the **exact final approved license wording** accepted at submission, with version, date and affirmative boxes. Do not collect a legal grant using prototype draft wording.
- Return only token-scoped non-sensitive status data to anonymous contributors; never reveal contact info, uploads or internal review notes via tracking links.
- Check that the most recent relevant approval is a real human decision, image rights are cleared, and no consent has been revoked before a separate publishing operation.
- Make AI summaries advisory only. Approval and publishing must remain distinct, separately authorized actions.

## Tests and rollout gates

- `scripts/test-contributor-phase1.cjs` runs in the existing `node --test scripts/test-*.cjs` workflow.
- Static unit tests exercise validation, rights requirements, status tokens and state transitions; SQL source assertions catch accidental exposure. These are **not substitutes for live database access tests**.
- SQL smoke tests and database privilege checks passed. Browser, authenticated-service and end-to-end image-upload abuse tests remain to be built in Phase 2.
- No navigation changes, production migrations, real forms, community recruitment or public upload endpoints are authorized in Phase 1.
- A later PR should implement a private, authenticated founder dashboard and real intake while retaining an explicit off-by-default feature flag.

## Verification and release decisions

**Phase 1 deliverable:** reviewable backend foundation + static tests.  
**Phase 1 verified in dev:** private migration, bucket, privileges, transactional publication and license guards. Live submissions, authenticated reviews and real uploads are separate Phase 2 work.  
**Phase 2:** wire private pilot forms, upload flow, tracking and protected founder review against the approved isolated environment.  
**Public launch:** requires separate founder approval, a security pass, finalized license terms and successful 10–15-person pilot.

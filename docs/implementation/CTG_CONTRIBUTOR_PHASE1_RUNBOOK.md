# CTG Contributor Portal — Phase 1 security and deployment runbook

**Status:** schema and server validation authored on PR #45, **not deployed**.
**Production Supabase project:** do not change it under this work order.
**Founder intent:** one-hour weekly review, founder-only approval, gradual multi-school pilot, and express photo-rights records.

## Important isolation boundary

This GitHub branch is deployment-suppressed. Existing Vercel fixture previews are read-only and intentionally reject all Supabase credentials. They cannot be used to test a writable submission API.

A separately isolated Supabase development project/branch is required for database and storage integration tests. Creating a Supabase development branch may incur hourly charges and **requires explicit cost authorization**. Initial attempted creation was rejected by Supabase's cost-approval gate; no development branch was created, and no production schema modifications were made.

Before database testing:
1. Obtain the Supabase branch/project price and founder's cost approval.
2. Create a new isolated environment using the authorized confirmation mechanism; verify its project reference is not the production reference.
3. Copy no production user data, contributor information, Storage objects, or service credentials into it.
4. Inspect the exact schema SQL in `docs/implementation/contributor-phase1-private-schema.sql`, perform peer/security review, then turn it into a CLI-created migration using `supabase migration new <description>`.
5. Apply and verify **only** against that isolated environment. Run the SQL smoke test in `docs/implementation/contributor-phase1-smoke-test.sql` there. It uses synthetic records and rolls back all changes.
6. Run Supabase security advisors and verify API schemas, privileges, Storage access, and a negative test using anonymous and ordinary authenticated clients.
7. Record test output and approved project reference in the PR before considering any live write path.

The SQL file is deliberately a **reviewed schema draft**, not an executable migration in `supabase/migrations`; it must not automatically apply in any deployment. A local CLI migration was not generated because Supabase CLI is not present in the available runtime.

## Data boundaries

- `ctg_contributions` is a non-exposed, dedicated schema. No direct `anon` or `authenticated` grants. Existing CTG school, Experience, photo and feedback tables remain unchanged.
- `contributor_submissions`: limited contributor identity and evidence, review status, hashed status token, timestamp. Contributor-supplied affiliation is unverified data, never an authorization claim.
- `submission_assets`: private object keys, content hash and scan state. Never store public URLs for unreviewed photos.
- `photo_permissions`: append-only, versioned explicit website permission, separate promotional scope and photographer credit options.
- `editorial_reviews`: append-only founder decisions, including individual image-rights approval.
- `submission_events`: append-only events for submission history, spam flags, contact, license withdrawals and publication milestones.
- A private, restricted `ctg-contributions-quarantine` bucket has no anonymous Storage upload or read policy. Only trusted server-side operations may place files there.

## App integration — NOT yet implemented

The server-only input and moderation validation library lives in `lib/contributions/serverPolicy.cjs`. It has no API endpoint and no connections to Supabase, mail, Auth, Vercel or published content. The forthcoming upload/intake workflow must:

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
- SQL smoke test, database role checks, browser checks and end-to-end upload attacks remain **blocked until isolated database is available**.
- No navigation changes, production migrations, real forms, community recruitment or public upload endpoints are authorized in Phase 1.
- A later PR should implement a private, authenticated founder dashboard and real intake while retaining an explicit off-by-default feature flag.

## Verification and release decisions

**Phase 1 deliverable:** reviewable backend foundation + static tests.  
**Phase 1 not achieved yet:** deployment and dynamic verification in an isolated database, until cost authorization.  
**Phase 2:** wire private pilot forms, upload flow, tracking and protected founder review against the approved isolated environment.  
**Public launch:** requires separate founder approval, a security pass, finalized license terms and successful 10–15-person pilot.

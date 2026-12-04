# CTG Contributor Portal — Environment and upgrade strategy

Updated: December 3, 2026. Status: **development foundation verified; no public intake or production deployment**.

## Current project separation

| Target | Supabase project | Postgres | Intended use |
| --- | --- | --- | --- |
| Production CTG | `uvyojkqnuaxxellhomsp` (Celebrate the Game) | PostgreSQL 17.11 | Existing public schools, Experiences, colors, rivalries, feedback; **not modified** |
| Development CTG | `wkgyajmdxygnbfwxdgrz` (Celebrate The Game - Development) | PostgreSQL 17.12 | Contributor private schema, quarantine bucket, synthetic integration tests |
| Read-only fixture | No Supabase connection by design | None | UI review, offline fixture-only build; never connect credentials |

The new separate development project was quoted at **$0/month** for the current Free organization and created in the same `us-east-1` region as production. Free tier constraints (including possible inactivity pause) apply. A project is not the same as a paid/hourly Supabase Branch.

## Database change reproducibility

- Applied to development only via a named migration `20261204031033_ctg_contributor_portal_private_foundation`.
- Reproducible SQL committed at `supabase/migrations/20261204031033_ctg_contributor_portal_private_foundation.sql`. The version is the identifier returned by the development project's migration history, **not a fabricated identifier**.
- The older `docs/implementation/contributor-phase1-private-schema.sql` is the source design draft; treat the migration as the deployable canonical version.
- Nothing in this pull request automatically runs this migration on `main`, Vercel, or the production Supabase project. Production application must be a separate explicit, verified change.
- When adopting a Supabase CLI workflow, inspect `supabase migration --help` and `supabase migration list` before any push. Current CLI versions (v3+) default to local operations; verify the intended target explicitly.

## Configuration contract for Phase 2

The `lib/contributions/targetGuard.cjs` module is a **server-only, fail-closed guard**. Any future contributor API must invoke it before initializing a privileged DB client or performing any write. These are suggested names for runtime variables, not currently installed secrets:

| Variable | Development | Production after separate release approval |
| --- | --- | --- |
| `CTG_CONTRIBUTOR_WRITES_ENABLED` | `1` after isolated API is ready | `0` until approved |
| `CTG_CONTRIBUTOR_TARGET` | `development` | `production` |
| `CTG_CONTRIBUTOR_PROJECT_REF` | `wkgyajmdxygnbfwxdgrz` | `uvyojkqnuaxxellhomsp` |
| `CTG_CONTRIBUTOR_SUPABASE_URL` | `https://wkgyajmdxygnbfwxdgrz.supabase.co` | `https://uvyojkqnuaxxellhomsp.supabase.co` |
| `CTG_CONTRIBUTOR_PRODUCTION_APPROVED` | unset | `1` only for a specifically authorized release |
| `CTG_CONTRIBUTOR_ALLOW_ISOLATED_PREVIEW` | unset | unset; not used in prod |
| `CTG_CONTRIBUTOR_SUPABASE_SECRET_KEY` | Secret stored only on a trusted development server | Separate production secret stored only on production server |

**Never** use `NEXT_PUBLIC_` variables for contributor service-role/secret keys; never commit credentials or copy production credentials into the development project. Fixture mode `CTG_PREVIEW_FIXTURES=1` or `NEXT_PUBLIC_CTG_FIXTURE_MODE=1` must always reject contributor writes. Vercel Preview must remain isolated unless a separately reviewed, protected, truly independent development deployment is approved.

The helper does not itself implement storage, authentication, networking or API calls; it only enforces the project/environment safety contract. A server-side service-role connection will be written in Phase 2, with independent admin authorization and strict request validation.

## What was actually verified in the development database

1. The independent project was created with `ACTIVE_HEALTHY` status, no existing contributor tables, and no existing quarantine bucket.
2. Migration applied successfully, creating five RLS-enabled tables and a private, limited-size Storage bucket.
3. `anon` and `authenticated` have neither schema usage nor direct read/write privileges to contributor tables; `service_role` has schema usage.
4. Transactional `docs/implementation/contributor-phase1-smoke-test.sql` passed (using synthetic rows, rolled back). Unauthorized unreviewed publication, altered event logs, unlicensed/unscanned photos and withdrawn licenses were rejected.
5. A follow-up database query confirmed all five tables had **zero rows**.
6. The Supabase security advisor returned five **informational** `rls_enabled_no_policy` notices. These are intentional for the inaccessible/private contributor tables; adding public policies would weaken their default-deny design. Recheck before allowing any public API access.
7. No public HTTP upload endpoint, photo publishing pipeline, contributor status endpoint, or authenticated founder UI has been implemented yet.

## Upgrade path: Free to Pro

**Option 1 — Upgrade the current Supabase organization/project in place:** the project reference and Supabase URL remain unchanged, so the contributor data model and app integration do not need a rewrite. Confirm usage limits, plan features, backups, and storage retention before upgrading. The existing migration still documents the schema.

**Option 2 — Migrate to a new paid organization/project:** create the new project, apply the reviewed migrations using Supabase's supported CLI/workflow, verify storage and Auth settings separately, transfer authorized data/assets securely, update server-only credentials and the reviewed target allowlist, run the full security test suite, then cut over with a rollback plan. Do not ever point the developer test environment at production data inadvertently.

**Operational choice:** remain on Free during the small pilot; do not add recurring Supabase Branch compute charges. Review usage and backups before growing public submissions.

## Safety gates before any public contribution forms

- Human founder/editor authenticated and authorized server-side.
- Captcha/rate-limit/abuse protection.
- Restrict submitted photos with magic-byte inspection, metadata stripping, malware scanning, size/pixel limits and individual rights review.
- Finalize photo-license terms and retain exact versioned consent.
- Verify private status links disclose only safe status, never uploader identity or confidential editor notes.
- Separate the editorial approval step from actual publishing. An AI recommendation is never a publication decision.
- Complete protected browser tests, negative authorization tests, security advisor recheck and owner approval before any public rollout.

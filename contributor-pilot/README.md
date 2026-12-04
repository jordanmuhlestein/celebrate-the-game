# Celebrate The Game — Phase 2: isolated contributor pilot

**Status: development implementation and DB integration in progress. NOT public, NOT merged, NOT deployed.**

This is a standalone Next.js app under `contributor-pilot/` so that CTG's existing Vercel Preview builds can remain strictly fixture-only and database-free. The app uses the existing repository's Next.js, React and Supabase JS dependency versions. It is designed to migrate into the main site after successful piloting without changing the underlying private Supabase schema.

## What the pilot does

- Private invitation-only, no-login story/tradition and correction submissions, with an unguessable tracking link and an atomic per-visitor rate limit enforced in the development database.
- Real records in the separately isolated development Supabase project only. Database schema remains private; server-only RPC facade execute grants are limited to `service_role`.
- Google sign-in for the founder via development Supabase Auth (PKCE, browser tokens). Every server request calls `auth.getUser(token)`, checks an actual Google identity, and authorizes the precise user UUID from an environment allowlist.
- Private editorial queue with evidence and source links; approve for draft, research, request information, or decline. **None of those actions publishes a story**. Human review actions are recorded as append-only events.
- Photo upload API, 4 MiB request limit, magic-byte validation, private quarantine and versioned consent records. **Photo uploads OFF by default** until the founder approves final license text and scanning workflow.
- Anonymous status pages use random 256-bit tokens in URL fragments. The fragment is never sent in the initial HTTP request; the page posts the token to a same-origin status endpoint, which returns only the submission's status and timestamps.

## Current verified database

- Production (untouched): `uvyojkqnuaxxellhomsp`
- Development (exclusive target): `wkgyajmdxygnbfwxdgrz`
- Phase 1 migration: `20261204031033_ctg_contributor_portal_private_foundation`
- Phase 2 migration: `20261204031938_ctg_pilot_private_rpc_facade`
- Phase 2 migration applied in the development project. SQL transactional smoke tests verified intake, status, queue, review and denial of browser-role execute privileges, with all synthetic inserts rolled back.

## Local or protected-preview configuration (secrets never committed)

An owner with Supabase and Google Cloud administration access must configure these values **directly in a private local .env.local or Vercel environment settings**, never in GitHub, Slack, screenshots or chat:

| Key | Required | Notes |
|---|---|---|
| `CTG_CONTRIBUTOR_PILOT_ENABLED` | yes | `1` only for approved local/protected private pilot |
| `CTG_CONTRIBUTOR_TARGET` | yes | Must be `development` |
| `NEXT_PUBLIC_CTG_DEV_SUPABASE_URL` | yes | Exactly `https://wkgyajmdxygnbfwxdgrz.supabase.co` |
| `NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY` | yes | Dev project publishable/legacy anon key; *not* the secret key |
| `CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY` | yes | Dev project secret key; **server-only**; never prefix with NEXT_PUBLIC |
| `CTG_CONTRIBUTOR_PILOT_ORIGIN` | yes | Exact app origin (e.g. `http://localhost:3004` or a protected HTTPS preview) |
| `CTG_CONTRIBUTOR_INVITE_SHA256` | yes | SHA-256 hex of a strong, random invitation code distributed only to pilot testers |
| `CTG_CONTRIBUTOR_RATE_LIMIT_SECRET` | yes | Random secret (at least 32 characters) used to HMAC the request's visitor identifier |
| `CTG_CONTRIBUTOR_EDITOR_IDS` | yes | Comma-separated exact Supabase Auth user UUIDs allowed to review (initially founder only) |
| `CTG_CONTRIBUTOR_PHOTOS_ENABLED` | no | Unset or `0` until complete legal and photo safety approval |
| `NEXT_PUBLIC_CTG_PILOT_PHOTOS` | no | Match server flag only after approval |

**Do not set any of these on the CTG main production project.** If Vercel project settings are used, the contributor pilot must be its own project with **Root Directory = `contributor-pilot`**, separate credentials and deployment protection.

### Prepare the invitation hash locally

Use Node's crypto module locally (never share the original invitation code publicly). For example, in a local terminal:

```bash
node -e 'const c=require("node:crypto");const v=c.randomBytes(32).toString("base64url");console.log("Private pilot invitation:",v);console.log("CTG_CONTRIBUTOR_INVITE_SHA256=",c.createHash("sha256").update(v).digest("hex"));'
```

Store the original invitation safely and the resulting digest in the server-only environment variable. Use an equally strong, separate random value for the rate-limiting HMAC key.

## Google sign-in setup (founder action required)

1. In Google Cloud's [Auth Platform](https://console.cloud.google.com/auth/overview), create a Web application OAuth client with a limited test audience.
2. Configure Google redirect URI exactly `https://wkgyajmdxygnbfwxdgrz.supabase.co/auth/v1/callback` (the **development** Supabase project).
3. In [Development Supabase Auth Providers](https://supabase.com/dashboard/project/wkgyajmdxygnbfwxdgrz/auth/providers), enable **Google**, and enter the client ID and secret **directly in Supabase**. Never paste those secrets into ChatGPT or a repository.
4. In [Development Supabase URL Configuration](https://supabase.com/dashboard/project/wkgyajmdxygnbfwxdgrz/auth/url-configuration), permit `http://localhost:3004/admin` for local testing or the precise protected preview callback URL. Do not allow broad wildcards for production.
5. Sign in to `/admin`. If the UUID is not yet allowlisted, the screen provides the signed-in account ID for the owner to enter privately in `CTG_CONTRIBUTOR_EDITOR_IDS`; then reauthenticate.
6. Confirm a Google account that is **not** on the allowlist receives HTTP 403, while the founder can access the review queue. Confirm no account can call service-only Supabase RPCs using a publishable key.

The Google Cloud client is a third-party credential setup step. It cannot be completed without the founder's own Google Cloud permissions and secure OAuth secret entry.

## Run locally

```bash
cd contributor-pilot
npm ci
npm run dev -- --port 3004
```

Open `http://localhost:3004` for invite-only submission, `http://localhost:3004/admin` for Google editorial login, and the `/status#token=...` link returned after submission.

A default install/build with no secrets is safe, but the endpoints will respond 503 until explicitly enabled. The only uploaded assets the code can store are *quarantined*, never marked scanned, clean or published.

## Rollout blockers to resolve before a real invited pilot

- Google OAuth credentials, exact editor UUID, private server secrets, invite code and protected deployment settings must be configured and tested end to end.
- Review and approve precise legal photo licensing, child-image safeguards, malware inspection and EXIF/GPS removal; photo upload remains disabled until then.
- Add Turnstile/CAPTCHA and stronger distributed abuse protection before *public* opening. Invitation code plus DB throttling is only for small protected testing.
- Add optional contributor email acknowledgments and weekly digest after choosing a suitable email provider; status link works without them.
- Integrate approved editorial drafts through the site's existing publishing pipeline **only via a separately reviewed and explicitly authorized release**.
- Phase 2 app must **not** be merged/deployed to CTG production before founder approval, protected browser checks, and independent security audit.

## Free-to-Pro migration

The SQL migrations, identity model and app interfaces do not depend on a billing tier. An upgrade in place should preserve both project references. For migration to another project, replay migrations in order, securely migrate private Storage and authorized data, reconfigure Google OAuth and environment allowlists, and re-run the privilege, upload, moderation and publishing tests before cutover.

## Key official references

- [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
- [Securing database APIs](https://supabase.com/docs/guides/api/securing-your-api)
- [Supabase private bucket access](https://supabase.com/docs/guides/storage/security/access-control)
- [CTG Phase 1 runbook](../docs/implementation/CTG_CONTRIBUTOR_PHASE1_RUNBOOK.md)

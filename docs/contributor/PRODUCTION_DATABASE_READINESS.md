# CTG Contributor Database — Deployment Decision & Readiness

**Status:** Design, verification and review only. No additional project has been created, no production keys configured, and no live submission or publishing changes made.

## Verified current environment (December 4, 2026)

- Supabase organization: **Celebrate the Game**, Free plan.
- Active projects: primary CTG website (`uvyojkqnuaxxellhomsp`) and the standalone contributor **development pilot** (`wkgyajmdxygnbfwxdgrz`).
- Both projects belong to the same existing Free organization in `us-east-1`.
- Dev pilot: two expected fictional test records, six private RLS-enabled tables, private photo quarantine bucket, anonymous and authenticated roles denied direct contributor table privileges; five RPC functions executable only by the privileged server role.
- The live school/Experiences database remains separate and untouched.
- Supabase's Free plan allows two active Free projects. A third active project in the same Free organization is not a free entitlement; paid options must be separately approved. Do not create any project or change subscription without founder consent and a displayed quote.

## Two deliberate paths

**A. Continue on Free (recommended for now).** Finish the 8–15-person private pilot using the *existing dedicated development project* and the already tested, protected `contributor-pilot/` application. No extra project, no production connection, no synthetic data migrated to any public system. Pilot invitations remain limited; no photographs. Do not connect the live CTG website to this development project or make production visitor submissions until a separate release approval.

**B. Activate a separate production contributor project later.** Founder chooses a Supabase organization and explicitly approves any incremental recurring cost before creation; use `us-east-1` consistent with both CTG projects unless a legal/data-residency reason requires otherwise. The new project must contain *only* contributor records and identity. Apply the canonical isolated schema and RPC migrations in a reviewed, target-specific process. Enable Google Auth specifically for that project and register/verify the founder's new project-specific Auth UUID and exact Vercel origin. Never reuse a development JWT or service-role key.

Do not treat Free-to-Pro as requiring an application rewrite; the database contract and server integration were designed for this decision to be made later.

## Canonical schema to reproduce when a new project is approved

Source migrations, already proven on the dedicated development project, reside on the contributor-pilot branch (PR #46):
1. `supabase/migrations/20261204031033_ctg_contributor_portal_private_foundation.sql` — private schema, six? initially five data tables, RLS, append-only editorial events, publication gating, private photo bucket.
2. `supabase/migrations/20261204031938_ctg_pilot_private_rpc_facade.sql` — sixth table (atomic rate windows), five privileged RPCs, browser-role execute revocations.

**Target warning:** These are historical dev migrations, not permission to run them on production. Review and label them for a *new contributor-only database*, update the runbook, check existing migration history, and use the currently supported Supabase CLI/API migration workflow. Never apply to `uvyojkqnuaxxellhomsp` (the live CTG website).

A read-only readiness query is stored in `docs/contributor/contributor-db-readiness.sql`. Run it against the *proposed dedicated project* after applying the migration; every row must pass. Then independently inspect Security Advisor warnings and API-schema exposure.

## Production dashboard architecture

- Keep the editor UI behind a separate protected Vercel deployment, not an unguarded public page.
- Founder signs in through Google Auth for the **same contributor database** the dashboard reads. Allowlist the precise provider-verified UUID *from that project*, never an email text match or client metadata claim.
- The backend verifies access tokens server-side on every request and checks the founder-only allowlist; only the server uses the privileged key to read/update editorial records. Human approval-for-drafting does **not** publish.
- Avoid blindly retargeting the existing dev-only dashboard: its code intentionally hard-pins the development ref and forbids production. Build/review a production-specific configuration with independently issued keys, launch guards and origin checks.
- Preserve exact URLs in Supabase Auth > URL Configuration and Google Console; avoid wildcard redirects, leaked OAuth secrets, or cross-project cookie sessions.

## Before enabling real public submissions

- Founder agrees to recurring billing (if any), organization and project region; obtain service credentials through secure console only.
- Schema and facade verified by read-only SQL and transactional rollback tests; RLS, grants and storage privacy independently reviewed.
- Baseline production status queue starts empty, without fictional test content.
- Rate limit and spam protection tested with adversarial inputs. Pilot invitation hash is never rendered in browser bundles, and invitations can be revoked/rotated.
- The approved mission pledge is required server-side, not just displayed on the form. No misleading institutional endorsements or personal attacks.
- Test accountless tracking, token lifetime, status privacy, founder dashboard authentication, and 8–15-person pilot capacity.
- Human review and editorial publication are distinct. Photo uploads, licensing and scanning remain **off** until separately approved.
- Founder explicitly approves main branch merge and live launch; no production variables or deployments before then.

## Verified source references

Phase 3: draft PR #51; isolated pilot: draft PR #46; prior read-only visual prototype: draft PR #49; tracking Issue #48.

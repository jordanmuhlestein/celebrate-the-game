# Phase 3 — First-party contributor integration

## Scope and current protection

This branch is not main and is excluded from automatic Vercel deployment by vercel.json. Main CTG uses read-only fixture builds in Preview. The contributor preview supports school and article links but cannot write to a database. The new intake library is replaced with a deny-all, credential-free module in fixture builds so that the existing compiled-output scan remains effective.

## Fan-facing behavior

- CTG-branded /contribute page with story/tradition, correction, and unavailable photograph options.
- School profiles and articles carry contextual links to the page, with school name and canonical CTG article URL preselected. Links appear in fixture previews but remain hidden in live Production until CTG_CONTRIBUTE_LINKS_ENABLED is explicitly set.
- Human-centered contribution promise: celebrate generously, tell the truth, respect everyone. Personal attacks and deliberate misrepresentation are not acceptable; difficult history can be shared with evidence and care.
- No account required. Identity and email optional. Pilots require a private invitation code. The form requires contributor acceptance of the respect and truthfulness standard.
- On acceptance, a private 30-day receipt links to /contribute/status with the token only in the fragment. Status is queried by POST; the database stores a token hash.

## Back-end architecture and safety

- Two new APIs: POST /api/contribute and POST /api/contribute/status. GET fails with 405. Every action is server-side, origin-validated, non-indexed, no-store, size-limited, and fail-closed.
- Production-only gate CTG_CONTRIBUTE_INTAKE_ENABLED=1 and CTG_CONTRIBUTE_MODE=pilot. VERCEL_ENV must equal production. Fixture mode and nonproduction Vercel environments are denied.
- A dedicated contributor Supabase project is required for eventual production intake. It must differ from both CTG's primary production database and the currently isolated development project. No new database project has been provisioned and no production credentials have been added.
- Server secret, HMAC rate-limit secret, and SHA-256 invite hash must all be configured privately after separate approval. The backend calls the reviewed ctg_pilot_enqueue and ctg_pilot_get_status RPC contracts.
- The browser never receives Supabase service-role or secret credentials. Photographs have no upload endpoint. Publication requires independent human editorial approval; this code cannot publish.
- The endpoint has rate-window control in the contributor database, origin verification, a hidden spam-trap field, input validation, and restricted pilot invitations. Full public launch requires additional anti-bot and abuse safeguards not yet implemented.
- The development-only contributor pilot and founder's protected dashboard remain separate; the required production contributor project/migrations, editor access plan, and environment configuration are future release gates.

## Follow-on release gates

1. Confirm all regression checks, fixture-build scan, TypeScript and lint pass on the exact branch.
2. Review the protected, read-only preview on desktop and mobile, including school/article prefill and the new private status page.
3. Arrange a separate contributor-only production database, inspect RLS/RPC grants and migration provenance, and establish secure founder review access without trusting the separate development project's identity tokens.
4. Complete stress, bot, invitation, spam, and privacy tests before enabling any production-write feature flag.
5. Test with approximately 8–15 trusted fans from multiple schools, and confirm moderation takes roughly an hour per week.
6. Seek explicit founder approval to merge, enable links, set server credentials, and run any production pilot. These are independent approvals.
7. Plan photograph submissions only after rights/license versioning, moderation, child privacy, and private image screening have been reviewed.

References: Issue #48, draft PR #49, draft PR #46, and docs/SAFE_PREVIEWS.md.

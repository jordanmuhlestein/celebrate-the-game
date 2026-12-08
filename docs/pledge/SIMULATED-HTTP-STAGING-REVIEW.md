# Respectful Fan Pledge — production HTTP simulation and staging readiness

**December 7, 2026 | Draft PR #89 | NO PRODUCTION AUTHORIZATION**

## Scope and isolation

The **proposed** production HTTP layer is `lib/pledge/production-http.mjs`. It is a standard Request/Response handler with three injected dependencies: a production-policy environment, a database adapter with Supabase-like `rpc`, and a client connection identity supplied by a trusted hosting adapter. It deliberately has no imports of `@supabase/supabase-js`, no environment-secret reads, no fixture school catalog and **no imports from active Next.js pledge routes**.

The suite `scripts/test-pledge-production-http.cjs` starts a localhost HTTP server. It simulates a *canonical HTTPS reverse proxy* and invokes the proposed handler with a synthetic configuration and an **in-memory fake database** implementing the expected RPC semantics. The test harness derives the connection identity from its local socket; client-supplied `x-forwarded-for` does not control its rate-limit buckets. No real production or development Supabase keys are used.

**This tests HTTP behavior and the contract with a simulated RPC adapter. It does not demonstrate live Supabase/PostgREST permissions, a true Vercel TLS/proxy trust boundary, or an end-to-end deployed production recording flow. Actual database concurrency is now separately tested using disposable PostgreSQL 17 (see below).**

## Test matrix (CI-gated)

The suite exercises:

- Disabled feature gate: public counts and recording return 503; mock DB never called, no cookie issued.
- Missing/forged `Origin`, incorrect `Host`, unverified www host, and HTTP downgrade: recording returns 403 before RPC.
- First anonymous pledge: 200, HMAC-only database inputs, 256-bit receipt, `Secure; HttpOnly; SameSite=Lax` host-only cookie; safe count response.
- Duplicate receipt: `already_recorded`, no new pledge, no repeat cookie issuance.
- Favorite teams: reject missing/invalid receipt, preserve punctuated canonical slugs, deduplicate, save/replace/clear; database adapter (not dated snapshot) validates membership.
- Unknown school rejected without changing previous favorites; current draft returns a generic HTTP 503 for a database membership exception rather than a targeted 400 — **review user-facing error mapping before launch**.
- Unexpected input fields, malformed JSON, invalid slugs, 13 team entries, oversized payloads, unsupported content type: rejected without touching database.
- Rate limiting: ten new pledges per connection/hour; 11th returns 429, with no receipt; forged `x-forwarded-for` does not alter the trusted test bucket.
- Missing trusted client identity, RPC failures and invalid/missing counters: fail closed with no receipt cookie.
- Prove the proposed handler is not wired to deployed routes.

See GitHub Actions `Validate site` for the actual result of `node --test scripts/test-*.cjs`. If current-commit CI has not completed, do **not** claim these test cases passed.

## Staging availability check

The Supabase account currently exposes two project records: `Celebrate the Game` (production, `uvyojkqnuaxxellhomsp`) and `Celebrate The Game - Development` (`wkgyajmdxygnbfwxdgrz`). A read-only `list_branches` check on the development project returned an **empty list**. No third independent staging database or branch was identified.

Given the founder's cost-conscious preference and explicit production protections, **no new Supabase project or development branch was created**, and no production migration or secrets were provisioned. The previously completed SQL transaction-only test on the development database was rolled back, with zero residual test objects/records.


## Independent disposable PostgreSQL 17 — completed December 7, 2026

- New [SQL staging script](../../scripts/check-pledge-postgres-staging.mjs) and [GitHub Actions job](../../.github/workflows/pledge-postgres-staging.yml) run against an **ephemeral local PostgreSQL 17 container**, never a CTG Supabase project or its secrets.
- The script refuses to run except with `GITHUB_ACTIONS=true`, `PGHOST=127.0.0.1`, and the exact disposable test database name; it rejects Supabase/project environment variables.
- The **first test attempts the untouched guarded proposal and confirms PostgreSQL refuses to apply it**. Only afterward does the script derive a transient in-memory copy with the execution blocker stripped, install it in the empty throwaway database, and exercise the real DB functions.
- Tests succeeded for real role/RLS privileges; server-role access; canonical punctuation; live table membership invalidation; first record/duplicate/count; invalid/overlimit school rejection; 16 parallel duplicate receipts, 15 parallel rate-limited receipts, and simultaneous favorite replacement.
- [Staging workflow run](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47972864536) completed the database test step successfully. This is **independent PostgreSQL functional testing, not a fully running Supabase stack**.
- Production data, dev data and Vercel deployments remain unchanged; no third Supabase project was created.

## Independent staging/release review — open gates

The following are **not complete**, and are required before final production enablement:

1. **Independent database staging:** **partially closed** — a disposable PostgreSQL 17 service in GitHub Actions now installs a transient, explicitly unguarded copy of the reviewed SQL in an empty test database, and tests real role permissions and concurrent transactions. It does **not** replace Supabase-specific PostgREST HTTP tests, SQL security review, or a CLI-generated staging migration. The guarded SQL file in Git remains untouched.
2. **Security/permissions:** **disposable PostgREST HTTP role tests passed** with synthetic `anon`, `authenticated`, and `service_role` tokens and PostgreSQL 17. See [PostgREST and Vercel boundary review](POSTGREST-AND-VERCEL-BOUNDARY-REVIEW.md). Hosted Supabase-specific gateway behavior remains untested until an independently approved staging migration.
3. **Concurrency:** **database scenarios passed** in PostgreSQL 17: 16 parallel duplicate receipts record once, 15 parallel fresh receipts yield 10 recorded/5 limited, and parallel favorite-team replacements remain atomic. Live school membership changes were tested sequentially; simultaneous school deletion/selection and real hosting-HTTP contention are still outstanding.
4. **Verified hosting boundary:** review and test Vercel's actual trusted client address source, canonical HTTPS proxy headers and Host/Origin behavior; no client-supplied forwarded header may affect rate limiting. The current production Vercel custom domain is `celebratethegame.org`.
5. **Product decisions:** confirm anonymous receipt deletion/retention policy, correct public count wording, error messaging for invalid schools, and proportional rate limits for school/campus/shared family IPs.
6. **End-to-end integration:** wire routes **only after** staging review/approval. Confirm the feature remains disabled in production on a staged build, and run approved canary checks without adding test pledges to the public tally.
7. **Independent review and go/no-go:** have the production SQL, rate/IP trust boundary and privacy plan reviewed separately; obtain founder approval before migration, secrets, deployment/merge and switch enablement.

## Current safety guarantee

The newly staged handler is **unwired**. `app/api/pledge/route.ts` and `app/api/pledge/teams/route.ts` still use only `developmentPledgeEnabled()`, which denies writes in Vercel production. The SQL proposal retains its leading `RAISE EXCEPTION` execution-blocking guard. No developer is authorized to remove these safeguards merely because simulation tests pass.

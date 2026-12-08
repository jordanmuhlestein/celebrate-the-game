# Respectful Fan Pledge — isolated SQL validation record

**Date:** 2026-12-07
**Status:** Completed transaction-level functional test of the guarded production SQL proposal. **Not a production launch approval or a fully independent staging environment.**

## Test boundary

- **Tested on:** Celebrate The Game — Development, Supabase ref `wkgyajmdxygnbfwxdgrz` ONLY.
- **Source:** `docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql`, as present in draft PR #89. The source remains protected by a `RAISE EXCEPTION` execution blocker, and is not a migration.
- **Test adaptation:** Programmatically transformed the source within an isolated transaction:
  - `ctg_pledge` private schema -> `ctg_pledge_prod_test` (not the existing development pledge tables).
  - Production function names -> `*_prod_test` in `public` (transient and uncommitted).
  - `public.schools` -> a transaction-local `ctg_pledge_prod_test.test_schools` table with five representative valid school slugs, including the unusual `miami-(ohio)` and `san-jose-state-`.
  - Replaced only the protective blocker **in the transient test command**, not in GitHub. Replaced final `COMMIT` with `ROLLBACK`.
- **Atomicity:** One SQL session executes `BEGIN;` -> test schema/roles/functions -> anonymous pledge behavior assertions -> `ROLLBACK;`. No production SQL was sent to production Supabase. No Vercel or live website changes.

## Test results

| Scenario | Result |
|---|---|
| New private affirmation starts empty | PASS |
| All 3 private tables have row-level security enabled | PASS |
| `anon` and `authenticated` cannot execute checked privileged RPCs | PASS |
| `service_role` can execute the recording RPC | PASS |
| First HMAC receipt records one pledge, count becomes 1 | PASS |
| Same receipt is idempotent (already_recorded, count stays 1) | PASS |
| Favorite teams save 3 canonical schools, including punctuated slugs | PASS |
| Favorite selection replacement returns one current selection | PASS |
| Invalid/unrecognized live school selection is rejected | PASS |
| More than 12 submitted team slugs is rejected | PASS |
| Rate limit allows 10 fresh receipts for one hourly bucket and rejects the 11th | PASS |
| Aggregate count includes only the 11 successful distinct pledges | PASS |
| Final transaction ends in `ROLLBACK` | PASS |

**Post-rollback independent verification in development:**
`residual_test_schemas=0`, `residual_test_functions=0`, `dev_pledges=0`, `dev_favorites=0`, `dev_rate_windows=0`.

## Important limitations and remaining gates

- This was **an isolated transactional test in the existing development project**, not a fresh, independent Supabase staging project or true production environment.
- To keep it safe and self-contained, the live `public.schools` dependency was replaced by a mock table with representative canonical slugs. It establishes that the SQL validates against its table at write time; it does not verify behavior against real production school permissions, triggers or migrations.
- It did **not** simulate simultaneous HTTP requests, real production cookies, proxy headers, school deletions during a concurrent transaction, or network errors.
- Direct `anon`/`authenticated` PostgREST requests and full RPC permission matrix should still be tested in dedicated staging with isolated credentials; SQL grants were inspected, but this test does not replace external access tests.
- Before removing the SQL blocker, require independent SQL/security review, a CLI-generated migration tested in disposable staging, live-directory integration, credential-backed HTTPS/Origin testing, retention/abuse policy decisions and explicit founder approval.
- Production backend remains unconnected to public pledge API routes. No production table, environment variable, switch or migration has been created.

**Result:** Production SQL proposal passed the scoped transactional tests; production readiness remains **blocked on independent staging and approval**, not on the functional behaviors covered here.

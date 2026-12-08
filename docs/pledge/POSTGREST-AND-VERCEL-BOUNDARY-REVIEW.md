# Pledge production review — PostgREST permissions and Vercel client identity

**December 7, 2026 | Draft PR #89 | Review only: NOT a release approval**

## 1. Disposable PostgREST HTTP permissions: VERIFIED

The GitHub Actions workflow `.github/workflows/pledge-postgres-staging.yml` uses a disposable PostgreSQL 17 service and the official PostgREST v14.18 container. The workflow installs a **transient copy** of `docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql` in its empty disposable DB **only after independently confirming the unchanged source refuses to execute** due to its protective exception.

The test `scripts/check-pledge-postgrest-http.mjs` signs synthetic short-lived JWTs with a CI-only secret. It connects via actual local PostgREST HTTP, without Supabase cloud projects, keys, or user information.

**[Successful run — December 7, 2026](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47973317329)** verified:

- `anon` and `authenticated`: **cannot call** count, record, or favorite-team RPCs (six rejected requests) and **cannot read** the private affirmations table (two more rejected requests).
- Invalid JWT: rejected.
- Synthetic `service_role`: can call the authorized aggregate count, record a pledge, receive duplicate-detection result, save favorite teams using canonical punctuation, and replace favorites.
- Favorite-team SQL rejects schools absent from the current test `public.schools` table; private tables are not exposed directly even to `service_role` via the public PostgREST schema.
- Original production SQL guard, RLS, role grants, and database concurrency checks also passed in that disposable run.

**Limit:** This closes the **disposable PostgREST HTTP role-permission** check, not real Supabase's hosted gateway, API key management, tenant roles or live production integration. No production Supabase schemas or data were changed.

## 2. Vercel identity and proxy trust: DOCUMENTED, NOT YET VERIFIED LIVE

The Vercel project `celebrate-the-game` was inspected read-only. It is a Next.js project, its only verified custom domain is `celebratethegame.org`, and `trustedIps.enabled` is currently `false`. This last setting controls Vercel's *Trusted IPs deployment-protection feature*, not the existence of its front-door proxy or a guarantee about visitor-IP headers.

**Official Vercel Request Headers documentation:** https://vercel.com/docs/headers/request-headers

- Vercel describes `x-forwarded-for` as the visitor's public IP and says normal requests routed through Vercel have that header **overwritten to prevent IP spoofing**; Enterprise Trusted Proxy configurations require different review.
- `x-vercel-forwarded-for` is a Vercel-provided variant and may be preferable to `x-forwarded-for` if another proxy layer is involved, subject to deployed-environment verification.
- `host` represents the requested deployment domain, and `x-forwarded-proto` represents the forwarded protocol.

**Security policy for the future integration:**

1. Continue to require the verified canonical origin `https://celebratethegame.org` and exact matching Host/HTTPS; never permit preview, `www`, third-party hosts, or an unverified proxy by default.
2. **Do not take `trustedClientId` from untrusted user JSON, arbitrary `x-forwarded-for` on an unverified host, or an arbitrary user-supplied `x-real-ip`.** The draft `production-http.mjs` accepts an injected identity so tests can run, but no Next.js route currently supplies one.
3. Before wiring a live adapter, verify the **actual deployed Vercel request boundary** with a safe, disabled-feature canary that reports only boolean/format outcomes, not IP addresses or forwarded header contents. Compare direct requests and forged client-supplied forwarded headers. Confirm custom-domain, proxy, and Vercel runtime behavior with official documentation.
4. On any missing, multiple, malformed, or unverified forwarded identity: **fail closed without recording**, rather than treating client-supplied values as distinct rate-limit identities.
5. After obtaining a validated client address in server-only code, HMAC it into an hourly bucket. Never log, return, or persist raw IP addresses. Avoid overaggressive blocking on shared family, campus, carrier-NAT or public Wi-Fi connections; founder approval of rate thresholds is outstanding.
6. If the verified Vercel trust boundary changes (custom proxy, alternate hostname, enterprise proxy), rerun the tests and update the allowlist before enabling the switch.

**Do not claim the live Vercel client-IP test is complete.** It requires a safe approved deployment context; nothing here authorizes a deployment or route wiring.

## 3. Remaining founder/launch gates

- Reviewed and staged Supabase-specific credentials/gateway tests, including true project-level PostgREST behavior after an independently approved migration; **no production schema exists yet**.
- Production Next.js route wiring **only after** the separate production security review, deletion/retention policy, acceptable shared-connection rate limits, and explicit founder approval.
- Disabled-feature live Vercel client-identity/Origin test without exposing actual addresses or enabling writes.
- Separate production migration approval, feature-switch enablement, end-to-end canary, and release decision.

**No live site, project settings, production secrets, Supabase tables, or production recording were changed.**


## December 7 staged adapter update (does not close the live boundary gate)

A production request adapter has now been staged with strict single-address validation from \`x-vercel-forwarded-for\` and an additional \`CTG_PLEDGE_PROD_PROXY_VERIFIED\` switch. The adapter is referenced by the production-capable Next.js POST routes, but remains impossible to use unless all of its off-by-default production, count and proxy settings are deliberately enabled. The old "no route wiring" description refers to the earlier review revision and is superseded.

Neither the actual live Vercel proxy behavior nor hosted Supabase integration has been verified by these changes. **The proxy switch must stay unset** until the no-write Vercel trust boundary canary passes and the founder approves the integration. This is deliberately stricter than relying solely on the documented headers.


## Vercel no-write diagnostic — staged for controlled preview test (December 7, 2026)

This stage adds `/api/pledge/proxy-diagnostic` (GET/POST). It has **no Supabase import, keys, database read, write, receipt cookie or user identity storage**. It returns only booleans about the request's transport boundary. No IP, IP hash, cookie, request headers or origin string are returned. All responses have `private, no-store` and `noindex` headers.

**Opt-in conditions:** diagnostic is 404 by default. It only responds when Vercel runtime has `CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED=1` and `VERCEL_ENV` is `preview` or `production`, and `CTG_PLEDGE_PROD_ENABLED` is **not** `1`. The separate `CTG_PLEDGE_PROD_PROXY_VERIFIED` launch gate remains unset. Never activate either toggle based only on tests run in GitHub Actions.

Diagnostic booleans:
- `httpsUrl` and `httpsForwarded`: actual request and Vercel TLS forwarding.
- `singleValidVercelIp`: the same strict validator the staged write adapter uses, requiring one IP and `x-forwarded-proto=https`.
- `standardForwardedIpMatches`: standard and Vercel forwarder representations agree.
- `canonicalHost`: access through `celebratethegame.org` (expected **false** on a preview URL).
- `sameOrigin`: only true when a POST request explicitly supplies the canonical HTTPS Origin and Host (expected false on normal GET or preview).
- `forgedProbeIpSeen`: true if a request reaches the function with our fixed reserved test value `203.0.113.253` in a forwarded-IP header. A real Vercel edge should overwrite client-sent spoofing; a true result is a **failed security gate**.

### Safe Vercel canary sequence — NOT YET PERFORMED
1. Use a specifically approved Vercel *isolated preview* (or unassigned production-like staging deployment). Confirm that the exact reviewed commit is deployed, the preview's built-in data fixtures are active, and no pledge production secrets or recording flags are present. Do not change the live domain routing.
2. Enable the **diagnostic-only** variable on that isolated deployment; confirm it does not set any pledge receipt or mutate any database. Do not enable any pledge recording or count switch.
3. GET the diagnostic over HTTPS: verify TLS booleans, valid single client address, and forwarding agreement. Confirm no raw values in the response or Vercel logs.
4. POST with the browser's real Origin to test normal header handling; in production-like canary only, verify canonical Host and Origin. Preview host will intentionally fail these production-specific checks.
5. Make a *separate* GET with deliberately forged request headers `x-forwarded-for: 203.0.113.253` and `x-vercel-forwarded-for: 203.0.113.253`. **Require `forgedProbeIpSeen=false`** and a valid Vercel-supplied IP before trusting those headers. If true, stop and investigate; do not authorize any writes.
6. Disable the diagnostic variable and verify the endpoint returns 404. Keep `CTG_PLEDGE_PROD_PROXY_VERIFIED` unset until independently reviewed live evidence and founder signoff. Never leave the diagnostic publicly accessible indefinitely.

The diagnostic also has a pure Node regression suite and a fixture HTTP smoke test, but those are **simulation only**. The Vercel project previously had automatic preview deployments disabled; no preview is presumed to exist. No deployment, environment variable, production SQL, or custom domain was changed by this work.

Relevant official documentation: https://vercel.com/docs/headers/request-headers .


### Automatic diagnostic expiration

The diagnostic now also requires `CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL` as a Unix epoch **milliseconds** timestamp strictly in the future and no more than one hour away. Once expired, every request returns 404 even to an old retained deployment. This is a defense-in-depth cutoff, not an excuse to leave the preview opt-in variable enabled. Set the diagnostic back to `0` after the short canary test; never set pledge recording switches or service-role credentials on the preview. The private production domain is unaffected.


## Actual protected Vercel preview canary — December 8, 2026 UTC

**Deployment (preview only):** `dpl_3cEydx9ECiv2kTyC8ASR5fL3CcZh` at `https://celebrate-the-game-q96jiagzs-jordan-dec4.vercel.app`, exact reviewed commit `77eb19adac75f00a82889f2f9b667e618860d9f0`. The project remains associated with the same GitHub repository. The deployment is a protected `.vercel.app` preview, not the production domain; nothing was promoted or merged.

**Observed through Vercel's authenticated URL fetch:**
- `GET /api/pledge/proxy-diagnostic`: HTTP 200 with `httpsUrl=true`, `httpsForwarded=true`, `singleValidVercelIp=true`, `standardForwardedIpMatches=true`, `canonicalHost=false`, `sameOrigin=false`, `forgedProbeIpSeen=false`. The two `false` host/origin checks are expected on a preview hostname and normal GET. The response included `private, no-store`, `noindex, nofollow`, and no raw visitor IP or credentials.
- `GET /pledge`: HTTP 200; fixture-based pledge page rendered.
- `GET /api/pledge`: HTTP 503 (`Pledge recording is not yet available`).
- `GET /api/pledge/count`: HTTP 503 (`Pledge count unavailable`).
- GitHub CI on the same exact commit: [site/regression/fixture PASS](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985452747), [visual/print PASS](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985452759), [disposable PostgREST PASS](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985452820).

**Cleanup:** the temporary preview-branch environment variable `CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED` was changed back to `0` and `CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL` reset to `0` for all subsequent builds. The already-built preview may retain its deployment-time snapshot of the diagnostic values until the hard-coded deadline **2026-12-08 05:12:53 UTC**, at which time it automatically responds 404. Vercel's preview protection remains in place. No production pledge configuration, keys, Supabase tables, domain aliases, recording or count flags were changed.

**Important limitations, not yet approved:** the authenticated fetch did not permit custom forged-header requests or an explicit browser-Origin POST. Therefore `forgedProbeIpSeen=false` in the ordinary GET **is not evidence that spoofing was prevented**. The RFC5737 injected-header challenge is still outstanding. The canonical production Host/Origin behavior also cannot be verified on this preview URL. Do **not** enable `CTG_PLEDGE_PROD_PROXY_VERIFIED` or pledge recording from this result. Separately confirm the production-domain proxy boundary (ideally via a no-write unassigned production-stage canary) and complete a vetted migration and production integrations before release.


## Verified Vercel forged-header challenge — December 8, 2026 UTC

**This section supersedes the earlier "forged header test outstanding" statement.**
A second *protected, fixture-only preview* deployed reviewed Git commit `f75b6c53b226f5288ff214327941c84135a249e9` to Vercel deployment `dpl_EeFhfLf7J2WeD1MNVbKkhx9bVNPW` at `celebrate-the-game-kbw8nuaji-jordan-dec4.vercel.app`. The independent executable used a temporary, narrowly scoped share link and an isolated Vercel sandbox with a restricted outgoing-domain allowlist. No production domain was assigned or promoted, and no production database was accessed.

Actual HTTPS requests to the deployed Next.js diagnostic, not simulated requests:
- **Unmodified GET:** HTTP 200; `httpsUrl`, `httpsForwarded`, `singleValidVercelIp`, and `standardForwardedIpMatches` all `true`; `forgedProbeIpSeen=false`.
- **GET with client-supplied `x-forwarded-for: 203.0.113.253` AND `x-vercel-forwarded-for: 203.0.113.253`:** HTTP 200 with the exact same safe booleans, including `forgedProbeIpSeen=false`. Vercel **overwrote the forged address fields** in this tested preview configuration.
- **POST with forged `Origin: https://celebratethegame.org`, `X-Forwarded-Host: celebratethegame.org`, and `x-forwarded-proto: http`:** HTTP 200 diagnostic; Vercel retained a valid HTTPS forwarding value and the application correctly returned `canonicalHost=false`, `sameOrigin=false` on the preview hostname. Spoofing origin or forwarded host could not make the preview appear to be the production host.
- **Production pledge POST** and **favorite-team POST** on preview: both HTTP 503, no storage/recording enabled.
- **CI on source commit `f75b6c5`:** [site validation](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916043), [disposable Postgres/PostgREST security](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916070), and [visual/print](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47985916055) all passed.

**Cleanup confirmed:** the deployment-specific share link was revoked without regeneration, the two preview-branch diagnostic environment variables were reset to `0`, and the nonpersistent sandbox was deleted. The immutable preview's own diagnostic is additionally hard-disabled at its original expiry **2026-12-08 04:36:59 UTC**. The previous deployed snapshot may still answer an authenticated request before that expiry, but the temporary share link is revoked. No production environment variables were set.

**What this closes:** forged-IP-header handling and fail-closed preview Host/TLS tests under actual Vercel routing. **What this does NOT close:** canonical Host/Origin verification on a deployed production-domain request (the preview hostname must return false), actual hosted production Supabase gateway integration, independent final security audit, retention policy, rate limits for shared campus networks, and production migration/launch approval. Keep `CTG_PLEDGE_PROD_PROXY_VERIFIED` unset until the final production-domain trust check is independently reviewed.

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

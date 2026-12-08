# Respectful Fan Pledge — privacy, retention and shared-network policy review
**December 8, 2026 | PR #89 | Proposed policy only — no launch approval**

## What the service would actually keep

| Information | Where | Proposed lifetime | Public? |
| --- | --- | --- | --- |
| Random 256-bit pledge receipt | HttpOnly, Secure, SameSite=Lax browser cookie | Up to 180 days; browser may remove earlier | No |
| HMAC of that receipt, pledge version, timestamp | Private `ctg_pledge.affirmations` | **Approved: while counted, until receipt-backed withdrawal** | Only anonymous aggregate count |
| Optional list of up to 12 school slugs | Private `ctg_pledge.favorite_schools` linked to receipt HMAC | Same as corresponding pledge; automatically deleted on withdrawal | No |
| Hourly HMAC rate bucket derived from verified network address | Private `ctg_pledge.rate_windows` | Aim ~48–49 hours, **only if hourly cleanup is installed and monitored** | No |

The application does **not** ask for a name, email, account, public profile or school verification. Repeated clicks from the same browser receipt are idempotent: they do not increase the total. It does **not** store raw IP addresses, but rate-window HMACs are still pseudonymous technical data. Never call the whole service "tracking-free" or claim that every pledge is a distinct verified person.

An anonymous visitor who clears cookies or changes browsers may create another receipt. The scoreboard is therefore **pledges recorded**, not individually verified fans.

## Retention gap — launch blocker, not just a documentation issue

The current guarded SQL removes rate windows older than 48 hours **opportunistically, only upon new pledge submissions**. A quiet service cannot honestly promise deletion at 48 hours. A hosted scheduler is needed for ongoing expiry.

The production Supabase project currently has PostgreSQL 17.11 and `pg_cron` available (version 1.6.4), but the extension is not installed. A separate, **guarded and non-executable** plan is in `PROPOSED-HOURLY-RATE-RETENTION.sql`. Once separately approved and tested, it would delete records older than 48 hours at minute 5 each hour, for an ordinary lifespan around 48–49 hours. The database privileged owner must schedule it; inspect `cron.job_run_details` and alert on failed runs. No cron, extension, job, or production pledge table was installed during this review.

The current per-submission opportunistic delete may remain as a fallback but **must not be described as a retention guarantee**.

## Shared household, campus and stadium connections — launch blocker

**Approved starting policy (staged, not live): 250 new pledges per verified network address per hour.** The founder selected the higher shared-network limit to welcome fans on household, campus, school-assembly and stadium connections. An IP address is not a person, and multiple people can legitimately share one connection. A repeat submission from an existing receipt does not consume another allowance.

The guarded production SQL and regression tests now use **250/hour** directly. The disposable PostgreSQL scenario tests 260 distinct receipts on one shared connection (250 recorded, 10 rate-limited), plus simultaneous genuine submissions and idempotent retries. The approved limit balances welcoming groups against basic abuse; it is not evidence that all 250 pledges represent different people. Very large school or stadium events may still exhaust the cap. Monitor aggregate `429` error rates without logging raw visitor IPs, and review the limit if legitimate groups are affected.

The limit is approved, **but no production recording is authorized**. Before launch, finish approval of the user-facing shared-connection error message and operational response to false positives. Do not introduce a separate low 10/hour limit in another code path.

## Deletion and user control — staged, not yet launched

The draft now includes a **two-step browser-receipt withdrawal feature**. Only when recording is expressly enabled would a small, optional link appear below the pledge and scoreboard. Choosing it requires explicit confirmation; it sends no names, email, public profile, or raw receipt in the body. The server reads the existing secure HttpOnly browser receipt, verifies it via HMAC, and calls the protected `ctg_pledge_withdraw_prod` RPC. The database deletes the one matching pledge and cascades removal of its optional favorite schools, lowering the public aggregate by one. A repeat withdrawal is harmless. The browser receipt is cleared **only after a successful database response**; failures preserve it for retry. Cross-site requests, malformed bodies, and anonymous PostgREST access remain blocked. In fixture preview and when production recording is off, withdrawal returns 503.

**Important limit:** This only works if the browser still holds the original receipt (currently set for up to 180 days). Because no name/email/account is collected, CTG has no reliable way to find a specific pledge if that receipt is lost or has expired. Never claim that a fan can prove ownership through a message or simply by describing their school. The site remains available to fans who choose not to sign or who withdraw.

### Approved retention decision — December 8, 2026 (not launched)

The founder approved retaining a private HMAC receipt and any optional favorite-team selections **while the pledge remains counted**, deleting both when a fan withdraws through the original browser receipt. Pledge records are not automatically erased after 180 days; only the browser's secure receipt cookie has that maximum age. The scoreboard represents the count of outstanding anonymous pledge records, **not** a verified unique-person count. Withdrawals remove a pledge from that current total. No names, emails, accounts, or public signer list are permitted.

**Lost-cookie limitation accepted for disclosure:** If the browser deletes the cookie, the visitor changes devices, or the cookie expires, we cannot identify the original pledge without collecting identifying information. There is no name/email lookup or guaranteed per-person deletion in that situation. A fan who returns from the **same browser while its receipt survives** can check whether the pledge is already counted, see a disabled "already counted" button, and choose to withdraw using that receipt.

This decision is about the eventual data/UX policy. It does **not** authorize activating production recording, applying the database proposal, or claiming that the site has a verified count of unique humans.

## Anti-spam protection without identifying fans

**Staged, not active:** The original server-only receipt remains the authoritative deduplication key. PostgreSQL has a uniqueness constraint and a transaction-scoped receipt lock: simultaneous retries with the same receipt count once and do not consume repeated shared-network attempts. The client refuses rapid duplicate submissions, checks the original browser's receipt status before enabling the pledge button again after a refresh, and on compatible secure browsers uses a short-lived same-origin **Web Lock** to serialize first-time submissions across multiple open tabs. Inside the lock, it rechecks the server receipt before any new recording. This adds no tracking cookie or browser fingerprint; older browsers fall back to server-side receipt uniqueness and the 250/hour shared-network cap. The status RPC returns only a boolean to the server (never an individual pledge row) and is not callable directly by anonymous or signed-in browser roles. If the status service is unavailable, the button stays disabled rather than assuming no prior pledge.

The previously approved **250 new pledge receipts per verified network per hour** remains an upper bound for new records. There is no permanent device fingerprint, compulsory account, or CAPTCHA at launch. A person can still clear cookies or switch browsers/devices, so the counter must **never** be promoted as one pledge per uniquely verified human. If manipulation appears, review aggregate rate-limit/error patterns and consider a privacy-assessed bot challenge before introducing more restrictive network controls that could exclude schools and stadiums.

## Release checks

- Confirm the production domain Host/Origin and trusted Vercel proxy behavior on an unassigned production-like canary.
- Confirm all production SQL remains guarded/unexecuted until explicitly authorized.
- Independently review security-definer function owners, PostgREST execute grants, RLS, private schema, cookie handling and SQL race tests.
- Verify the approved 250/hour shared-network cap in staged SQL, the deployment, and concurrency tests; approve the shared-connection error message and a way to respond to legitimate rate-limit reports.
- Confirm scheduled expiry on an isolated hosted Supabase staging project, including an intentionally old bucket and evidence of successful pruning.
- Review public copy explaining the **approved** receipt retention and browser-cookie limitations; verify that the same-browser already-counted status prevents repeat-button use after refresh.
- Confirm no real or synthetic pledge has been published or counted before launch; obtain explicit final go/no-go approval.

This document prepares decisions; it does not authorize a migration, environment toggle, public deployment, or collection of pledge data.

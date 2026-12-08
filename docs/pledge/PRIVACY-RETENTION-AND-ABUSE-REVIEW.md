# Respectful Fan Pledge — privacy, retention and shared-network policy review
**December 8, 2026 | PR #89 | Proposed policy only — no launch approval**

## What the service would actually keep

| Information | Where | Proposed lifetime | Public? |
| --- | --- | --- | --- |
| Random 256-bit pledge receipt | HttpOnly, Secure, SameSite=Lax browser cookie | Up to 180 days; browser may remove earlier | No |
| HMAC of that receipt, pledge version, timestamp | Private `ctg_pledge.affirmations` | Until an approved withdrawal/deletion policy applies | Only anonymous aggregate count |
| Optional list of up to 12 school slugs | Private `ctg_pledge.favorite_schools` linked to receipt HMAC | Same as corresponding pledge | No |
| Hourly HMAC rate bucket derived from verified network address | Private `ctg_pledge.rate_windows` | Aim ~48–49 hours, **only if hourly cleanup is installed and monitored** | No |

The application does **not** ask for a name, email, account, public profile or school verification. It does **not** store raw IP addresses, but rate-window HMACs are still pseudonymous technical data. Never call the whole service "tracking-free" or claim that every pledge is a distinct verified person.

An anonymous visitor who clears cookies or changes browsers may create another receipt. The scoreboard is therefore **pledges recorded**, not individually verified fans.

## Retention gap — launch blocker, not just a documentation issue

The current guarded SQL removes rate windows older than 48 hours **opportunistically, only upon new pledge submissions**. A quiet service cannot honestly promise deletion at 48 hours. A hosted scheduler is needed for ongoing expiry.

The production Supabase project currently has PostgreSQL 17.11 and `pg_cron` available (version 1.6.4), but the extension is not installed. A separate, **guarded and non-executable** plan is in `PROPOSED-HOURLY-RATE-RETENTION.sql`. Once separately approved and tested, it would delete records older than 48 hours at minute 5 each hour, for an ordinary lifespan around 48–49 hours. The database privileged owner must schedule it; inspect `cron.job_run_details` and alert on failed runs. No cron, extension, job, or production pledge table was installed during this review.

The current per-submission opportunistic delete may remain as a fallback but **must not be described as a retention guarantee**.

## Shared household, campus and stadium connections — launch blocker

**Approved starting policy (staged, not live): 250 new pledges per verified network address per hour.** The founder selected the higher shared-network limit to welcome fans on household, campus, school-assembly and stadium connections. An IP address is not a person, and multiple people can legitimately share one connection. A repeat submission from an existing receipt does not consume another allowance.

The guarded production SQL and regression tests now use **250/hour** directly. The disposable PostgreSQL scenario tests 260 distinct receipts on one shared connection (250 recorded, 10 rate-limited), plus simultaneous genuine submissions and idempotent retries. The approved limit balances welcoming groups against basic abuse; it is not evidence that all 250 pledges represent different people. Very large school or stadium events may still exhaust the cap. Monitor aggregate `429` error rates without logging raw visitor IPs, and review the limit if legitimate groups are affected.

The limit is approved, **but no production recording is authorized**. Before launch, finish approval of the user-facing shared-connection error message and operational response to false positives. Do not introduce a separate low 10/hour limit in another code path.

## Deletion and user control — still needs a design decision

The draft currently has **no self-service withdrawal/deletion route** and no authenticated way to associate a person with a lost receipt. Because no email/name is collected, a lost browser cookie cannot later establish which record belonged to the visitor. Do not promise a personalized deletion workflow that does not exist.

Options for future approval: receipt-cookie-authenticated withdrawal while the cookie is present (must decrement the scoreboard safely and delete favorite teams), or an explicit limited-retention pledge record policy. Define the process, human-facing copy, and any legal/privacy disclosures before a general public launch. Avoid adding account creation or mandatory email capture.

## Release checks

- Confirm the production domain Host/Origin and trusted Vercel proxy behavior on an unassigned production-like canary.
- Confirm all production SQL remains guarded/unexecuted until explicitly authorized.
- Independently review security-definer function owners, PostgREST execute grants, RLS, private schema, cookie handling and SQL race tests.
- Verify the approved 250/hour shared-network cap in staged SQL, the deployment, and concurrency tests; approve the shared-connection error message and a way to respond to legitimate rate-limit reports.
- Confirm scheduled expiry on an isolated hosted Supabase staging project, including an intentionally old bucket and evidence of successful pruning.
- Approve clear copy saying what data is retained, the scoreboard's meaning and how deletion/withdrawal is handled.
- Confirm no real or synthetic pledge has been published or counted before launch; obtain explicit final go/no-go approval.

This document prepares decisions; it does not authorize a migration, environment toggle, public deployment, or collection of pledge data.

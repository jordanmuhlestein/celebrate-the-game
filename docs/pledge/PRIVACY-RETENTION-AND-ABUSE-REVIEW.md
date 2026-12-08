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

The current SQL cap is **10 new pledges per verified network address per hour**. While protective against basic spam, it risks blocking genuine students, families, tailgaters and entire shared Wi-Fi networks. IP addresses do not identify individual people.

**Recommendation for founder approval:** increase the starting limit substantially (a provisional 250 new receipts per verified network address per hour is a candidate, **not an approved threshold**), preserve per-receipt idempotency so retries cost no new attempt, and monitor aggregate `429` rates without collecting raw addresses. At large stadiums even 250 may be insufficient; if abuse becomes an issue, introduce risk-based protection rather than a tiny blanket cap that excludes enthusiastic communities. This is a tradeoff, not proof of unique fans or total bot resistance.

Before launch, explicitly approve the threshold and message shown when many fans share a network. Run tests for both a busy legitimate connection and a scripted burst; only then change the guarded SQL and its matching concurrency assertions. Do not activate the current 10/hour limit as the final policy by accident.

## Deletion and user control — still needs a design decision

The draft currently has **no self-service withdrawal/deletion route** and no authenticated way to associate a person with a lost receipt. Because no email/name is collected, a lost browser cookie cannot later establish which record belonged to the visitor. Do not promise a personalized deletion workflow that does not exist.

Options for future approval: receipt-cookie-authenticated withdrawal while the cookie is present (must decrement the scoreboard safely and delete favorite teams), or an explicit limited-retention pledge record policy. Define the process, human-facing copy, and any legal/privacy disclosures before a general public launch. Avoid adding account creation or mandatory email capture.

## Release checks

- Confirm the production domain Host/Origin and trusted Vercel proxy behavior on an unassigned production-like canary.
- Confirm all production SQL remains guarded/unexecuted until explicitly authorized.
- Independently review security-definer function owners, PostgREST execute grants, RLS, private schema, cookie handling and SQL race tests.
- Approve a shared-network limit and ensure the staged SQL and concurrency tests agree.
- Confirm scheduled expiry on an isolated hosted Supabase staging project, including an intentionally old bucket and evidence of successful pruning.
- Approve clear copy saying what data is retained, the scoreboard's meaning and how deletion/withdrawal is handled.
- Confirm no real or synthetic pledge has been published or counted before launch; obtain explicit final go/no-go approval.

This document prepares decisions; it does not authorize a migration, environment toggle, public deployment, or collection of pledge data.

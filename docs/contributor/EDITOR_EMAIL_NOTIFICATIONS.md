# CTG founder notification emails — activation checklist

**Release status: code prepared; outbound mail remains OFF by default.** Do not merge to public `main` or configure a sender without verifying the remaining gates.

## Requested behavior
- An immediate, best-effort email to the founder after a public text contribution is durably enqueued.
- A Friday moderation digest at **16:00 UTC** (9 a.m. MST / 10 a.m. MDT), with counts for new-in-seven-days, awaiting review, needing follow-up and ready-for-draft.
- Both messages link only to `https://editor.celebratethegame.org/admin`, which remains a separate protected app.
- No contributor name, email, story content, photo, private review note, status receipt or database secret is included in an email.
- No automatic publication or changes to the main CTG school/content database.

## Email sender configuration (production environment only)
Resend is the proposed email delivery service, not a configured/approved account yet. Verify sender domain ownership and review pricing/limits before activation. Configure these as **Vercel Production environment** variables on the public `celebrate-the-game` project. Do not paste secrets in issues, commits, pull requests or this chat:
- `RESEND_API_KEY`: private key created by the Vercel Resend Marketplace integration; alternatively `CTG_EDITOR_RESEND_API_KEY` can be set manually. Never use `NEXT_PUBLIC_`.
- `CTG_EDITOR_EMAIL_FROM`: a plain address such as `notifications@verified.example.org` (the actual domain must be verified by the provider).
- `CTG_EDITOR_EMAIL_TO`: the founder's preferred private recipient address.
- `CTG_EDITOR_NOTIFICATIONS_ENABLED=1`: set **only after** dry-run verification, sender verification and founder approval.
- `CRON_SECRET`: a strong random secret for Vercel cron authentication (at least 24 characters); store in Vercel Production only.

The code makes no email API calls unless every notification variable is present and the runtime is production. If email delivery fails, a valid contribution remains successfully stored; errors are logged without email addresses or secret values. This is **best effort**, not guaranteed delivery or an outbox. To guarantee an email for every event, implement a transactional outbox and retry processing in the dedicated contributor project after a separate database migration review.

## Friday digest scheduling
`vercel.json` schedules `/api/cron/editor-digest` at `0 16 * * 5` (UTC Friday). Vercel cron invokes the **production deployment only**; preview deployments never run the schedule. The endpoint requires `Authorization: Bearer <CRON_SECRET>`, production environment, and the isolated contributor DB configuration. Do not bypass Vercel protection or add public cron access exemptions. The digest uses an email-provider idempotency key per UTC Friday to minimize duplicate sends. The current queue RPC caps the digest sample at **70 most recent records**; email discloses that limit explicitly.

## Testing / rollout
1. Run tests for production-only mail gate, no mail content leakage, fail-open intake after successful enqueue, cron secret rejection, preview isolation, and JSON cron schedule.
2. Confirm Vercel plan permits the Friday cron and that the protected production endpoint can be reached by Vercel Cron without relaxing deployment protection.
3. Verify the sender domain and inbox, opt in to sender delivery, and send a synthetic email from a controlled test; verify mailbox receipt and no duplicate sends.
4. Run an authenticated test for Friday digest against a fixture environment without reading/sending real contributor PII. Confirm counts and access-denied tests.
5. Deploy through the protected `main` release rules only after CI passes. Retain `CTG_EDITOR_NOTIFICATIONS_ENABLED` as an immediate kill switch.
6. Monitor delivery and rate limits before turning up announcements. Never expose contributor submission contents by email.

## Privacy and operations
Keep provider credentials server-only. Confirm the provider's data processing terms, sender verification, deliverability, and billing before making notifications live. The public form must continue accepting contributions even if the notification service experiences an outage.

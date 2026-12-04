# CTG contributor text-only public beta — approved release candidate

## Founder decision (2026-12-04)
No volunteer-recruitment prerequisite. Open the CTG-branded first-party submission form for all fans at `https://celebratethegame.org/contribute`. **No account, no invitation code**. Limit launch to traditions, firsthand memories, and corrections. The approved mission promise remains required for every submission, enforced by the server. Every new contribution enters a private editorial review queue and has a 30-day private status link; nothing is automatically published. Keep photography disabled until rights and safety gates are separately reviewed.

## Data and cost decision
Use the **already isolated Supabase contributor project** (`wkgyajmdxygnbfwxdgrz`) as a dedicated contributor-only production store to avoid a third paid project. Its identity is distinct from the CTG school/Experience content production project (`uvyojkqnuaxxellhomsp`); the live site's existing source client and secrets must not be replaced. This is an intentional change from PR #51's former new-project-only gate. A second explicit environment acknowledgment is required.

Before live activation: archive the three known synthetic test submissions, preserve audit history, close old public pilot access and invalidate shared pilot invitations, verify security and privacy. Human founder dashboard retains authenticated/editor-only access in its separately protected project. Do not grant authenticated or anonymous users direct SQL table or privileged RPC access.

## Defense-in-depth
- Production only: `CTG_CONTRIBUTE_MODE=public_beta`, `CTG_CONTRIBUTE_INTAKE_ENABLED=1`, `CTG_CONTRIBUTE_REPURPOSED_DB_APPROVED=1`.
- Production only: exact canonical `CTG_CONTRIBUTE_SITE_ORIGIN`, separate server-only `CTG_CONTRIBUTE_DB_SECRET_KEY`, `CTG_CONTRIBUTE_DB_URL`, `CTG_CONTRIBUTE_RATE_SECRET`. No contributor credentials in `NEXT_PUBLIC_` or Preview.
- Keep `CTG_CONTRIBUTE_LINKS_ENABLED=1` server side to add contextual school/Experience/rivalry invitations. The live UI stays hidden if not enabled.
- Server checks same-origin POST, content type, 18KB body cap, required mission agreement, input length, link count, and hidden honeypot.
- Database applies an **atomic six-submissions-per-IP-per-hour** limit to an HMAC-derived IP digest. No raw IP is stored. Configure an additional narrowly scoped Vercel WAF POST rule for API request volume and monitor the queue.
- Private status uses a random 256-bit receipt token in an URL hash fragment (never server logs), looked up server-side via hashed token. Status route is noindex.
- Strictly no photo upload handler, and app rejects photo submissions.
- Existing Next.js Fixture Preview isolation must remain unchanged: preview routes alias contributor intake to a deny-all stub and contain no writable database secrets.

## Release sequence
1. Validate PR checks, fixture isolation, auth and WAF rules; see GitHub draft PR for release candidate.
2. Verify all Supabase RLS/RPC permission checks and service key handling; archive pilot tests without losing audit history.
3. Disable old fan pilot alias's protection bypass; protect founder dashboard.
4. Configure production-only Vercel contributor environment variables, without modifying the existing CTG content client.
5. Merge approved release changes into protected main; verify Vercel production READY and smoke-test first-party submit/status/queue from a browser; roll back or turn off intake on any anomaly.
6. Start with quiet contextual school links and `/contribute` page. Track moderation minutes and spam burden. No new volunteer testing or photo workflow required for text beta.

Do not claim publicly live until deployed, a synthetic on-site POST has been verified, the synthetic record archived, and both live intake and status endpoints are confirmed. Maintain kill switch by unsetting CTG_CONTRIBUTE_INTAKE_ENABLED and redeploying / using firewall rule if needed.

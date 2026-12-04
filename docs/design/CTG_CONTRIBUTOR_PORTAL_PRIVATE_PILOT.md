# CTG Contributor Portal — founder-approved direction and private pilot

Status: **PRIVATE DESIGN PROTOTYPE ONLY; NO LIVE SUBMISSIONS** (December 3, 2026).

## Product decisions (12 answers)

1. Everyone can contribute without an account. Contributor identity and school affiliation are optional; institutional endorsement must be verified before any official claim.
2. Guided forms handle stories, memories, traditions, corrections, history, rivalries, colors and photographs.
3. Founder time budget is approximately one hour per week. Future delegation may reduce this.
4. Founder alone moderates for now; no volunteers will be recruited during pilot. Design future role separation but do not grant roles now.
5. Friendly confirmation, private status link and optional email updates; automated clarification requests later.
6. Optional photo credits and acknowledgments at launch; contributor profiles/recognition are deferred and conditional on actual growth.
7. Documented, explicit nonexclusive photo license, clear uses and optional expanded promotional permission. Human review for photos of minors.
8. Central contribution page and subtle contextual invitations, not a prominent homepage launch.
9. Founder-only review dashboard, AI-assisted prioritization, weekly digest, reversible spam quarantine, batch actions. AI NEVER publishes.
10. Evidence-based factual verification: attributed memories are distinct from historical claims.
11. Two-stage pilot: trusted private testers, then approximately 10–15 contributors from multiple schools including rivals.
12. Intro: “Every School Has a Story. Help Us Tell It.” Three entry choices: story/tradition, photo, correction.

## What this PR actually includes

- Fixture-only contribution experience at `/contribute` showing guided form fields, photo rights choices and a non-submitting review state.
- Fixture-only editorial dashboard **design** at `/admin/contributions-preview` using three explicitly synthetic submissions, filters, simulated triage and no persistent state.
- Fails closed (404) outside `NEXT_PUBLIC_CTG_FIXTURE_MODE=1`.
- No Supabase schema changes, storage buckets, authentication, emails, API mutation endpoints, publication pipeline, or production deployment.
- This branch has Vercel automatic deployment explicitly disabled, preserving existing restrictions.

**Neither preview is a working submission backend.** The form never stores text or files and clearly tells the visitor that this is a demonstration.

## Production architecture after the visual pilot

- Use a separate isolated test Supabase project for integration testing, with synthetic schools and no shared production secrets. Existing fixture builds cannot connect to Supabase and MUST remain read-only.
- Create `contributor_submissions`, `submission_assets`, `submission_permissions`, `submission_events`, and `editorial_reviews`; leave existing `feedback`, `experiences`, and `experience_photos` intact.
- Use server-side validated public endpoints with anti-bot protection, file-size and MIME/magic-byte checks, request throttling, and strict request limits. Never put a service-role or secret API key in the browser. No public listing of submissions.
- Store every new photo only in a **private quarantine bucket**, with image sanitization/security scanning and metadata stripping before editorial display/publishing. Public media is a separate post-approval operation.
- Persist versioned, individually recorded photo license acceptance, photographer attribution choice, scope of website use, separate optional promotional use and withdrawal/takedown workflow. University marks and photos with children require independent review.
- For anonymous contributors use unguessable, individually scoped status tokens stored hashed server-side; private status pages must reveal only safe status information, not other submissions or personally identifying data.
- Founder-only editor sessions must be server-authenticated and authorized against an administrator allowlist or non-user-editable app metadata; never trust user metadata as authorization.
- Editorial queue states: received → needs information / research / ready for review → approved / declined → published (separate operation). Retain an audit trail; no AI auto-approval.
- Send only optional email messages and a weekly digest when infrastructure is verified. Limit AI cost, keep source ledgers, and use human publication decisions.
- Upgrade the existing `/feedback` path or forward existing contextual links *only after* the new workflow is secure and approved.
- Include a complete accessibility audit, negative authorization tests, upload-abuse tests, and production-isolation tests before any deployment.

## Pilot exit criteria

- Founder can triage representative submissions in about one hour weekly.
- 100% of published photos have verified license records, and every published contribution has a human approval event.
- No unauthorized reads or mutations of private submissions or uploaded assets.
- At least 80% of invited testers can complete their intended form without assistance.
- Founder approval required separately to enable real intake and to announce public availability.

## Security notes

- Read-only fixture preview should remain isolated by `next.config.ts` and `docs/SAFE_PREVIEWS.md` restrictions.
- Do not enable this branch's deployments or introduce writable preview credentials without a second, explicit review.
- Any legal license text is **draft wording** and requires final founder review before live collection.

## Useful source files

- `app/feedback/page.tsx`: existing browser Supabase feedback form.
- `components/FeedbackButton.tsx`: existing contextual correction link.
- `docs/editorial/CTG_EDITORIAL_VOICE_AND_VISUAL_STANDARD.md`: CTG's governing editorial standard.
- `docs/SAFE_PREVIEWS.md`: read-only fixture isolation rules.

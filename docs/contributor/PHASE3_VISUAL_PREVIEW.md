# Phase 3: first-party contributor page — read-only visual review

Related: GitHub Issue #48; draft PR #46 (isolated development contributor pilot).

## Scope of this branch

- A first-party `/contribute` page with CTG's heritage-teal, brass and ivory design.
- Interactive choice among story/tradition, correction, and photograph; photograph remains a deliberately unavailable option.
- Optional school and canonical article URL prefill via `?school=...&type=correction&article=...`, with article URL limited to the CTG HTTPS domain.
- Optional contributor identity and contact preference. Submission is deliberately **disabled**; no fetch calls, database writes, uploads, credentials or email.
- HTML metadata instructs search engines not to index this design preview.
- No navbar, school profile, article, feedback route, or production data path modifications.

## Review steps

1. Review `/contribute` in a read-only fixture environment; the page itself is not linked into primary navigation.
2. Toggle each of the three contribution types. Verify that corrections show a CTG article URL and photographs show the disabled rights-and-safety explanation.
3. Check desktop and mobile widths; keyboard tab, focus indicators and accessible headings.
4. Try query-prefill: `/contribute?school=Brigham%20Young%20University&type=correction&article=https%3A%2F%2Fcelebratethegame.org%2Fschools%2Fbrigham-young`.
5. Confirm the submit button is disabled and nothing leaves the page.
6. Verify fixture-build checks (`npm run lint`, `npx next typegen && npx tsc --noEmit`, `node --test scripts/test-*.cjs`, `CTG_PREVIEW_FIXTURES=1 npm run build`, `node scripts/check-fixture-build.mjs`).

## Safety

- Branch `feature/ctg-contribute-ui-review-2026-12-03` explicitly disables automatic Git deployment in `vercel.json`. Do not merge into `main` or enable a hosted deployment without reviewing and maintaining the fixture-isolation contract in `docs/SAFE_PREVIEWS.md`.
- An eventual live submission endpoint must use authenticated server-side moderation logic with separated production and development environments, anti-spam and CSRF protections, a private receipt, and human review; **do not** point the public web app at the development database.
- Photo uploads require separate approved copyright/license wording, image safety inspection and human moderation before being enabled.
- Keep founder review authorization restricted to Google-verified UUIDs; never give `service_role` or secret keys to the browser.

## Acceptance / rollout

After founder approves the visual page: implement school/article entry points and a vetted backend bridge on separate, testable changes; invite a small group of 8–15 testers, confirm moderation fits ~one hour a week, and release in stages without automatic publication.

## Mission-aligned contributor promise

The page presents a prominent contributor promise immediately above the design preview form: **“Celebrate generously. Tell the truth. Respect everyone.”** It welcomes joyful traditions, firsthand memories, thoughtful corrections and honestly described difficult history, while explicitly rejecting personal attacks, put-downs and deliberately misleading claims. The guidance applies equally to players, coaches, officials, fans, teams, schools and conferences. This is intended as welcoming editorial guidance, not an attempt to erase historically difficult but sourced truths.

When Phase 3 submission intake is enabled, carry this promise into the actual submission form and editor-facing moderation instructions. Publication remains an editorial decision; none of the preview actions write to a database.

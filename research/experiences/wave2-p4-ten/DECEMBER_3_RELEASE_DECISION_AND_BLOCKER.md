# Wave 2 — release decision and protected-branch blocker

**Date:** December 3, 2026. **Scope:** 30 Experience articles across 10 Power Four schools.

## Founder direction

After review of the ten-school samples and previous progress, the founder said: **“OK. looks good. lets move forward.”** This authorizes continued release preparation and a normal protected deployment when applicable checks and editorial gates are satisfied. It does **not** authorize overriding repository protection or ignoring the previously reported reader-formatting defect.

## Verified release progress

- [Draft PR #42](https://github.com/jordanmuhlestein/celebrate-the-game/pull/42) has **both** GitHub workflows green on final clean-teaser commit `d5333fc3f1845ea936ee0ca2309eaed14ca434fe`:
  - Validate site: lint, TypeScript, regression tests and fixture isolation
  - Visual QA — isolated school profiles: successful build, offline checks and screenshots
- Its code is intentionally **not deployed** from the deployment-suppressed review branch. These checks validate fixture behavior but do not constitute a human inspection of all 30 individual pages.
- Ten JSON staging files contain **30 unique article slugs, three per school, clean full-sentence card descriptions, 300–500 story words, explicit paragraph breaks, no photos and no publication permission**.
- Production SQL inspection found **zero conflicts** for the 30 proposed slugs; no records for these ten schools. The prior series of published IDs ends at 321.
- [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40) is the minimal paragraph-renderer improvement needed to prevent a repeat of the live Yosef single-text-block defect. Existing checks passed; protected merge **returned GitHub HTTP 405** because **2 of 4 required status checks are expected**. A focused paragraph regression test was added in commit `e687d3fde9f80e58bc506bc232778e3726973901`, and its CI was triggered. Do **not** force-merge or disable branch safety.

## Required owner action if PR #40 remains blocked

Open the repository [Settings / Rules / Rulesets](https://github.com/jordanmuhlestein/celebrate-the-game/settings/rules), find the rule targeting `main`, and inspect **Require status checks to pass**. Compare required check names and source app identity with actual GitHub Actions jobs on [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40): **Lint, types, and regression tests** and **Fixture preview isolation**, plus any expected visual QA or Vercel deployment checks. Correct stale or nonexistent required checks *only after confirming their legitimate replacement names or re-establishing their producer*. Keep the appropriate branch protection; do not remove checks just to bypass it.

## Publication checklist

1. Green PR #40 regression/preview checks; normal protected merge and Vercel production READY.
2. Verify paragraphs and linked Experience cards on public production pages from prior Wave 1, especially `/experiences/appalachian-state-yosef`.
3. Finish unresolved source-level editorial exceptions, notably Seminole Tribe partnership wording, Oregon Duck/Disney IP, accurate game-day route details, and Georgia Tech historical date ambiguity; user approves any substantive deviations.
4. Build guarded 30-row production transaction from `release-staging/*.json`, revalidate all IDs/slugs, assert zero conflicts, and store backup and precise rollback targets. Use naturally generated Experience IDs and re-read production state immediately before any write.
5. Insert only licensed text and source links, **no image URLs, audio or logos**, and verify exactly three active entries per school.
6. Review on phone and desktop that all 30 articles have multiple readable paragraphs, and that no metadata or half-sentence teaser appears.

**Current decision:** Content is staged, tests green on PR #42, PR #40 is still awaiting protected merge. **Do not publish the 30 records before paragraph rendering is live and verified.**

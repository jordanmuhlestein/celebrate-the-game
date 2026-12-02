# Celebrate The Game — Published Rivalries Release Audit

**Review date:** December 1, 2026 (America/Denver)  
**Status:** Release audit completed at repository/deployment/code and targeted editorial level. **NOT** a live-browser screenshot pass or exhaustive second archival verification of every claim. No production mutation or deployment was performed.

## Exact production baseline

- Vercel project: `celebrate-the-game`, project ID `prj_6U5iRD68HcGryspko4wRPi7xMSJI`
- Production deployment ID: `dpl_7y1pra1BTNKg4ncxb52KpGurXZqB`, `READY`, targeting `production`.
- Deployed git commit and main branch both **`2f7ece98f50ae7b4c808eece733005f3379f2e66`** (Wave 5 release).
- Production aliases include verified `celebratethegame.org`, plus `celebrate-the-game-jordan-dec4.vercel.app` and `celebrate-the-game-git-main-jordan-dec4.vercel.app`. Vercel reported `aliasError: null`.
- Historical Vercel production releases: Waves 1–3 (30) commit `e1f7f7d`; an intervening factual-corrections release `54e1478`; Wave 4 (+10) `fe2b23e`; Wave 5 (+10) `2f7ece9`.
- The page reader could **not directly load the live custom domain** in this session. These results are grounded in deployment metadata and the *exact deployed source SHA*, not a claim of visual inspection of the public website.
- Vercel runtime-error aggregation returned **no errors** in a 24-hour selected-window query; 30-minute recent `error/fatal` runtime log query returned **no entries**. This is not a full traffic/error audit: 24-hour raw runtime log query failed because the plan's log retention is shorter.

## Inventory and technical consistency: PASS for inspected code

| Property | Observed | Disposition |
|---|---|---|
| Long-form research features | Exactly **50** JSON article IDs across Waves 1–5, exactly 10 per wave | PASS |
| Older short histories | **12**: two pilot and ten expanded | PASS; these deliberately have no 300–500 word article routes |
| Total rivalry records | **62 unique IDs** in the live `allVerifiedRivalries` registry | PASS |
| University profiles in published reviewed registry | **102** distinct canonical slugs | PASS; 36 remaining profiles not yet promoted to public registry |
| Long article length | All 50 between **333 and 422 words** by whitespace-delimited paragraph join | PASS |
| Article shape | All 50 have at least five nonempty feature paragraphs | PASS |
| Source references | **209 source-link entries / 208 unique HTTPS URLs** across seven registry TS modules | PASS format only; **not** link-health verification for all URLs |
| Pair fields | All 62 have source references, titles, statuses, two-member `schools` arrays, highlights and historical notes | PASS |
| Key/route links | `/rivalries/[id]` statically generates 50 JSON article IDs; school rivalry cards link to canonical article ID only when article data exists | PASS by source inspection |
| Source-display behavior | Article source list and historical notes render in page; card details also disclose sources/notes | PASS by source inspection |
| Image rights | Article route and rivalry card are color/typography based, with no university-owned photo inserted by the rivalry components | PASS for those inspected components, NOT complete website rights audit |

**Architecture inspected:** `lib/rivalries/verifiedPilots.ts`, `expandedPairs.ts`, `wave{One..Five}Pairs.ts`, `featuresWave{One..Five}.json`, `fullArticles.ts`, `app/rivalries/page.tsx`, `app/rivalries/[id]/page.tsx`, `app/schools/[slug]/SchoolRivalriesSection.tsx`, `app/schools/[slug]/page.tsx`, regression scripts, and historic Wave 1–5 editorial handoffs.

## Prioritized findings

### P1 — Protect the production release branch

**Finding:** GitHub `main` is **unprotected** (`protected: false`, required status checks enforcement `off`). Prior historical release messages state that three checks passed, but current branch settings do not enforce them for *future* pushes/merges. This is a release-control risk, not evidence current articles are bad.

**Recommendation:** Require PR review and the three real GitHub validation checks on `main`, disallow force pushes/deletion, and enforce merge permissions appropriate for founder owner. Verify settings after applying. **Do not edit branch protection without owner authorization.**

Evidence: GitHub `GET /repos/jordanmuhlestein/celebrate-the-game/branches/main`, December 1, 2026; production verified matching main commit.

### P2 — Separate editorial voice from the research process in several *published* full articles

**Finding:** At least seven published feature bodies contain phrases about the CTG publication process rather than speaking naturally to a fan. Confirmed examples:
- `apple-cup`: “For Celebrate The Game, the exact naming debate…”
- `oregon-state-rivalry`: “That is an especially good lesson for Celebrate The Game.”
- `bronze-stalk`: “We should not write about the Bronze Stalk…”
- `shula-bowl`: “That connection makes this a particularly good story for Celebrate The Game.”
- `bayou-bucket`: “It is an almost perfect origin story for Celebrate The Game…”
- `i35-rivalry`: “There is a particularly good reason for Celebrate The Game to tell the story…”
- `wku-mtsu`: “That is a particularly good lesson for Celebrate The Game.”
- `golden-egg`: “There is a wonderful reason for Celebrate The Game to tell the story…”
- `souths-oldest-rivalry`: “Even the official historical record needs a little humility.”
- `battle-on-the-bayou`: “The historical record needs a little care…”

These phrases are not necessarily false, but they weaken the immersive “Grandpa tells family history” standard and suggest the drafts were published without a complete reader-focused line edit. Some explain uncertainty that **should** remain in source notes instead of replacing story.

**Recommendation:** Copyedit all 50 stories together, replacing self-referential instructions with distinctive human details while preserving historiographical accuracy and 300–500 word lengths. Prioritize the flagged ten.

### P2 — Published Battle for the Bones card says “bronze” when first-party source says “bronzed”

In `lib/rivalries/waveFivePairs.ts`, the **highlight** currently says “A bronze rack of barbecue ribs…” and `backgroundNote` says “The trophy is bronze.” The same card's paragraph and longer feature correctly describe a **bronzed** rack of ribs. UAB's original October 3, 2006 announcement explicitly calls it a **100 pound bronzed rack of ribs**, created by sculptor Heather Spencer; one must not assert the 100-pound item was solid bronze solely from that wording.

**Recommendation:** Change the short highlight to “A 100-pound bronzed rack of barbecue ribs…” and note “bronzed sculpture” in the background note. Do not change school history or the already accurate long-form prose.

Institutional authority: https://uabsports.com/news/2006/10/3/UAB_And_Memphis_To_Play_In_Battle_For_The_Bones_

### P2 — Legacy, unreviewed rivalry names are still publicly discoverable in an expandable school-profile section

`app/schools/[slug]/page.tsx` queries Supabase `rivalries` legacy rows and shows *unreviewed* opponent names under `More About This School → Additional Rivalry References`, described as listings being researched. The reviewed cards deliberately use only `allVerifiedRivalries`, but the public-facing legacy list still has a different evidence standard. This is not confirmed malicious/wrong content, but a reader could mistake it for a vetted CTG rivalry endorsement.

**Recommendation:** Keep the distinction unmistakable, or hide unverified legacy names until reviewed, retaining internal research leads in data. Inspect exact Supabase rows separately in **read-only** mode before deciding whether to remove any public reference. No deletion authorized.

### P3 — Published “new wave” home page copy will age

`app/rivalries/page.tsx` permanently calls Wave 5 “Fresh from the archives” and “Ten new reasons to explore”; a special banner calls it the “new edition.” Correct as of current publication day, but becomes stale. Its metadata says “50 researched stories,” matching current inventory.

**Recommendation:** Once the final 27 are integrated, replace wave-specific headings with an evergreen, browseable/faceted directory organized by school, rivalry type or geography. Include 12 short histories without implying all are full articles.

### P3 — Source URL health requires an actual comprehensive sweep

All 209 source references use HTTPS, but format verification does **not** prove they return 200, land on the cited article, or still support the exact claim. A targeted sample of UAB first-party 2006, BYU historical 2000, Fresno State 2025, and Cy-Hawk's community-hosted origin page loaded in the public reader. One source can be sound yet subsequently superseded (e.g. Fresno State's **Feb. 2025** Valley Trophy schedule later changed in **Sep. 2026**; current card correctly incorporates the later 2029/2035 schedule).

**Recommendation:** Programmatically check every unique link for response status, redirects, title/topic and PDF page anchors in a network-enabled CI runner, then manually inspect exceptions. The current session's container cannot resolve outside hosts, so no misleading claim of 208 checked links.

### P3 — Need actual visual/user-path QA

The deployed UI code uses accessible color contrast helpers, school-panel links, a source list, and responsive CSS. However, the public domain was inaccessible via current page-fetch environment. Historic fixture screenshot audits checked representative wave pages, but do not prove the current *production* deployment looks correct on every article or school profile.

**Recommendation:** Through a permitted signed-in browser or deploy-verified read-only QA, sample the /rivalries landing page, flagship full articles and short-only school pages at 390px and 1440px; keyboard navigation, focus, image/caption licensing, color contrast and 404s. Do not mount hosted previews with production Supabase.

## Content/cultural sensitivity observations

- Wave 5 Marshall–East Carolina commemorates the November 14, 1970 crash and 75 lives lost in a dignified way. Keep the memorial ahead of scorekeeping; verify both institutions' exhibit sources and avoid unlicensed portraits.
- Wave 4 Golden Egg emphasizes the 1927 sportsmanship agreement rather than sensationalizing 1926 unrest. The quoted historical reasons should be checked against original agreement if a new claim is added.
- Wave 1 Apple Cup acknowledges conflicting 1962/1963 nickname chronology. Preserve qualification; remove CTG editorial aside, not the uncertainty.
- Wave 2 Wagon Wheel correctly presents 1870 buggy history as legend rather than settled fact.
- Wave 3 Army–Navy article correctly refers to December 12, **2026** as **scheduled** as of this December 1 review; refresh after game date.
- Wave 5 Fresno–San José correctly incorporates a September 2026 contract change: 2027 game moved to 2035, with next meeting planned for 2029. Do not revert to earlier 2025 contract language.
- Wave 5 Cincinnati–Miami (Ohio) correctly treats September 2026 game as last **currently scheduled**, respecting canceled future agreements.
- The source-driven article model generally avoids triumphalism, loaded rivalry labels, unlicensed photos, and contested all-time record totals; do not throw away these strengths during copyedit.

## Required remaining work, in order

1. **Draft corrective editorial PR** (starting from current production commit) covering short card bronze/bronzed discrepancy, editor-facing residue in public articles, and explicitly marked legacy references; source-backed changes only. Do not merge automatically.
2. Run link-health sweep and sample source-to-claim checks for all 62 relationships, with exceptions queue.
3. Run current-commit regression tests and isolated mobile/desktop QA, including backwards navigation and short-only pages.
4. Protect main with founder consent; re-run exact required checks and verify actual branch rules, not just a historic GitHub status message.
5. Once corrected public materials and the separate final-36 research are ready, combine into a final coordinated release, **without assuming new research drafts are already live**.

## Bottom line

**Observed:** published source inventory structurally coherent and matched to a READY production deployment; 50 long-form plus 12 short introductions, 62 total reviewed relationships, 102 school profiles. No critical broken article-route or duplicate-ID issue found by structural scan. The review identified **actionable editorial and release-governance issues**; the absence of detected structural issues should not be mistaken for complete live-browser or all-links certification.

**Safety:** No production changes, no Supabase writes, no Vercel previews or deployments, no unlicensed assets copied, and no branch protection changes performed.

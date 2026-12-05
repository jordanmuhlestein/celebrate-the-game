# Issue #80 — Seventeen Experience corrections ready for publication review

**December 5, 2026. Status: PUBLISHED and VERIFIED.** Founder expressly authorized publishing all 17 exact corrected articles. The guarded atomic SQL succeeded for precisely 17 rows. All original article URLs were preserved. Source checks were AI-assisted; independent human fact-checking has not been performed.

**17 original revised stories, 5,788 words in total; each is 300–500 words.** Live database baseline preflights: 9/9 factual plus 8/8 historical matched, zero mismatches.

| ID | Previously published title | Draft title | Retained URL slug | Words | Institutional source |
|---:|---|---|---|---:|---|
| 8 | ROC | The ROC: Roar of Cougars | `roc` | 337 | [Primary source](https://byucougars.com/sports/roc) |
| 21 | Rammer Jammer | Rammer Jammer | `rammer-jammer` | 330 | [Primary source](https://parents.sl.ua.edu/posts/resources/2025/campus-lingo/) |
| 32 | Jayhawk Walk | Hawk Walk | `jayhawk-walk` | 334 | [Primary source](https://kuathletics.com/news/2023/8/29/kansas-athletics-announces-gameday-enhancements-for-2023-football-season) |
| 115 | Wildcat Walk | Wildcat Walk and Catwalk | `kansas-state-wildcat-walk` | 356 | [Primary source](https://www.kstatesports.com/news/2026/8/13/k-state-introduces-new-vip-experiences-to-football-ticket-buyers) |
| 117 | EMAW Tradition | EMAW Tradition | `kansas-state-emaw-tradition` | 340 | [Primary source](https://www.kstatesports.com/sports/2015/6/30/_131476204106602871) |
| 130 | Jones AT&T Stadium | Galaxy Stadium | `texas-tech-jones-att-stadium` | 364 | [Primary source](https://texastech.com/news/2026/7/17/football-texas-tech-secures-landmark-naming-rights-agreement-with-galaxy) |
| 136 | Arizona Stadium & Bear Down Tradition | Casino Del Sol Stadium and Bear Down | `arizona-arizona-stadium-bear-down` | 350 | [Primary source](https://arizonawildcats.com/sports/2026/7/14/Casino-Del-Sol-Stadium) |
| 138 | McKale Center and ZonaZoo | McKale Center and ZonaZoo | `arizona-mckale-center-zonazoo` | 342 | [Primary source](https://arizonawildcats.com/facilities/mckale-center-at-alkeme-arena/11) |
| 177 | WVU Coliseum | Hope Coliseum | `wvu-coliseum` | 334 | [Primary source](https://wvusports.com/facilities/hope-coliseum/584) |
| 187 | LSU Tailgating Culture | LSU Tailgating Culture | `lsu-tailgating-culture` | 345 | [Primary source](https://lsusports.net/gameday/tailgating-parking) |
| 191 | Cowbell Tradition | Cowbell Tradition | `msu-cowbell-tradition` | 343 | [Primary source](https://hailstate.com/sports/2017/5/15/football-gameday-a-z) |
| 199 | Corps of Cadets Step-Off | Corps of Cadets Step-Off | `texas-am-corps-of-cadets-step-off` | 337 | [Primary source](https://corps.tamu.edu/event/btho-kentucky/) |
| 201 | Academic Plaza & Bonfire Memorial | Academic Plaza and Bonfire Memorial | `texas-am-academic-plaza-bonfire-memorial` | 326 | [Primary source](https://www.tamu.edu/campus-community/traditions/remembrance/bonfire-memorial.html) |
| 251 | The Swamp (Ben Hill Griffin Stadium) | The Swamp (Ben Hill Griffin Stadium) | `florida-the-swamp-ben-hill-griffin-stadium` | 335 | [Primary source](https://floridagators.com/facilities/detail/1) |
| 267 | Exactech Arena at the Stephen C. O'Connell Center | Tower Hill Arena at the Stephen C. O'Connell Center | `florida-exactech-arena-oconnell-center` | 331 | [Primary source](https://floridagators.com/news/2026/11/11/tower-hill-insurance-makes-significant-investment-in-gator-athletics-with-naming-rights-to-tower-hill-arena) |
| 280 | Wildcat Walk | Cat Walk | `kentucky-wildcat-walk` | 335 | [Primary source](https://ukathletics.com/football-gameday-information/) |
| 286 | The Lyceum | The Lyceum | `olemiss-the-lyceum` | 349 | [Primary source](https://egrove.olemiss.edu/slaveryresearchgroup/) |

## Production publication result — December 5, 2026

The [guarded release SQL](./wave-b-17-corrections-guarded-release.sql) was executed under explicit founder publication authorization after a fresh 17/17 preflight and original-row backup. The transaction committed and returned exactly 17 revised records, all with source_name/source_url present, title changes where planned, and unchanged slugs. Postcommit database: **498 active**, **361 sourced**, **137 database-unsourced**, **zero missing full stories**. Twelve corrected public Experience URLs returned HTTP 200 and included their “Sources and background” disclosures. Other five were verified through read-only DB postchecks. No website deployment or PR merge was required.

The remaining **135 citation-only candidates** still require final source-to-claim and label checks before a separate guarded source-only publication. Two BYU photo pilot stories already render multiple citations through code. The published 17 still lack an independent *human* factual audit; do not represent that external review as complete.

## Historical pre-release readiness (completed before release)

- All **17/17** original rows matched read-only Supabase before any update, using exact ID, original slug, active state, source-null metadata and content fingerprints. The [full pre-release original-row snapshot](./wave-b-17-before-release-snapshot.json) is committed as a rollback/audit reference.
- [Atomic 17-article guarded SQL script (NOT EXECUTED)](./wave-b-17-corrections-guarded-release.sql) stages the full new text, revised summaries, Why-it-matters, visitor guidance and canonical source metadata. It aborts if the exact 17 original rows do not match; existing slugs and photo/media fields are not modified.
- Primary official references for the 17 revised stories were re-opened; the key historical, stadium naming, policy and venue claims checked out. This is AI-assisted source verification, **not independent human factual review**.
- **Founder approval still needed:** explicit acceptance of the full 17 article texts and authorization to execute the guarded production release. Approval of editorial *directions* is already complete.
- A different package contains **135** source-only metadata proposals, also read-only verified against current production (135/135), documented in the [normalized source manifest](./wave-b-135-source-only-reconciled-manifest.json) and [citation-quality checkpoint](./wave-b-135-source-only-qa-checkpoint.md). These are NOT part of the 17-story SQL and are not yet fully release-cleared.

## Full articles and release manifests

- [Nine factual, naming and venue correction articles](./wave-b-nine-factual-corrections-approved-direction-release-candidate.md) — [complete protected nine-row manifest](./wave-b-nine-factual-corrections-staged-manifest.json).
- [Eight historical and visitor-policy correction articles](./wave-b-eight-history-operations-approved-direction-release-candidate.md) — [complete protected eight-row manifest](./wave-b-eight-history-operations-staged-manifest.json).

## Required publication safeguards

1. Have founder accept final full copy (or delegate that exact authority) and separately authorize a guarded production release.
2. Freshly validate all 17 original row IDs, school IDs, slugs, existing titles, content fingerprints, active state, why-it-matters and visitor-tip text, and null source metadata before modifying anything. **Abort atomically unless all 17 expected records match.**
3. Preserve existing Experience URL slugs, all image/media assignments and unrelated rows. Make no automatic changes to `official_url` based on research provenance.
4. Reopen official source URLs and compare key claims against the final complete draft; independent human fact-check has not occurred.
5. After authorized transaction, verify all updated descriptions and sources in Supabase, sample live pages across schools and page rendering, and look for runtime errors.

## Additional K-State naming safeguard

K-State's separate [campus safety escort program](https://www.k-state.edu/student-support/studentsupport/campus-safety/index.html) is also called **Wildcat Walk**. This is **not** the football arrival, and the revised football article explicitly differentiates the two.

## Editorial caveats

- Alabama Rammer Jammer history openly describes an opponent-directed cheer, not an innocuous sportsmanship slogan; refrain from endorsing its taunt.
- K-State EMAW preserves traditional gendered wording and the documented history of its reception, without claiming all fans agree.
- K-State 2026 *Catwalk with the Team* includes a restricted, ticketed VIP option; visitors cannot be promised a particular public route or unlimited access.
- University of Mississippi Lyceum history acknowledges construction by enslaved African Americans in 1846–1848 and James Meredith's 1962 integration, grounded in campus research and historical records.
- Current LSU tailgate music rules, MSU football/basketball cowbell distinctions, and Texas A&M Corps 2026 step-off routing all require current visitor guidance.

## Other Issue #80 work

**135** separate citation-only records have source candidates staged; their source URLs are still empty in production. **Two** BYU photo pilots already show multiple code-backed sources and must retain them. **Three** off-campus commercial Experiences were removed and archived for future Around Campus features. The live database remains at **498 active Experiences and 154 without stored source URLs** (135 citation-only + 17 revised-story candidates + 2 BYU pilots).

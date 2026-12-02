# Celebrate The Game — Wave 4 Rivalries: Publication Handoff

**Date:** December 1, 2026 (America/Denver).  
**Status:** Release candidate, requires passing combined checks before the user-authorized merge.  
**Owner direction:** “Get it done, make it beautiful, and then publish it.”  
**Scope:** Ten new original 300–500-word feature articles, ten reciprocal 2-paragraph school-profile cards, and a new visually designed `/rivalries` discovery page.

## Coverage and editorial strategy

**Prior public milestone:** 42 source-reviewed relationships spanning 68 schools (12 foundational short histories plus 30 full-length waves).  
**Wave 4 adds:** ten pair relationships introducing **18 previously uncovered schools**, with 19 unique schools represented among the pairs because Michigan already had one story.  
**After publication:** 52 reviewed relationships on **86 distinct school profiles**; 40 long-form feature articles and 12 foundational short introductions; 52 profiles of 138 will still lack a researched rivalry card.

| New feature / article ID | Universities | Origination and human story | Publication qualification |
|---|---|---|---|
| The Game — `michigan-ohio-state` | Michigan · Ohio State | 1897 football history; each inaugurated the other university's stadium; gold pants honors from 1934 | The 2020 game was canceled, so do not claim unbroken play |
| Cy-Hawk Trophy — `cy-hawk` | Iowa · Iowa State | 1977 revival; Des Moines fans of both universities donated trophy; 2012 fan-involved redesign | The original football series dates to 1894, not 1977; all-sports series distinct |
| Territorial Cup — `territorial-cup` | Arizona · Arizona State | 1899 trophy predates statehood; later rediscovered and handled under archival supervision | Oldest surviving rivalry trophy by origin does not mean continuously presented |
| Paul Bunyan's Axe — `paul-bunyans-axe` | Minnesota · Wisconsin | 1890 series; 1948 axe; lost Slab of Bacon resurfaces 1994 | 1906 interruption; legendary names are not provenance claims |
| Sunflower Showdown — `sunflower-showdown` | Kansas · Kansas State | 1902 first game; annual since 1911; shared Sunflower State identity and Governor's Cup | University tallies differ on historical forfeit; omit record counts |
| Red River Rivalry — `red-river-rivalry` | Oklahoma · Texas | Dallas State Fair celebration; Golden Hat began bronze in 1941 | Hat gold color from 1970s; 1900 first meeting distinct from State Fair era |
| Golden Egg — `golden-egg` | Mississippi State · Ole Miss | 1927 student agreement explicitly promoted clean sportsmanship after 1926 disorder | The “Egg Bowl” shortened name spread in late 1970s, not original 1901 |
| Backyard Brawl — `backyard-brawl` | Pittsburgh · West Virginia | 1895 regional football relationship; schools cooperated to schedule 2029–36 | Intermittent in 2026–28; future fixtures are plans |
| Lone Star Showdown — `lone-star-showdown` | Texas · Texas A&M | 1894 rivalry, renewed 2024 after 2011 pause; all-sports showcase | Football and all-sports trophy histories have separate beginnings |
| Land of Lincoln — `land-of-lincoln` | Illinois · Northwestern | Old trophy retired respectfully in 2008; fans voted; cartoonist designed bronze Lincoln hat in 2009 | Do not revive retired imagery or claim football first played in 2009 |

## Independent source-to-claim editorial review

Institutional accounts on **both sides wherever available** were reopened for key dates, trophy names, origin accounts and status. Each of the ten linked dossiers includes material-claim source mapping, an original 300–500 word manuscript and explicit qualification notes. This is an AI editorial source review, **not a commissioned outside human fact-check**. Official retrospective accounts are attributed, and where chronology diverges it is qualified rather than silently harmonized.

### Higher-interest CTG examples

- **Golden Egg** — its original agreement actually appealed for better sportsmanship; tell the human story without endorsing the earlier disorder.
- **Land of Lincoln** — unlike simple trophy replacement, the respectful change and fan consultation reveal the possibilities of shared tradition.
- **Cy-Hawk** — alumni and neighbors from two schools created the trophy as something both fan communities wanted to preserve.
- **Territorial Cup** — archival care is itself a cross-campus tradition; tell the loss-and-rediscovery story with honest uncertainty.

## Visual design and rights

- A new /rivalries directory uses a deep green editorial masthead, ivory paper, heritage gold accents, 10 new two-tone identity cards, 30 earlier full articles, and 12 short-story links.
- All colors shown in university identity bands are **institutional-source-verified digital hex**, including newly verified Texas burnt orange #BF5700, Oklahoma crimson #841617, Pitt royal #003594 / gold #FFB81C, and Texas A&M maroon #500000.
- Where a source-approved digital color is absent, the existing neutral CTG fallback applies.
- **No unlicensed university logos, photographs, trophies or student portraits are imported.** University source links may be included; they do not grant redistribution rights.
- Design accommodates mobile and reduced-motion preferences. Inline full-article source lists and return navigation remain available.

## Safety, testing and release gates

- [x] Research and original features committed on `feature/ctg-rivalry-wave4-2026-12-01`, hosted previews disabled in `vercel.json` before any content push.
- [x] All ten features 300–500 words; ten cards pair canonical SchoolSlugs; IDs do not overlap Waves 1–3.
- [x] 15 missing fixture school records added; original 72 fixtures and all prior source articles left intact.
- [x] Existing 30 full-length and 12 foundational relationships preserved; article route reuses canonical `/rivalries/[id]`.
- [ ] GitHub final validation: lint, types, entire regression suite, isolated fixture build, screenshot workflow.
- [ ] Check human-readable screenshots on desktop/mobile for new directory and representative rivalry articles before merge.
- [ ] Verify no Vercel hosted deployment on protected feature branch.
- [ ] Merge **only** after technical and editorial checks; user already explicitly authorized publishing this tranche.
- [ ] Inspect Vercel production READY status, alias routing, static generation and error telemetry following authorized merge.

**No Supabase modifications, preview host or main changes are required before the release decision.**

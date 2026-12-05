# Issue #80 — Final source-only audit: 124 staged, 11 editorial holds

**Checkpoint:** December 5, 2026. **Live publication:** No source-only records changed. Following 17 corrected story releases, production remains at **498 active Experiences**, **361 with database source URLs**, **137 without** (135 original source-only candidates + 2 BYU photo pilots with richer code citations).

## Audit results

All **135** original source-only candidates were compared with the corresponding current article text and university/athletics source research. Source URLs were reopened or verified against the official university source index where direct fetching was unavailable. This was AI-assisted editorial research, **not a separate independent human factual audit**. A citation confirms institutionally documented core facts, not unverifiable prose about atmosphere or guaranteed visiting conditions.

- **124 source-only candidates:** institutionally grounded, with 124/124 fresh read-only production fingerprint matches, staged for a distinct founder-approved guarded metadata release.
- **11 holds:** existing copy is potentially incomplete, unqualified, misleading for visitors, or needs small editorial repair; no citation-only update prepared for these until content/claim issue resolved.
- **8 earlier deep-reviewed records** retained with more precise labels.
- **Seven changed source URLs plus one retained official URL with an improved label** were staged; a few URLs could be verified only via authoritative university search-indexed text when direct retrieval failed, so those should be checked again before release.
- School-specific descriptive source labels have replaced generic “Official Source” placeholders in the proposed release manifests; these labels do not claim to reproduce the exact official webpage headline.
- **9** season-specific candidate links were flagged for context. None of the staged citations promises that a dated football schedule, VIP route, event date, or visitor opening time is permanent.

## Eleven held articles (not yet publication-ready)

| ID | School | Existing Experience | Issue | Proposed editorial remedy |
|---:|---|---|---|---|
| 31 | University of Kansas | Booth Family Hall of Athletics | KU Booth Family Hall museum has restricted Saturday and game-day access; published visitor tip implies an easy pregame visit without mentioning reservations or closures. | Qualify operating hours, ticketed tours and game-day access. |
| 48 | Arizona State University | A Mountain | ASU's A Mountain/Hayden Butte is culturally significant to Salt River Pima-Maricopa Indian Community; article omits this context and frames the butte exclusively as sports scenery. | Add respectful acknowledgment of Indigenous history and observe trail/site rules. |
| 112 | Kansas State University | Bill Snyder Family Stadium | K-State stadium body has objectively unpolished text: 'K State athletics' and 'Big 12 Conferences most recognizable' with missing apostrophe/grammar. | Copyedit without changing the venue's meaning, slug or unsupported 2026 status. |
| 113 | Kansas State University | Wabash Cannonball | K-State Wabash Cannonball body has 'music departments sheet music' without possessive; preserve documented 1968 Nichols Hall fire history while editing. | Fix possessive and verify university's chronology rather than adding a guessed date. |
| 126 | Texas Christian University | Frog Walk | TCU Frog Walk article says it operates before EVERY home game and specifies Stadium Drive, but the candidate institution source only verifies one 2025 game. | Avoid categorical every-game claim; advise verifying event route/schedule for current game. |
| 131 | Texas Tech University | Masked Rider Tradition | Texas Tech Masked Rider story implies horseback charge 'before major events' generally; university sources substantiate football-home-game field appearances. | Narrow equestrian entrance to pregame football setting; don't promise appearances at every event. |
| 161 | University of Colorado | Ralphie Run | Colorado Ralphie Run story and tip imply pregame run is always guaranteed. University Ralphie FAQ says animal care and handler discretion govern whether a run takes place. | Add that run depends on animal's welfare and handler decisions; don't guarantee every game. |
| 163 | University of Colorado | Pearl Street Stampede | Official Colorado band calendar confirms Pearl Street Stampede but not every listed participant (mascots, student-athletes, spirit squads) for every instance. | Keep this founder-approved university event; qualify participant and 2026 'SLAMpede' details with source or trim. |
| 174 | West Virginia University | Country Roads Sing-Along | West Virginia official Country Roads history documents football post-win singing; current Experience extends identical practice to basketball and other athletics without equally direct institutional confirmation. | Focus on well-documented post-football victory tradition, or find direct current institutional coverage for other sports. |
| 194 | Mississippi State University | Dudy Noble Field & Left Field Lounge | Left Field Lounge source is primarily 2027 baseball schedule; CTG visitor tip says to explore Left Field Lounge without acknowledging assigned/private lounge spots. | Distinguish views of lounge from access inside private or ticketed areas and obtain direct facilities reference. |
| 296 | University of Oklahoma | The Sooner Schooner | Sooner Schooner article identifies pioneer heritage and Land Run symbolism without acknowledging Native nations' history and 1889 displacement. | Research and add succinct respectful historical context before treating narrative as fully sourced. |

## Seven source URL changes

| ID | Experience | Replaced candidate | New university source |
|---:|---|---|---|
| 1 | Ute Walk | [Previously proposed](https://utahutes.com/news/2025/9/1/general-game-week-fan-guide-presented-by-utah-360-football-season-opener-on-saturday) | [New proposed source](https://utahutes.com/news/2025/9/5/ute-walk-returns-to-utah-football-gameday) |
| 123 | Paddle People Tradition | [Previously proposed](https://okstate.com/news/2023/10/14/cowboy-football-postgame-quotes-osu-vs-kansas) | [New proposed source](https://campuslife.okstate.edu/student-government-association/rowdy-paddlepeople-outlaws) |
| 173 | Mountaineer Field at Milan Puskar Stadium | [Previously proposed](https://wvusports.com/news/2025/8/4/fans-share-their-personal-mountaineer-football-experiences) | [New proposed source](https://wvusports.com/facilities/milan-puskar-stadium/8) |
| 176 | Mountaineer Mantrip | [Previously proposed](https://seasontickets.wvusports.com/) | [New proposed source](https://wvusports.com/facilities/milan-puskar-stadium/8) |
| 190 | Memorial Tower & Parade Ground | [Previously proposed](https://unlimited.lsu.edu/rotc/about/history.php) | [New proposed source](https://www.fss.lsu.edu/blog/culture/memorial-tower.php) |
| 195 | Cowbell Yell | [Previously proposed](https://www4.msstate.edu/state-spotlight/2026/09/cowbell-yell) | [New proposed source](https://www.sa.msstate.edu/cowbell-yell) |
| 270 | Florida Gators Tailgating Culture | [Previously proposed](https://police.ufl.edu/how-do-i/football-game-day-information/) | [New proposed source](https://floridagators.com/sports/2023/9/14/uf-tailgating-policies) |

## Guarded publication scripts — prepared, NOT EXECUTED

The 124 rows are split into four 31-row transactions. Each batch checks original row ID, school ID, slug, active flag, null source and official URL, original combined title/summary/body fingerprint, then updates ONLY `source_name`, `source_url` and `updated_at`. A mismatch aborts and rolls back that entire 31-row batch.

- [Source-only batch 1 of 4, 31 records](./wave-b-124-citation-release-batch-1-of-4.sql)
- [Source-only batch 2 of 4, 31 records](./wave-b-124-citation-release-batch-2-of-4.sql)
- [Source-only batch 3 of 4, 31 records](./wave-b-124-citation-release-batch-3-of-4.sql)
- [Source-only batch 4 of 4, 31 records](./wave-b-124-citation-release-batch-4-of-4.sql)

No part of this work has written citation metadata to production, merged a PR or changed Experience slugs or media. No automated user-generated or commercial sources were inserted.

## Next founder decisions and release gate

1. **Source-only release**: after founder specifically authorizes citation-only publication, re-run the 124-row preflight and apply batches in order, verifying each batch’s exact 31 records and live “Sources and background” rendering before proceeding to the next. If any stage fails, stop and do not process subsequent batches.
2. **Eleven remaining holds**: founder can approve a focused copyedit/historical/visitor guidance direction for these, while the content review prepares guarded changes with primary sources.
3. **BYU code-source pilots #6 and #9**: do not insert redundant single DB source that might confuse the existing multi-source display.
4. **Completion**: after the 124 citation-only release, expected database total is **485 sourced** and **13 database-unsourced** (11 holds and two BYU pilots), subject to confirming that production has not changed meanwhile. Independent human review is still a separate optional quality milestone, not completed here.

**Canonical source-audit manifest:** [135-record source-to-claim QA JSON](./wave-b-135-final-source-claim-audit.json). All unchanged original production fingerprints are included there for traceability.

# CTG Experiences — Road to 100 Production Release and Verification

**Released:** 2026-12-03. **Status:** database release completed, production webpage QA limited by network access.

## Release scope
- Baseline before this transaction: **340** active Experiences, **84** covered schools, maximum ID **464** (Fresno State's red tractor bonus already published).
- Published **48 new, original, source-linked, paragraph-separated Experiences**, exactly three each for **16 previously uncovered schools**.
- One guarded PostgreSQL BEGIN/COMMIT transaction executed against project `uvyojkqnuaxxellhomsp`, table `public.experiences`. Checks inside transaction confirmed baseline 340/84/464, 16 valid school IDs, no prior records on target schools, no duplicate slugs, then post-insert 388 active records, 100 covered schools, 48 new records with image_url NULL and valid links, and exactly three active records on each target school.
- Inserted Experience IDs: **465–512**.
- After commit, a separate read-only database QA query independently returned **48** new active records across **16** distinct schools and **48** distinct slugs, all with no media, all HTTPS source-linked, all with paragraph breaks, **324–362 prose words each**.
- Separate live database per-school breakdown: all sixteen newly covered schools have precisely three active records.

## School assignment register
| Group | School | DB ID |
|---|---|---:|
| American | East Carolina | 76 |
| American | South Florida | 82 |
| American | UAB | 86 |
| American | Rice | 81 |
| MAC | Bowling Green | 100 |
| MAC | Ohio | 107 |
| MAC | Western Michigan | 109 |
| MAC | Buffalo | 101 |
| Sun Belt | Georgia Southern | 124 |
| Sun Belt | Troy | 134 |
| Sun Belt | Coastal Carolina | 123 |
| Sun Belt | Louisiana | 130 |
| Conference USA | Western Kentucky | 97 |
| Conference USA | UTEP | 96 |
| Conference USA | Delaware | 139 |
| Conference USA | New Mexico State | 94 |

All articles have their own source URL and original text. Full research drafts remain under `research/experiences/road-to-100/{school}/`, and original JSON staging is stored in `release-staging/GROUP_A.json` through `GROUP_D.json`.

## Editorial qualifications and safety
- Narratives are family-friendly, original, 300–500 words each; no source text was reproduced wholesale. There are no unlicensed images, music, lyrics, logos, or artworks in any of the 48 new records.
- University or athletics source anchors were researched, and the creator performed an assistant-led review of historical timing, school assignment, copyright, sensitive historical contexts and specificity; **this was not an independent human blind archival audit of every sentence**, and source-linked factual revisions remain appropriate.
- Specific notes: ECU's cannon has a historical Confederate-era context, treated explicitly; No Quarter is framed as theatrical, not endorsing historical violence; Georgia Southern's eagle welfare transition is not represented as an active flight tradition; USF Bull mascot historical names differentiated; Louisiana's cultural diversity acknowledged; UTEP and NMSU frontier and mining histories handled carefully; 2025–26 walk routes and pregame schedules qualified as subject to change.
- Site code remains on existing main deployment, no app-code or schema change was needed. Research branch `vercel.json` disables its automatic deployment.

## Website QA limitation
Attempted three production article URLs through web retrieval, but external website access returned a tool accessibility error. Container-level curl could not resolve `celebratethegame.org` from this execution environment. Thus **the database publication and relational coverage are independently confirmed, but the rendered 16 profile pages and 48 article routes could not be verified from this environment**. Human visual QA / alternate-browser QA is recommended. Do not claim all web pages were manually verified.

Sample routes for user inspection:
- https://celebratethegame.org/experiences/east-carolina-jolly-roger
- https://celebratethegame.org/experiences/rice-sammy-the-owl
- https://celebratethegame.org/experiences/western-kentucky-big-red
- https://celebratethegame.org/experiences/utep-mine-shaft
- https://celebratethegame.org/experiences/buffalo-true-blue
- https://celebratethegame.org/experiences/new-mexico-state-aggie-walk

## Rollback (not executed)
Before any rollback, back up target rows and verify no dependent changes or user contributions. Confirm exact experience IDs, slugs, and school associations against the four staging files. If explicitly approved, deactivate only IDs **465–512** in a guarded transaction, after validating no later edits or dependencies. Never deactivate by school ID. Previous 340 Experiences, including Fresno State #464, must remain untouched.

## Milestone
**100 of 138 schools (72.46%) have three or more Experiences; 388 published Experiences; 38 schools not yet covered.**

**Cheer for your team. Respect your opponent. Celebrate the game.**

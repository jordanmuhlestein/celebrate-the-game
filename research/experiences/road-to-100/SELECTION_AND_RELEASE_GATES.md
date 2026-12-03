# Celebrate The Game — Road to 100 Experiences Research Wave

**Created:** December 3, 2026. **Status:** Research assignment, NOT published.

## Verified baseline
Read-only live production query: 339 active Experiences across 84 schools, 54 schools without active Experiences. Previous 15-school wave: 45 Experiences, IDs 419–463. This wave selects 16 previously uncovered schools and one additional Fresno State story. Target after a verified release: 100/138 schools and 388 active Experiences (48 + 1 added), assuming no concurrent changes.

## School selections: 48 new Experiences
No selected school had an active Experience in December 3 preflight. Source research is a necessary next step; leads are NOT all fact-confirmed.

| Conference grouping | School (production ID) | Three proposed experiences to verify |
|---|---|---|
| American | East Carolina (76) | Raising the Jolly Roger; Fourth-quarter No Quarter flag; Pirates' home-game cannon |
| American | South Florida (82) | Rocky the Bull; Herd of Thunder stampede; Horns Up/Go Bulls hand sign |
| American | UAB (86) | Blaze the Dragon; Blazer Walk/game-day entrance; UAB band and Birmingham game-day culture |
| American | Rice (81) | Sammy the Owl's 1917 rescue story; the MOB; Owl Walk and 2025 stadium train horn |
| MAC | Bowling Green (100) | Freddie and Frieda Falcon; Bowling Green Falcon Marching Band; campus or arena basketball tradition (verify) |
| MAC | Ohio (107) | Marching 110; Rufus the Bobcat; Bobcat game-day gathering (verify) |
| MAC | Western Michigan (109) | Bronco Marching Band; Buster Bronco; football or basketball fan ritual (verify) |
| MAC | Buffalo (101) | Victor E. Bull; Thunder of the East; True Blue student fandom (verify) |
| Sun Belt | Georgia Southern (124) | Beautiful Eagle Creek; live eagle Freedom (welfare/current status check); Erk Russell's One More Time |
| Sun Belt | Troy (134) | Trojan Walk; Sound of the South; T-Roy (verify) |
| Sun Belt | Coastal Carolina (123) | Chauncey the Chanticleer; teal turf at Brooks Stadium; Chanticleer nickname/history |
| Sun Belt | Louisiana Lafayette (130) | Ragin' Cajuns nickname; Cajun Field home-game traditions; local Acadiana food-and-music culture (distinguish community from official ritual) |
| Conference USA | Western Kentucky (97) | Big Red; red towel traditions; The Hill and game-day setting |
| Conference USA | UTEP (96) | Miner traditions/Pickaxe; Sun Bowl setting; marching band or game-day parade (verify) |
| Conference USA | Delaware (139) | YoUDee; Fightin' Blue Hens identity; Delaware stadium and band tradition (verify) |
| Conference USA | New Mexico State (94) | Pistol Pete; Aggie Memorial Stadium game-day; Pan American or New Mexico culture (verify) |

**Bonus / already covered:** Fresno State (113), red tractor entrance inaugurated for 2026: draft in `fresno-state/fresno-state-red-tractor-entrance_RESEARCH_DRAFT.md`.

## Strong first-party research anchors
- ECU: https://ecupirates.com/sports/2016/7/5/traditions and https://ecupirates.com/sports/2016/7/5/jolly-roger-no-quarter-other-ecu-traditions
- USF: https://www.usf.edu/about-usf/traditions.aspx and https://www.usf.edu/about-usf/rocky.aspx
- Rice: https://riceowls.com/sports/2018/7/17/trads-rice-traditions-html and https://riceowls.com/news/2025/9/5/football-whats-new-at-rice-stadium-in-2025
- Georgia Southern: https://www.georgiasouthern.edu/student-life/traditions
- Troy: https://troytrojans.com/sports/2013/6/20/TrojanWalk
- Louisiana 2026 games: https://ragincajuns.com/news/2026/6/23/louisiana-football-announces-2026-promotional-schedule
- WKU: https://wkusports.com/sports/2018/7/3/big_red and https://wkusports.com/news/2020/10/15/traditions-thursday-big-red
- Fresno State: https://gobulldogs.com/news/2026/9/11/fresno-state-football-game-day-know-before-you-go
- Fresno tractor seen November 21: https://www.coloradoan.com/videos/sports/csu/football/2026/11/21/fresno-states-tractor-entrance-to-lead-football-team-onto-the-field/92906668007/

## Publication gates
1. Verify all 48 leads, replacing weak or invented rituals; use official university/athletics/archives and corroborating press, date specific origins carefully.
2. Draft exactly three distinct, original, warmly narrated 300–500-word paragraph-separated articles per school; plus tractor bonus. Each needs a complete card teaser, real HTTPS official source and original full text, not metadata/word-count prefixes.
3. Independently review facts and family-safe voice; include citations, clear qualifications, accurate present/past tense and no rival-bashing. Flag questionable customs; do not portray local culture as automatically a university ritual.
4. No borrowed photographs, logos, mascot artworks, song lyrics or recordings. Verify photo rights before adding any asset.
5. Generate school-scoped staging and guarded insert transaction. Preflight actual current coverage, school IDs, no overlapping slugs or newly-created records, row identity and source text/paragraph completeness. If baseline moves, rebuild the SQL; no stale expected IDs.
6. Do not run production SQL until all 49 stories are completed and independently reviewed. Prefer atomic insert with exact rollback ledger; verify all 16 school profiles, distinct slugs and article rendering afterward.
7. Preserve deployed website/production safety. Research branch deployment suppression configured in vercel.json. No application code changes required for data-only release.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.

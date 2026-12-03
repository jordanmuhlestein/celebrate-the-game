# Celebrate The Game — Experiences Wave: 13 Schools (113-School Milestone)

Date: December 3, 2026. Research branch with Vercel deployment suppression.

**Database preflight:** 388 active Experiences, 100 schools covered, max ID 512; 38 schools uncovered. All 13 below have zero Experiences.

| ID | School | Story topics | Official sources |
|---|---|---|---|
| 117 | San Diego State | The Show, giant player-head cutouts, Marching Aztecs | https://goaztecs.com/12-for-12-student-spirit |
| 133 | Texas State | Victory Star, Bobcat Victory Ball, bobcat and Hill Country | https://txst.com/sports/2010/7/29/GEN_0729105908.aspx |
| 83 | Temple | Student-designed Temple T, cherry and white, owl symbol | https://owlsports.com/sports/2009/8/31/GEN_0831095459 |
| 87 | UTSA | Rowdy, Spirit Walk, Come and Take It flag | https://goutsa.com/rowdy ; https://goutsa.com/football-gameday-guide-2026 ; https://goutsa.com/news/2016/08/16/come-and-take-it-a-new-tradition |
| 85 | Tulsa | Golden Hurricane nickname, Wave the Flag, Sound of Golden Hurricane band | https://tulsahurricane.com/sports/2015/6/1/GEN_0601153459 |
| 88 | FIU | Pantherland, Panther Walk, Dazzlers and band welcoming team | https://fiusports.com/news/2026/9/8/fiu-athletics-announces-whatss-new-gameday-information-for-2026-football-season.aspx |
| 89 | Jacksonville State | Elite Letterman's Club history (retired), Fear the Beak, Marching Southerners | https://www.jsu.edu/stories/alumni/elite-lettermans-club.html ; https://www.jsu.edu/news/articles/2016/04/fear-the-beak-and-boil-the-shrimp.html ; https://jaxstatesports.com/sports/2008/7/23/MarchingSoutherners |
| 92 | Louisiana Tech | Spirit of '88 bronze Bulldog, fire bell, Bark Circle | https://latechsports.com/news/2020/10/8/football-the-origin-of-the-bark-circle |
| 99 | Ball State | Dancing Charlie, Cardinal Walk, centennial Homecoming | https://ballstatesports.com/news/2023/8/15/football-dancing-charlie-cardinal-logo-to-take-center-stage-at-scheumann-stadium ; https://ballstatesports.com/news/2023/9/5/new-fan-experiences-highlight-football-saturdays-at-scheumann-stadium ; https://magazine.bsu.edu/2026/09/30/ball-state-homecoming-celebrates-100-years-of-traditions-and-cardinal-connections/ |
| 105 | Miami Ohio | Cradle of Coaches plaza, hockey lap, Band of Brotherhood | https://miamiredhawks.com/sports/2025/9/23/trads-mioh-cradle-of-coaches-history-html ; https://miamiredhawks.com/sports/2018/6/8/_ot_m_hockey_gameday_5_things_to_know_html |
| 119 | UNLV | Fremont Cannon, Runnin' Rebel rally, Rebel Girls | https://unlvrebels.com/sports/2018/5/18/trads-unlv-trads-cannon-html ; https://unlvrebels.com/news/2016/10/21/three_preseason_runnin_rebel_events_announced.aspx |
| 121 | Wyoming | Cowboy Joe pony, Ragtime Cowboy Joe, Cowboy Walk | https://gowyo.com/sports/2016/6/30/_131476205826167781 ; https://gowyo.com/news/2016/6/29/5774149ae4b0bdd131aca2be_131478108911746801.aspx |
| 72 | UConn | Jonathan the Husky, Husky Walk, Gampel Pavilion basketball community | https://uconnhuskies.com/sports/2023/2/10/jonathan-the-husky ; https://uconnhuskies.com/sports/2018/6/12/football-a-z-fan-guide ; https://tickets.uconnhuskies.com/basketball/ |

**Cautions:** SDSU/Temple imagery involve cultural and historic identity; no logos/photos/lyrics or borrowed audio. Do not imply retired Elite Letterman's Club remains active. Distinguish UConn live huskies from costumed mascot. UConn walks and FIU logistics subject to current season. Treat historic mascot language respectfully. Cite every article to its matching first-party URL.

## Publication gates

Three distinct, original 300–500-word narratives per school (39 total), multiple short paragraphs, solid card teasers, sources, strong factual self-review and independent editorial checks, no unlicensed assets. Stage 39 distinct slugs in separate release-staging files. Before any database write, verify 13 schools still have zero active Experiences, record/sequence baseline, existing slug conflicts, and no replacement. Execute guarded atomic insert; verify 113 schools with >=3 Experiences, 427 total published, and IDs allocated only after actual preflight. Keep a rollback record.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.

# Issue #80 — Live Wave B citation recovery coverage tracker

**Snapshot:** December 5, 2026; production Supabase read-only. This ledger has *all 157 currently active Experience records without stored source URLs*. No database entries were changed while building this tracker. It intentionally excludes already sourced MUSS (#3) and removed Crown Burger (#4). **Statuses are research-only, not proof of independent human factual review or publication authorization.**

**Current production release status (Dec. 5, 2026):** All original 157 source-gap records have been researched. **17 corrected articles are now PUBLISHED and sourced** following explicit founder authorization and an exact 17-row guarded transaction. **135** citation-only candidates remain staged and unpublished, **2** BYU pilots already display richer code-backed sources, and **3** off-campus commercial records are archived/removed for future Around Campus work. Zero unaudited. Current production: **498 active Experiences; 361 with database citations; 137 without** (135 citation-only + 2 BYU pilots). Independent human factual review was not performed for the 17 corrected articles.

## Publication receipt — 17 corrected Experiences

- **December 5, 2026:** Founder accepted and authorized all 17 full revised articles. The [guarded 17-article release script](./wave-b-17-corrections-guarded-release.sql) succeeded atomically, with exactly 17 rows updated. [Original record snapshot](./wave-b-17-before-release-snapshot.json) preserved for audit. All 17 source URLs stored, original URL slugs unchanged, and no media/unrelated content changed.
- **Read-only database verification:** 498 active Experiences, 361 with source URLs, 137 without, zero incomplete full articles. All 17 released records have source metadata.
- **Live page checks:** 12 representative corrected pages returned 200 and visibly included “Sources and background”; no missing article page found. The remaining 5 were verified at database level.
- **Next:** the 135 citation-only records remain on an unpublished [reconciled candidate manifest](./wave-b-135-source-only-reconciled-manifest.json), with [citation QA flags](./wave-b-135-source-only-qa-checkpoint.md) requiring claim/label checks before a separately authorized source-only release.

## Coverage by school and Experience

| ID | School | Experience | Status | Candidate source |
|---:|---|---|---|---|
| 1 | University of Utah | Ute Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://utahutes.com/news/2025/9/1/general-game-week-fan-guide-presented-by-utah-360-football-season-opener-on-saturday) |
| 2 | University of Utah | Block U | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://attheu.utah.edu/students/at-120-years-old-block-u-is-essential-part-of-university-history/) |
| 5 | University of Utah | Holy War | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://attheu.utah.edu/events/utah-byu-kicks-off-rival-right-civility/) |
| 6 | Brigham Young University | Cougar Walk | CODE_SOURCED_PILOT | [Multiple displayed pilot sources](https://github.com/jordanmuhlestein/celebrate-the-game/blob/main/lib/experiences/byuPilots.ts) |
| 7 | Brigham Young University | Y Mountain | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://magazine.byu.edu/article/an-ode-to-the-y/) |
| 8 | Brigham Young University | ROC | PUBLISHED_CORRECTED_WITH_SOURCE | [Source for hold](https://byucougars.com/sports/roc) |
| 9 | Brigham Young University | CougarTail | CODE_SOURCED_PILOT | [Multiple displayed pilot sources](https://github.com/jordanmuhlestein/celebrate-the-game/blob/main/lib/experiences/byuPilots.ts) |
| 10 | Brigham Young University | Marriott Center | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://byucougars.com/venue-policies) |
| 11 | Ohio State University | Script Ohio | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tbdbitl.osu.edu/marching-band/traditions) |
| 12 | Ohio State University | Skull Session | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://news.osu.edu/ohio-states-skull-session-livestream-returns-for-2026/) |
| 13 | Ohio State University | The Game | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://ohiostatebuckeyes.com/news/2025/11/25/football-ohio-state-michigan-renew-rivalry-on-saturday) |
| 14 | Ohio State University | The Oval | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://library.osu.edu/walking-tour/oval) |
| 15 | Ohio State University | TBDBITL | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tbdbitl.osu.edu/marching-band) |
| 16 | University of Michigan | Tunnel Entrance | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://mgoblue.com/sports/2025/1/18/letterwinners-m-club) |
| 17 | University of Michigan | The Diag | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tour.umich.edu/text-based/tours/diag/) |
| 18 | University of Michigan | The Game | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://mgoblue.com/sports/2026/11/23/michigan-monday-game-12-at-ohio-state) |
| 19 | University of Michigan | Maize Rage | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://mgoblue.com/sports/2017/6/16/facilities-crisler-information) |
| 20 | University of Michigan | Michigan Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://mgoblue.com/sports/2017/6/16/facilities-michigan-stadium-html) |
| 21 | University of Alabama | Rammer Jammer | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 22 | University of Alabama | Denny Chimes | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://dennychimes.ua.edu/about/) |
| 23 | University of Alabama | Iron Bowl | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://parents.sl.ua.edu/posts/resources/2025/campus-lingo/) |
| 24 | University of Alabama | Dreamland BBQ | ARCHIVED_AROUND_CAMPUS | — |
| 25 | University of Alabama | Bryant-Denny Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://rolltide.com/sports/2016/6/10/facilities-bryant-denny-html) |
| 26 | Brigham Young University | LaVell Edwards Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://byucougars.com/lavell-edwards-stadium) |
| 27 | University of Kansas | Rock Chalk Chant | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://kuathletics.com/sports/2024/4/11/traditions) |
| 28 | University of Kansas | Allen Fieldhouse | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://kuathletics.com/news/2024/10/18/general-a-complete-breakdown-of-allen-fieldhouse-upgrades) |
| 29 | University of Kansas | David Booth Kansas Memorial Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://kuathletics.com/news/2026/1/22/kansas-football-announces-2026-season-tickets-on-sale) |
| 30 | University of Kansas | Phog Allen Statue | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://places.ku.edu/artwork/phog-allen) |
| 31 | University of Kansas | Booth Family Hall of Athletics | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://kuathletics.com/sports/2024/4/11/the-booth-family-hall-of-athletics) |
| 32 | University of Kansas | Jayhawk Walk | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 34 | University of Cincinnati | Nippert Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gobearcats.com/facilities/nippert-stadium) |
| 35 | University of Cincinnati | Bearcat Mascot Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.uc.edu/blog/what-is-a-bearcat.html) |
| 36 | University of Cincinnati | Down the Drive | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://magazine.uc.edu/issues/0915/down-the-drive.html) |
| 37 | University of Cincinnati | Fifth Third Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gobearcats.com/facilities/fifth-third-arena) |
| 38 | University of Cincinnati | Victory Bell | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gobearcats.com/news/2026/09/19/cincinnati-overcomes-21-point-deficit-claims-battle-for-the-victory-bell-with-35-31-win) |
| 39 | University of Cincinnati | Cincinnati Campus Game Day Experience | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gobearcats.com/facilities/nippert-stadium) |
| 47 | Arizona State University | Mountain America Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://sundevils.com/fans-community/game-day/gameday-guide) |
| 48 | Arizona State University | A Mountain | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tours.asu.edu/tempe/a-mountain) |
| 49 | Arizona State University | Sun Devil Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://sundevils.com/fans-community/game-day/gameday-guide) |
| 50 | Arizona State University | Inferno Student Section | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://sundevils.com/spirit/traditions) |
| 51 | Arizona State University | Territorial Cup Rivalry | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://sundevils.com/spirit/traditions/territorial-cup) |
| 52 | Arizona State University | Forks Up Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://alumni.asu.edu/traditions) |
| 112 | Kansas State University | Bill Snyder Family Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.kstatesports.com/news/2009/7/20/5583e65be4b06b726e665603_131478115769813575) |
| 113 | Kansas State University | Wabash Cannonball | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.k-state.edu/about/who-we-are/traditions/) |
| 114 | Kansas State University | Aggieville Game Day | ARCHIVED_AROUND_CAMPUS | — |
| 115 | Kansas State University | Wildcat Walk | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 116 | Kansas State University | Bramlage Coliseum | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.kstatesports.com/sports/2015/6/19/_131476205118409978?id=211) |
| 117 | Kansas State University | EMAW Tradition | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 118 | Oklahoma State University | Boone Pickens Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/sports/2015/6/18/GEN_0618155302) |
| 119 | Oklahoma State University | Sea of Orange | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/news/2021/11/10/football-fans-encouraged-to-wear-black-clothing-for-blackoutbps) |
| 120 | Oklahoma State University | Homecoming and Harvest Carnival | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/news/2026/10/20/cowboy-football-oklahoma-state-hosts-colorado-for-105th-homecoming-game) |
| 121 | Oklahoma State University | The Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/news/2026/9/9/general-know-before-you-go-oklahoma-state-football-vs-oregon) |
| 122 | Oklahoma State University | Gallagher-Iba Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/sports/2015/3/17/GEN_2014010157) |
| 123 | Oklahoma State University | Paddle People Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://okstate.com/news/2023/10/14/cowboy-football-postgame-quotes-osu-vs-kansas) |
| 124 | Texas Christian University | Amon G. Carter Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gofrogs.com/sports/2018/7/13/facilities-tcu-facilities-football-html) |
| 125 | Texas Christian University | Riff Ram Chant | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://magazine.tcu.edu/fall-2012/cheers-through-the-years/) |
| 126 | Texas Christian University | Frog Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gofrogs.com/news/2025/9/12/football-frogs-open-2025-home-slate-on-saturday-vs-abilene-christian) |
| 127 | Texas Christian University | Frog Horn Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tcu.edu/about/traditions.php) |
| 128 | Texas Christian University | Frog Fountain | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://tcu.edu/about/campus-landmarks.php) |
| 129 | Texas Christian University | Schollmaier Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://gofrogs.com/sports/2018/7/13/facilities-tcu-facilities-basketball-html) |
| 130 | Texas Tech University | Jones AT&T Stadium | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 131 | Texas Tech University | Masked Rider Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.depts.ttu.edu/provost/studentlife/spirit-squads/traditions-history.php) |
| 132 | Texas Tech University | Carol of Lights | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.ttu.edu/campus-events/carol-of-lights/) |
| 133 | Texas Tech University | Raider Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://texastech.com/news/2025/11/6/football-texas-tech-fan-information-for-college-gameday-byu) |
| 134 | Texas Tech University | Goin' Band from Raiderland | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://texastech.com/news/1999/10/20/Goin_Band_From_Raiderland_Entertaining_Football_Fans_For_74_Years) |
| 135 | Texas Tech University | United Supermarkets Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://texastech.com/facilities/detail/4) |
| 136 | University of Arizona | Arizona Stadium & Bear Down Tradition | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 137 | University of Arizona | Bear Down Motto & Button Salmon Legacy | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://arizonawildcats.com/sports/2013/4/18/208236191) |
| 138 | University of Arizona | McKale Center and ZonaZoo | PUBLISHED_CORRECTED_WITH_SOURCE | — |
| 139 | University of Arizona | Territorial Cup Rivalry | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://arizonawildcats.com/news/2026/11/23/football-no-16-arizona-to-host-arizona-state-for-100th-territorial-cup) |
| 140 | University of Arizona | Old Main | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.arizona.edu/campus-life/visit) |
| 141 | University of Arizona | Wilbur and Wilma Wildcat Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.arizona.edu/campus-life/spirit-traditions) |
| 154 | University of Central Florida | Bounce House | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.ucf.edu/news/a-tribute-to-20-years-of-the-bounce-house/) |
| 155 | University of Central Florida | Spirit Splash | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://osi.ucf.edu/programming-agencies/homecoming/homecoming-events-2025/) |
| 156 | University of Central Florida | Knight Walk & March to Victory | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://ucfknights.com/pregame-key-events-and-points-of-interest) |
| 157 | University of Central Florida | Charge On Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.ucf.edu/pegasus/behind-charge-on-commercial/) |
| 158 | University of Central Florida | Pegasus Palooza & The Knighting | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://palooza.sswb.ucf.edu/fall-palooza-26/) |
| 159 | University of Central Florida | Addition Financial Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://ucfknights.com/facilities/addition-financial-arena) |
| 161 | University of Colorado | Ralphie Run | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.colorado.edu/alumni/2026/04/15/top-10-cu-boulder-traditions-bring-buffs-together) |
| 162 | University of Colorado | Folsom Field | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://cubuffs.com/facilities/folsom-field/1) |
| 163 | University of Colorado | Pearl Street Stampede | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.colorado.edu/music/ensembles/bands/golden-buffalo-marching-band) |
| 164 | University of Colorado | Ralphie's Road Pregame Festival | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://cubuffs.com/news/2026/8/13/RalphiesRoad) |
| 165 | University of Colorado | Golden Buffalo Marching Band | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.colorado.edu/coloradan/2026/11/09/golden-buffalo-marching-band-soundtrack-folsom-field) |
| 166 | University of Colorado | Old Main & Norlin Quad | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.colorado.edu/today/2001/04/11/university-colorado-125th-anniversary-celebration-be-april-20-norlin-quad) |
| 167 | University of Houston | TDECU Stadium & Cougar Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://uhcougars.com/sports/2018/6/12/TDECU-Stadium-FAQ-html) |
| 168 | University of Houston | Cougar Pride Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.uh.edu/about/history/index.php) |
| 169 | University of Houston | Fertitta Center | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://uhcougars.com/sports/2018/6/12/facilities-facilities-html) |
| 170 | University of Houston | Frontier Fiesta | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.uh.edu/fiesta/) |
| 171 | University of Houston | Shasta Mascot Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.uh.edu/about/history/index.php) |
| 172 | University of Houston | Cougar Red Friday | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.uh.edu/dsa/crf/index.php) |
| 173 | West Virginia University | Mountaineer Field at Milan Puskar Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://wvusports.com/news/2025/8/4/fans-share-their-personal-mountaineer-football-experiences) |
| 174 | West Virginia University | Country Roads Sing-Along | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://wvusports.com/sports/2017/8/2/country-roads) |
| 175 | West Virginia University | The Mountaineer Mascot Tradition | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://mountaineer.wvu.edu/history/) |
| 176 | West Virginia University | Mountaineer Mantrip | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://seasontickets.wvusports.com/) |
| 177 | West Virginia University | WVU Coliseum | PUBLISHED_CORRECTED_WITH_SOURCE | [Source for hold](https://wvusports.com/news/2025/9/25/general-hope-coliseum) |
| 178 | West Virginia University | Woodburn Circle | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://stories.wvu.edu/icon) |
| 179 | Auburn University | Jordan-Hare Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://auburntigers.com/jordan-hare-stadium) |
| 180 | Auburn University | War Eagle Flight | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.auburn.edu/wareagle/see-wareagle.php) |
| 181 | Auburn University | Toomer's Corner Rolling | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://auburn.edu/about/traditions/) |
| 182 | Auburn University | Tiger Walk | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://auburntigers.com/news/2026/09/09/auburn-athletics-introduces-football-gameday-enhancements-for-2026-season) |
| 183 | Auburn University | Neville Arena | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://auburntigers.com/neville-arena-basketball) |
| 184 | Auburn University | Samford Hall | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://auburn.edu/administration/facilities/webapps/buildings/profile.php?bldg=aa_x0304) |
| 185 | Louisiana State University | Tiger Stadium (Death Valley) | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://lsusports.net/facilities/tiger-stadium) |
| 186 | Louisiana State University | Mike the Tiger Habitat | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.lsu.edu/mikethetiger/hours.php) |
| 187 | Louisiana State University | LSU Tailgating Culture | PUBLISHED_CORRECTED_WITH_SOURCE | [Source for hold](https://lsusports.net/gameday/tailgating-parking) |
| 188 | Louisiana State University | Victory Hill | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://lsusports.net/news/2026/09/11/football-returns-to-death-valley-for-matchup-with-louisiana-tech) |
| 189 | Louisiana State University | Golden Band from Tigerland | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.lsu.edu/cmda/bands/athletic/index.php) |
| 190 | Louisiana State University | Memorial Tower & Parade Ground | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://unlimited.lsu.edu/rotc/about/history.php) |
| 191 | Mississippi State University | Cowbell Tradition | PUBLISHED_CORRECTED_WITH_SOURCE | [Source for hold](https://hailstate.com/sports/2017/5/15/football-gameday-a-z) |
| 192 | Mississippi State University | The Junction | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.msstate.edu/about/traditions/junction) |
| 193 | Mississippi State University | Davis Wade Stadium | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://hailstate.com/news/2026/9/1/football-whats-new-at-davis-wade-stadium-in-2026-plus-key-dates-to-know) |
| 194 | Mississippi State University | Dudy Noble Field & Left Field Lounge | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://hailstate.com/news/2026/10/22/baseball-diamond-dawgs-reveal-full-2027-schedule) |
| 195 | Mississippi State University | Cowbell Yell | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www4.msstate.edu/state-spotlight/2026/09/cowbell-yell) |
| 196 | Mississippi State University | Drill Field | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://www.admissions.msstate.edu/student-experience/traditions) |
| 197 | Texas A&M University | Midnight Yell Practice | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://12thman.com/news/2023/08/29/2023-football-gameday-information-know-before-you-go) |
| 198 | Texas A&M University | Kyle Field | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://12thman.com/facilities/kyle-field) |
| 199 | Texas A&M University | Corps of Cadets Step-Off | PUBLISHED_CORRECTED_WITH_SOURCE | [Source for hold](https://corps.tamu.edu/event/btho-kentucky/) |
| 200 | Texas A&M University | Aggie Band March-In | STAGED_SOURCE_CANDIDATE | [Primary candidate](https://corps.tamu.edu/fightin-texas-aggie-band/) |
| 201 | Texas A&M University | Academic Plaza & Bonfire Memorial | PUBLISHED_CORRECTED_WITH_SOURCE | [Primary evidence](https://president.tamu.edu/communications/2026/10/presidents-monthly-update-october-2026.html) |
| 202 | Texas A&M University | Aggie Ring Tradition | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://www.aggienetwork.com/ring/) |
| 215 | University of Arkansas | Calling the Hogs | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://arkansasrazorbacks.com/traditions/) |
| 251 | University of Florida | The Swamp (Ben Hill Griffin Stadium) | PUBLISHED_CORRECTED_WITH_SOURCE | [Primary evidence](https://floridagators.com/facilities/detail/1) |
| 252 | University of Florida | Gator Walk | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://floridagators.com/news/2026/4/8/football-orange-blue-game-presented-by-florida-victorious-what-you-need-to-know) |
| 266 | University of Florida | Florida Traditions | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://floridagators.com/sports/2015/12/10/_traditions_) |
| 267 | University of Florida | Exactech Arena at the Stephen C. O'Connell Center | PUBLISHED_CORRECTED_WITH_SOURCE | [Primary evidence](https://floridagators.com/news/2026/11/11/tower-hill-insurance-makes-significant-investment-in-gator-athletics-with-naming-rights-to-tower-hill-arena) |
| 268 | University of Florida | Century Tower | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://arts.ufl.edu/programs-schools/school-of-music/programs-applying/keyboard/carillon-studio/) |
| 270 | University of Florida | Florida Gators Tailgating Culture | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://police.ufl.edu/how-do-i/football-game-day-information/) |
| 271 | University of Georgia | Sanford Stadium & Between the Hedges | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://georgiadogs.com/sports/2023/7/11/facility-SanfordStadium) |
| 272 | University of Georgia | Dawg Walk | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://georgiadogs.com/sports/2019/7/17/dawg-walk) |
| 273 | University of Georgia | Uga Mascot Tradition | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://georgiadogs.com/sports/2017/6/16/uga?id=60) |
| 274 | University of Georgia | Chapel Bell Celebrations | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://digilab.libs.uga.edu/scl/exhibits/show/covered_with_glory/chapel_bell) |
| 275 | University of Georgia | Georgia Redcoat Marching Band | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://bands.uga.edu/redcoats) |
| 276 | University of Georgia | North Campus & The Arch | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://alumni.uga.edu/pillars-of-the-arch/) |
| 277 | University of Kentucky | Kroger Field | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://ukathletics.com/facilities/kroger-field/) |
| 278 | University of Kentucky | Big Blue Madness | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://ukathletics.com/news/2026/09/18/2026-big-blue-madness-tickets-sold-out/) |
| 279 | University of Kentucky | Kentucky Basketball at Rupp Arena | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://ukathletics.com/facilities/rupp-arena/) |
| 280 | University of Kentucky | Wildcat Walk | PUBLISHED_CORRECTED_WITH_SOURCE | [Primary evidence](https://ukathletics.com/football-gameday-information/) |
| 281 | University of Kentucky | Kentucky Wildcats Marching Band | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://finearts.uky.edu/ukbands/athletic) |
| 282 | University of Kentucky | Memorial Hall & Historic Campus | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://libguides.uky.edu/AnnRiceOHanlon/MemorialHall) |
| 283 | University of Mississippi (Ole Miss) | The Grove | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://olemisssports.com/sports/2018/7/20/trads-the-grove-html) |
| 284 | University of Mississippi (Ole Miss) | Vaught-Hemingway Stadium | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://olemisssports.com/news/2026/9/10/football-unveils-2026-gameday-enhancements-adjustments) |
| 285 | University of Mississippi (Ole Miss) | Walk of Champions | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://olemisssports.com/sports/2018/7/20/trads-the-grove-html) |
| 286 | University of Mississippi (Ole Miss) | The Lyceum | PUBLISHED_CORRECTED_WITH_SOURCE | [Primary evidence](https://web20.olemiss.edu/news/wordpress/um-advisory-committee-history-context-submits-final-report/) |
| 287 | University of Mississippi (Ole Miss) | Pride of the South Marching Band | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://olemiss.edu/music/ensembles/band/pride-of-the-south/) |
| 288 | University of Mississippi (Ole Miss) | Oxford Square Game-Day Experience | ARCHIVED_AROUND_CAMPUS | [Primary evidence](https://egrove.olemiss.edu/cof_oxfsq/) |
| 289 | University of Missouri | Faurot Field at Memorial Stadium & The Rock M | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://mutigers.com/memorial-stadiumfaurot-field) |
| 290 | University of Missouri | Tiger Walk | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://mutigers.com/news/2026/08/31/mizzou-athletics-announces-fan-experience-enhancements-operations-updates-for-football-game-days) |
| 291 | University of Missouri | Homecoming Tradition | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://mizzouweekly.missouri.edu/archive/2011/33-4/homecoming-turns-100-was-mizzous-the-first-/index.php.html) |
| 292 | University of Missouri | Mizzou Marching Band | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://music.missouri.edu/ensemble/marching-mizzou) |
| 293 | University of Missouri | Jesse Hall & The Columns | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://showme.missouri.edu/2022/a-century-as-jesse-hall/) |
| 294 | University of Missouri | Mizzou Arena | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://mutigers.com/news/2026/10/29/athletics-announces-basketball-experience-operations-updates-for-mizzou-arena) |
| 295 | University of Oklahoma | Gaylord Family–Oklahoma Memorial Stadium | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://soonersports.com/facilities/gaylord-family-oklahoma-memorial-stadium/21) |
| 296 | University of Oklahoma | The Sooner Schooner | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://soonersports.com/sports/2023/10/24/sooner-traditions) |
| 297 | University of Oklahoma | The Walk of Champions | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://soonersports.com/news/2025/11/28/football-game-primer-ou-vs-lsu) |
| 298 | University of Oklahoma | The Pride of Oklahoma Marching Band | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://www.ou.edu/finearts/music/bands/pride) |
| 299 | University of Oklahoma | Owen Field Pregame Traditions | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://soonersports.com/sports/2023/10/24/sooner-traditions) |
| 300 | University of Oklahoma | Bizzell Memorial Library & South Oval | STAGED_SOURCE_CANDIDATE | [Primary evidence](https://libraries.ou.edu/visit-study/locations/bizzell-memorial-library) |

## Priority holds and founder decisions

- **Venue name corrections**: Texas Tech #130 Galaxy Stadium (formerly Jones AT&T); Arizona #136 Casino Del Sol Stadium (formerly Arizona Stadium); Arizona #138 current McKale Center at ALKEME Arena (retain McKale and ZonaZoo history). Documented in [5 draft corrections](./wave-b-three-priority-corrections-drafts.md) and [2 Arizona drafts](./wave-b-arizona-two-venue-rename-drafts.md).
- **Kansas #32**: team-entrance tradition officially Hawk Walk, not published Jayhawk Walk. Title change needed, preserve slug.
- **Alabama #21**: opponent-directed Rammer Jammer requires candid sportsmanship history, not a false generic cheer description.
- **Campus-first scope**: Alabama Dreamland BBQ #24 and Kansas State Aggieville #114 are off-campus commercial/entertainment entries; Colorado Pearl Street Stampede #163 is university-sponsored but downtown. Founder only authorized removing Utah Crown Burger specifically; **do not auto-delete these three**.
- **Historical/current-operation**: K-State Wildcat Walk #115 has older official evidence, current operation not verified; EMAW slogan #117 warrants gendered historical context.

## New holds from the next 40

- **BYU #8 ROC**: expand historically inaccurate basketball-only description to multisport ROC (Roar of Cougars).
- **WVU #177 WVU Coliseum**: official rename to **Hope Coliseum**, September 2025; retain historical context and existing URL.
- **LSU #187 Tailgating**: remove unsupported promise of live bands/performers in tailgating areas, contrary to venue policy.
- **Mississippi State #191 Cowbell Tradition**: clarify Davis Wade-specific permitted periods and Humphrey Coliseum basketball prohibition.
- **Texas A&M #199 Corps Step-Off**: avoid permanent claim that cadets march toward or into Kyle Field; distinguish Corps March-In from Aggie Band.

## Eight founder-approved history and operations corrections — drafts staged, not published

- **Dec. 5, 2026:** Founder approved eight remaining editorial correction *directions*. Complete articles, sources, and original URL protection are in [eight-story draft package](./wave-b-eight-history-operations-approved-direction-release-candidate.md) and [guarded manifest](./wave-b-eight-history-operations-staged-manifest.json). **All eight production baselines matched** preflight; no release attempted.
- **Release overview:** [all 17 complete corrections — publication review index](./wave-b-17-corrections-release-review-index.md). All editorial directions are resolved; full-copy acceptance, independent human factual review if required, and production authorization remain separate.

## Nine founder-approved factual corrections — draft staged, not published

- **Dec. 5, 2026:** Founder approved all nine correction *directions*. See [complete nine-article release candidate](./wave-b-nine-factual-corrections-approved-direction-release-candidate.md) and [protected manifest](./wave-b-nine-factual-corrections-staged-manifest.json) with new text, source URLs and original production fingerprints. **9 of 9** read-only baseline checks passed. No production modifications. Eight historical/visitor-policy holds still need an editorial decision.

## Founder approvals and release staging

- **Dec. 5, 2026:** Dreamland BBQ #24, Aggieville Game Day #114 and Oxford Square #288 archived and removed from production; full original records retained for Around Campus.
- **Dec. 5, 2026:** Official university athletic home venues may remain core Experiences even when off campus, such as UK Rupp Arena and UCLA's Rose Bowl. Rupp #279 retained with its existing title and slug and [institutional source candidate](./wave-b-rupp-arena-off-campus-official-venue-source-candidate.json) staged. CU's Pearl Street Stampede is an unresolved separate off-campus university celebration question.

## Additional founder decision — downtown university-sponsored tradition

- **Dec. 5, 2026:** Founder approved continuing **official university-sponsored off-campus traditions** as Experiences, beyond strictly off-campus athletic home venues. Colorado **Pearl Street Stampede** #163 remains live, with its [conditional source candidate](./wave-b-colorado-pearl-street-stampede-source-candidate.json) staged. Unlike independently owned shopping/restaurant destinations, this is a university-led school tradition. Verify season-specific branding and schedule before a citation or story update.

## Seven additional final-39 exceptions

- **Texas A&M #201:** Academic Plaza and Bonfire Memorial are separate sites; geography and remembrance need correction.
- **Florida #251:** Ben Hill Griffin Stadium's official capacity is 88,548, contradicting current 'over 90,000' wording.
- **Florida #267:** current **Tower Hill Arena**, within the Stephen C. O'Connell Center, replaces the old Exactech name (November 2026).
- **Kentucky #279:** Rupp Arena is downtown but serves as official UK men's basketball home; determine campus-first exception for genuine university sports venues.
- **Kentucky #280:** official team arrival is **Cat Walk**, not published 'Wildcat Walk'.
- **Ole Miss #286:** Lyceum heritage story should acknowledge construction by enslaved workers, as the institution's research reports.
- **Ole Miss #288:** Oxford Square is downtown commercial rather than a campus experience; earmark for future Around Campus discovery.

## Audit package index

- [Utah and Ohio State first 10 source triage](./wave-b-first-10-source-evidence.md); [8 staged source candidates](./wave-b-eight-source-candidates.json).
- [Michigan, Alabama, Kansas, Cincinnati, Arizona State, Kansas State — 34 articles](./wave-b-six-schools-34-evidence-ledger.md); [28 staged sources](./wave-b-six-schools-28-source-candidates.json).
- [Oklahoma State, TCU, Texas Tech — 18 articles](./wave-b-osu-tcu-ttu-18-source-ledger.md); [17 staged sources](./wave-b-osu-tcu-ttu-17-source-candidates.json).
- [Arizona, UCF, Colorado — 18 articles](./wave-b-arizona-ucf-colorado-18-ledger.md); [15 staged sources](./wave-b-arizona-ucf-colorado-15-candidates.json).
- [Three priority story rewrite drafts](./wave-b-three-priority-corrections-drafts.md); [Two Arizona venue-name story drafts](./wave-b-arizona-two-venue-rename-drafts.md).
- [Next 40 (BYU, Houston, WVU, Auburn, LSU, Mississippi State, Texas A&M) source/claim ledger](./wave-b-next40-byu-houston-wvu-auburn-lsu-msu-tamu-ledger.md); [33 staged source candidates](./wave-b-next40-33-source-candidates.json); [five correction drafts](./wave-b-next40-five-correction-drafts.md).
- [Final 39 (TAMU, Arkansas, Florida, Georgia, Kentucky, Ole Miss, Missouri, Oklahoma) evidence ledger](./wave-b-final39-evidence-ledger.md); [32 staged source candidates](./wave-b-final39-32-source-candidates.json).

**Next procedure:** independently check staged links and exact published body claims one final time, prepare small guarded release groups with immutable production fingerprints, secure publication authorization for each group, and keep high-risk holds excluded. All 157 records have now been assessed. Next consolidate 22 held records for founder approval, finalize claim-level URL checks for 133 source candidates, and release citations in guarded approved batches. All article URLs and the richer code-based BYU pilots must remain intact. Local-food and off-campus suggestions should be scoped separately from the campus-first Experience directory.

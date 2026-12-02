import type { RivalryPilot } from "./verifiedPilots";

/**
 * Ten reciprocal Wave 3 rivalry cards from original sourced research.
 * Staging only — founder editorial approval required for any production merge.
 * See research/rivalries/all-schools/wave-03 in draft research PR #24.
 */
export const waveThreeRivalries: readonly RivalryPilot[] = [
  {
    id: "army-navy",
    title: "Army–Navy Game",
    sport: "Football",
    status: "Active",
    schools: ["army", "navy"],
    paragraphs: [
      "The Army–Navy Game began in 1890 on The Plain at West Point, after cadets and midshipmen found a reason to meet on a football field. They now represent two academies whose paths to service are different but whose sense of duty is shared.",
      "On game day, the uniforms, traditions, and marching students are as much a part of the gathering as the football itself. The academies are scheduled to meet again on December 12, 2026—a reminder that a treasured rivalry can honor the people on both sidelines.",
    ],
    highlight: "Two academies, two kinds of service: cadets and midshipmen began their football tradition together at West Point in 1890.",
    backgroundNote: "The 2026 game was scheduled for December 12 at MetLife Stadium; as of December 1, it has not yet been played.",
    sources: [
      { title: "Army West Point Athletics — Origin and cadet Dennis Michie (2015)", href: "https://goarmywestpoint.com/news/2015/12/11/FB_1211154228" },
      { title: "Naval Academy Athletics — 2020 return to West Point venue", href: "https://navysports.com/news/2020/10/23/football-2020-army-navy-game-presented-by-usaa-to-be-played-at-west-point.aspx" },
      { title: "Army-Navy Game — 2026 date and location", href: "https://armynavygame.com/football-faqs" },
      { title: "Army West Point — 2026 demand and mission", href: "https://goarmywestpoint.com/news/2026/9/28/athletics-2026-army-navy-football-tickets-now-sold-out" },
    ],
  },
  {
    id: "old-oaken-bucket",
    title: "The Old Oaken Bucket",
    sport: "Football",
    status: "Active",
    schools: ["indiana", "purdue"],
    paragraphs: [
      "The Old Oaken Bucket looks like something borrowed from an Indiana farmhouse—and that is exactly why alumni of Indiana and Purdue chose it in 1925. The schools' football meetings began in 1891, long before the weathered bucket became their shared traveling trophy.",
      "An old letter in the Indiana University Archives tells how alumni from both schools worked together to find it. Its chain of letters records the trophy's journeys between Bloomington and West Lafayette. One state, two university families, and an unusually humble piece of history.",
    ],
    highlight: "Alumni from both universities jointly chose a humble wooden bucket as a shared traveling football trophy in 1925.",
    backgroundNote: "Indiana and Purdue first met in football in 1891; the 1925 bucket's alleged Civil War connection is folklore, not authenticated history.",
    sources: [
      { title: "Indiana University Archives — 1936 letter recalling jointly designed bucket (2016)", href: "https://blogs.libraries.indiana.edu/iubarchives/2016/11/15/sybucket/" },
      { title: "Purdue Athletics — Trophy Rivalries", href: "https://purduesports.com/trophy-rivalries" },
      { title: "Indiana Athletics — Old Oaken Bucket 2025 history", href: "https://iuhoosiers.com/news/2025/11/24/football-football-gameday-old-oaken-bucket-week-14" },
    ],
  },
  {
    id: "paul-bunyan",
    title: "The Paul Bunyan Trophy",
    sport: "Football",
    status: "Active",
    schools: ["michigan", "michigan-state"],
    paragraphs: [
      "A four-foot Paul Bunyan stands with his boots on a map of Michigan, flanked by the university flags of the Wolverines and Spartans. Governor G. Mennen Williams helped establish the trophy in 1953 to recognize Michigan State's place in the Big Ten.",
      "The football relationship was already much older. Today the trophy offers students and alumni from Ann Arbor and East Lansing a giant-sized story that belongs to both universities—and a reason to learn about another campus in the same state.",
    ],
    highlight: "A wooden Paul Bunyan stands on a map of Michigan on the trophy that Governor G. Mennen Williams provided in 1953.",
    backgroundNote: "The rivalry predates the 1953 trophy; the governor's gesture marked MSU's Big Ten membership. Michigan–Ohio State is a separate major rivalry not yet in CTG's reviewed registry.",
    sources: [
      { title: "Michigan State Athletics — 2026 Paul Bunyan Trophy historical note", href: "https://msuspartans.com/news/2026/11/3/football-spartans-wolverines-battle-for-paul-bunyan-trophy-saturday-night" },
      { title: "Michigan Athletics — official Paul Bunyan Trophy history", href: "https://mgoblue.com/sports/2017/6/16/football-paul-bunyan-trophy" },
      { title: "Michigan State 1999 Athletics — century of rivalry", href: "https://msuspartans.com/news/1999/10/4/football_meets_michigan_in_battle_of_unbeatens" },
    ],
  },
  {
    id: "victory-bell-usc-ucla",
    title: "The Victory Bell",
    sport: "Football · Broader crosstown sports",
    status: "Active",
    schools: ["ucla", "usc"],
    paragraphs: [
      "The Victory Bell once hung on a railroad locomotive. It became a UCLA gift in 1939, vanished in an infamous student prank in 1941, and emerged as the shared USC–UCLA football trophy under an agreement reached by both schools' student leaders in 1942.",
      "The Trojans and Bruins, whose Los Angeles campuses sit only miles apart, often wear their distinctive home colors when they meet. The Bell's history reminds visitors that a rivalry is most worth celebrating when both schools choose a tradition they can share.",
    ],
    highlight: "An old locomotive bell became a shared prize by agreement of both student bodies in 1942, after an earlier student prank.",
    backgroundNote: "UCLA was given the bell in 1939 and USC students took it in 1941. The historical theft is documented, not endorsed. The Crosstown Cup is a separate all-sports competition.",
    sources: [
      { title: "UCLA Athletics — 2025 UCLA–USC football history", href: "https://uclabruins.com/news/2025/11/25/football-to-fight-for-victory-bell-at-usc-saturday" },
      { title: "USC Athletics — historical Victory Bell account", href: "https://usctrojans.com/sports/2018/7/25/usc-history-traditions-victory-bell-statue-ucla" },
      { title: "USC Athletics — 2024 home-jersey tradition", href: "https://usctrojans.com/news/2024/11/20/usc-trojans-football-game-preview-notes-ucla-bruins-rose-bowl-stadium-rivalry-tv-nbc" },
    ],
  },
  {
    id: "iron-skillet",
    title: "The Iron Skillet",
    sport: "Football",
    status: "Intermittent",
    schools: ["smu", "tcu"],
    paragraphs: [
      "An ordinary iron cooking skillet became the traveling trophy for SMU and TCU after World War II. Students helped create the tradition, the original skillet disappeared, and the universities revived the award in 1993.",
      "The Mustangs of Dallas and Horned Frogs of Fort Worth first met in football in 1915. Their last scheduled matchup was in September 2025, so the series is on hiatus. The story remains a delightful reminder of how neighboring university communities can give an everyday object a special meaning.",
    ],
    highlight: "A school-made postwar skillet trophy was lost, then brought back as a shared tradition in 1993.",
    backgroundNote: "The rivalry dates to 1915; multiple folklore versions describe its original skillet. The September 2025 football meeting was the last then scheduled, and no annual renewal is established.",
    sources: [
      { title: "SMU Athletics — 1999 skillet history and 1993 revival", href: "https://smumustangs.com/news/1999/11/24/SMU_Battles_TCU_in_Annual_Iron_Skillet_Game" },
      { title: "TCU Athletics — 2025 rivalry origin variants and scheduling hiatus", href: "https://gofrogs.com/news/2025/9/19/football-frogs-host-smu-for-104th-battle-for-the-iron-skillet" },
      { title: "SMU Athletics — September 2025 series preview", href: "https://smumustangs.com/news/2025/9/16/football-smu-and-tcu-meet-up-for-104th-battle-for-iron-skillet-saturday-at-11-am" },
    ],
  },
  {
    id: "i4-rivalry",
    title: "UCF and South Florida",
    sport: "Football · Historic all-sports",
    status: "Historic",
    schools: ["ucf", "usf"],
    paragraphs: [
      "Orlando and Tampa are linked by Interstate 4, and their universities once turned that road into a symbol of an all-sports rivalry. UCF and South Florida jointly launched the formal I-4 series in September 2016. That November, they unveiled a separate football trophy inspired by the familiar highway sign.",
      "Football meetings have been on hold since 2022 following conference changes, but the relationship remains part of the schools' history. Its most interesting lesson is that different university communities can share a regional identity while maintaining their own colors and traditions.",
    ],
    highlight: "A jointly designed highway-sign trophy was unveiled for the UCF–USF football game in November 2016, separate from the overall all-sports award.",
    backgroundNote: "The formal all-sports title was War on I-4; CTG uses a neutral title. Football stopped meeting after 2022 and no renewal had been agreed as of September 2026.",
    sources: [
      { title: "UCF Athletics — UCF/USF joint 2016 all-sports announcement", href: "https://ucfknights.com/news/2016/09/21/ucf-usf-debut-rivalry-series" },
      { title: "USF Athletics — 2016 recognition of I-4 rivalry", href: "https://gousfbulls.com/news/2016/9/21/211180079" },
      { title: "USF Athletics — 2016 football trophy and separate all-sports award", href: "https://gousfbulls.com/news/2016/11/20/211310997" },
      { title: "Orlando Sentinel — Sept. 2026 football renewal impasse", href: "https://sports.yahoo.com/articles/ucf-usf-won-t-revisit-180800388.html" },
    ],
  },
  {
    id: "i35-rivalry",
    title: "The I-35 Rivalry",
    sport: "Football · Other university sports",
    status: "Active",
    schools: ["texas-state", "utsa"],
    paragraphs: [
      "San Marcos and San Antonio are close neighbors along Interstate 35. Texas State and UTSA established an all-sports I-35 competition in 2007–08, years before their football teams met in 2012.",
      "The series rules published by UTSA in 2009 deserve special applause: they explicitly called for good sportsmanship, courtesy and respect for others. Those principles helped define a trophy shared by Bobcats and Roadrunners. Their football series continued in 2026 despite changing conferences, making the drive between the two university towns part of the celebration.",
    ],
    highlight: "The I-35 competition's written rules, published by UTSA in 2009, literally required respect, generosity and sportsmanship.",
    backgroundNote: "The all-sports trophy was introduced before the first football meeting in 2012. Texas State entered the Pac-12 for 2026 while UTSA remained in the American.",
    sources: [
      { title: "Texas State Athletics — 2008 inaugural all-sports I-35 trophy", href: "https://txst.com/news/2008/5/30/053008aaa_122.aspx" },
      { title: "UTSA Athletics — 2009 all-sports rules and sportsmanship standard", href: "https://goutsa.com/news/2009/09/01/i-35-orange-vs-maroon-rivalry-series" },
      { title: "UTSA Athletics — 2017 sponsorship and football series history", href: "https://goutsa.com/news/2017/08/22/utsa-texas-state-to-launch-h-e-b-i-35-showdown-for-football-series" },
      { title: "Texas State Athletics — 2026 football and Pac-12 context", href: "https://txst.com/news/2026/9/10/football-game-preview-txst-vs-utsa.aspx" },
    ],
  },
  {
    id: "battle-i10",
    title: "Battle of I-10",
    sport: "Football · Other sports",
    status: "Intermittent",
    schools: ["new-mexico-state", "utep"],
    paragraphs: [
      "An interstate highway brings the University of Texas at El Paso and New Mexico State University within about 40 miles of each other. Their football relationship began in 1914, long before fans started calling the meeting the Battle of I-10.",
      "Las Cruces and El Paso each offer a distinctive desert university setting. UTEP's move to the Mountain West in 2026 paused their football meetings, although the universities' wider sporting connections remain. This is a regional rivalry whose history is more lasting than any single schedule.",
    ],
    highlight: "Two universities just about forty miles apart share a football connection beginning in 1914.",
    backgroundNote: "UTEP moved to the Mountain West on July 1, 2026 and the football game did not appear on 2026 schedules; other sports should not be described as ending.",
    sources: [
      { title: "New Mexico State Athletics — November 2025 rivalry history", href: "https://nmstatesports.com/news/2025/11/18/football-aggies-meet-miners-in-102nd-battle-of-i-10.aspx" },
      { title: "UTEP Athletics — 2026 Mountain West move and official schedule", href: "https://utepminers.com/news/2026/3/9/utep-announces-2026-football-schedule-miners-open-mw-era.aspx" },
      { title: "KTSM local reporting — July 2025 postponement", href: "https://sports.yahoo.com/article/utep-nm-state-football-rivalry-062016196.html" },
    ],
  },
  {
    id: "fremont-cannon",
    title: "The Fremont Cannon",
    sport: "Football",
    status: "Active",
    schools: ["nevada---las-vegas", "nevada-reno"],
    paragraphs: [
      "The Fremont Cannon is no ordinary traveling trophy. Inspired by a nineteenth-century explorer's mountain howitzer, a replica cannon was created in 1970 for football meetings between Nevada and UNLV. Their series had begun the year before.",
      "UNLV's first football coach, himself a Nevada alumnus, helped connect supporters from both university communities to create the prize. The result is a memorable symbol of northern and southern Nevada—and proof that a rivalry can grow from people whose lives already connect the two schools.",
    ],
    highlight: "UNLV's first coach, a Nevada graduate, helped establish the replica cannon as the shared trophy in 1970.",
    backgroundNote: "The series began in 1969, the replica in 1970. Frémont's alleged abandonment of the original gun is legend, not documented provenance for the trophy.",
    sources: [
      { title: "Nevada Athletics — historical Fremont Cannon trophy account", href: "https://nevadawolfpack.com/sports/2021/8/27/the-fremont-cannon.aspx" },
      { title: "UNLV Athletics — origins of the Fremont Cannon", href: "https://unlvrebels.com/sports/2018/5/18/trads-unlv-trads-cannon-html" },
      { title: "Nevada Athletics — 2019 chronological history, series debut and cannon debut", href: "https://nevadawolfpack.com/news/2019/11/29/football-nevada-unlv-a-history-of-the-rivalry" },
    ],
  },
  {
    id: "wku-mtsu",
    title: "Western Kentucky and Middle Tennessee",
    sport: "Football",
    status: "Active",
    schools: ["middle-tennessee-state", "western-kentucky"],
    paragraphs: [
      "Western Kentucky and Middle Tennessee have been football neighbors since 1914, with about a hundred miles separating Bowling Green and Murfreesboro. The Hilltoppers and Blue Raiders have traveled that road across generations of school traditions.",
      "The series has acquired a combative unofficial nickname, but a Middle Tennessee coach once made the healthier point: he respects the players and coaches on the other side. That's the version of the rivalry we want to celebrate—two different universities with a long shared history and plenty to admire.",
    ],
    highlight: "A roughly hundred-mile road trip connects two university towns with a football history dating to 1914.",
    backgroundNote: "Some official coverage uses an unofficial combative nickname; CTG uses the neutral university names, reflecting the 2017 MTSU coach's explicit respect for his rivals.",
    sources: [
      { title: "Western Kentucky Athletics — 2022 rivalry background", href: "https://wkusports.com/news/2022/10/10/football-tops-to-take-on-mtsu-in-100-miles-of-hate-rivalry" },
      { title: "Middle Tennessee Athletics — 2020 rival regional history", href: "https://goblueraiders.com/news/2020/9/28/football-raiders-looking-for-a-rivalry-win" },
      { title: "Middle Tennessee Athletics — 2017 coach explicitly rejects hateful phrase", href: "https://goblueraiders.com/news/2017/11/13/football-mt-vs-wku-presser" },
      { title: "WKU Athletics — original 1914 entry in opponent history", href: "https://wkusports.com/sports/football/opponent-history/middle-tennessee-state/40" },
    ],
  },
];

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
      "The gathering is built around the students as well as their teams. In 2020, when Pennsylvania's attendance limits would have kept the full Corps of Cadets and Brigade of Midshipmen from attending, the academies moved the game to West Point. The tradition came back to campus so its people could come, too.",
    ],
    highlight: "Cadets and midshipmen began their football tradition together on The Plain at West Point in 1890.",
    backgroundNote: "The first four games, from 1890 through 1893, alternated between the academy campuses. Philadelphia later became a frequent host.",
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
    backgroundNote: "Football meetings began in 1891. The trophy grew from a joint alumni project in 1925, documented in a later letter preserved by Indiana University Archives. Accounts of the bucket's earlier whereabouts differ.",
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
      "The football relationship was already decades old when Bunyan arrived. With both flags beside him and the state beneath his feet, the wooden giant has a home in the story of each university.",
    ],
    highlight: "A wooden Paul Bunyan stands on a map of Michigan on the trophy that Governor G. Mennen Williams provided in 1953.",
    backgroundNote: "The trophy arrived in 1953 to mark Michigan State's Big Ten membership; the schools' football rivalry was already decades old.",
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
      "The universities have another shared tradition: USC in cardinal jerseys and UCLA in blue. When USC brought its home colors back to the away game in 2008, the rules cost the Trojans a timeout. UCLA immediately used one of its own to even things up.",
    ],
    highlight: "An old locomotive bell became a shared prize by agreement of both student bodies in 1942, after an earlier student prank.",
    backgroundNote: "The Victory Bell is the football trophy established by the student agreement in 1942. The Crosstown Cup is a separate all-sports competition.",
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
      "SMU's athletics history traces the Iron Skillet trophy to a joint student tradition after World War II. The original skillet disappeared and the tradition faded, until the award returned in 1993.",
      "The Mustangs of Dallas and Horned Frogs of Fort Worth first met in football in 1915. Their last scheduled matchup came in September 2025, and the series is on hiatus. A very ordinary piece of cookware now carries more than a century of Metroplex football history.",
    ],
    highlight: "SMU and TCU revived their lost Iron Skillet trophy tradition in 1993.",
    backgroundNote: "The football series began in 1915. TCU records more than one account of the skillet's origins; SMU documents the lost trophy and its 1993 revival. The series paused after September 2025.",
    sources: [
      { title: "SMU Athletics — 1999 skillet history and 1993 revival", href: "https://smumustangs.com/news/1999/11/24/SMU_Battles_TCU_in_Annual_Iron_Skillet_Game" },
      { title: "TCU Athletics — 2025 rivalry origin variants and scheduling hiatus", href: "https://gofrogs.com/news/2025/9/19/football-frogs-host-smu-for-104th-battle-for-the-iron-skillet" },
      { title: "SMU Athletics — September 2025 series preview", href: "https://smumustangs.com/news/2025/9/16/football-smu-and-tcu-meet-up-for-104th-battle-for-iron-skillet-saturday-at-11-am" },
    ],
  },
  {
    id: "i4-rivalry",
    title: "UCF and South Florida",
    sport: "Football (paused) and baseball",
    status: "Intermittent",
    schools: ["ucf", "usf"],
    paragraphs: [
      "Orlando and Tampa share a familiar landmark: the Interstate 4 sign. UCF and South Florida launched their formal all-sports series in September 2016. That November, representatives from both universities unveiled a separate football trophy with a detachable pewter version of the road sign—Orlando on one side, Tampa on the other.",
      "The football teams last met in 2022, before UCF joined the Big 12, but the rivalry reaches beyond football. Their baseball programs met again in 2026, giving Knights and Bulls another reason to follow the road between their university communities.",
    ],
    highlight: "Representatives from both universities designed a football trophy with Orlando on one side of its I-4 sign and Tampa on the other.",
    backgroundNote: "The all-sports points competition and its separate football trophy were introduced in 2016. Football last met in 2022; baseball meetings continued in 2026.",
    sources: [
      { title: "UCF Athletics — Joint all-sports series announcement (2016)", href: "https://ucfknights.com/news/2016/09/21/ucf-usf-debut-rivalry-series" },
      { title: "USF Athletics — Separate football trophy design and unveiling (2016)", href: "https://gousfbulls.com/news/2016/11/20/211310997" },
      { title: "USF Athletics — Football meetings through November 2022", href: "https://gousfbulls.com/sports/football/opponent-history/central-florida/34" },
      { title: "University of Central Florida — Rivalries after the Big 12 move (2023)", href: "https://www.ucf.edu/news/ucf-rivalries-old-and-new/" },
      { title: "UCF Athletics — Continued baseball meetings (2026)", href: "https://ucfknights.com/news/2026/02/28/baseball-drops-saturday-twin-bill-to-south-florida" },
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
      "The series rules published by UTSA in 2009 included a memorable condition: poor sportsmanship could cost a school points. Alongside the athletic results, they made room for courtesy, self-control and concern for others. The Bobcats and Roadrunners continued their football meetings in 2026, even after another round of conference changes.",
    ],
    highlight: "Published I-35 series rules made generosity, courtesy and respect part of the competition—and allowed poor sportsmanship to cost points.",
    backgroundNote: "The all-sports competition began in 2007–08; the cited sportsmanship rules were published in 2009. Football meetings began in 2012 and continued in 2026.",
    sources: [
      { title: "Texas State Athletics — 2008 inaugural all-sports I-35 trophy", href: "https://txst.com/news/2008/5/30/053008aaa_122.aspx" },
      { title: "UTSA Athletics — 2009 all-sports charter and sportsmanship standard", href: "https://goutsa.com/news/2009/09/01/i-35-orange-vs-maroon-rivalry-series" },
      { title: "UTSA Athletics — 2017 sponsorship and football series history", href: "https://goutsa.com/news/2017/08/22/utsa-texas-state-to-launch-h-e-b-i-35-showdown-for-football-series" },
      { title: "Texas State Athletics — 2026 football and Pac-12 context", href: "https://txst.com/news/2026/9/10/football-game-preview-txst-vs-utsa.aspx" },
    ],
  },
  {
    id: "battle-i10",
    title: "Battle of I-10",
    sport: "Football and men's basketball",
    status: "Intermittent",
    schools: ["new-mexico-state", "utep"],
    paragraphs: [
      "About 40 miles separate the University of Texas at El Paso and New Mexico State University along Interstate 10. Their football relationship began in 1914, long before fans started calling the meeting the Battle of I-10.",
      "The Aggies and Miners have two football trophies to pass along: the Silver Spade and the Brass Spittoon. Football took a break in 2026 as UTEP entered the Mountain West, while men's basketball meetings continued that November. The road between Las Cruces and El Paso still has plenty of university company.",
    ],
    highlight: "Two universities just about forty miles apart share a football connection beginning in 1914.",
    backgroundNote: "UTEP entered the Mountain West in July 2026. The schools did not meet in football that season, but played men's basketball in November 2026.",
    sources: [
      { title: "New Mexico State Athletics — Origins, trophies and football pause (2025)", href: "https://nmstatesports.com/news/2025/11/18/football-aggies-meet-miners-in-102nd-battle-of-i-10.aspx" },
      { title: "UTEP Athletics — 2026 football schedule and Mountain West move", href: "https://utepminers.com/news/2026/3/9/utep-announces-2026-football-schedule-miners-open-mw-era.aspx" },
      { title: "UTEP Athletics — Continued men's basketball meetings (2026)", href: "https://utepminers.com/schedule.aspx?path=mbball&season=2026-27" },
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
      "UNLV's first football coach, Bill Ireland, was a Nevada alumnus. He connected boosters from both ends of the state with Kennecott Copper Corporation, which made the replica as a gift to the students of the two campuses. Before it belonged to either sideline, the cannon was already a shared project.",
    ],
    highlight: "UNLV's first coach, a Nevada graduate, helped establish the replica cannon as the shared trophy in 1970.",
    backgroundNote: "The football series began in 1969 and the replica was made in 1970. UNLV labels the tale of Frémont abandoning his expedition cannon as legend.",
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
      "In a 2017 press conference, Middle Tennessee coach Rick Stockstill paused over the rivalry's heated nickname to talk about the players and coaches he respected across the field. He also understood how much the meeting mattered to the people in the stands. Familiar faces, local pride and a trip across the state line give this matchup plenty of company.",
    ],
    highlight: "A roughly hundred-mile road trip connects two university towns with a football history dating to 1914.",
    backgroundNote: "The first football meeting was October 10, 1914. Middle Tennessee's 2017 press-conference transcript records Stockstill's comments about respecting Western Kentucky's players and coaches.",
    sources: [
      { title: "Western Kentucky Athletics — 2022 rivalry background", href: "https://wkusports.com/news/2022/10/10/football-tops-to-take-on-mtsu-in-100-miles-of-hate-rivalry" },
      { title: "Middle Tennessee Athletics — 2020 rival regional history", href: "https://goblueraiders.com/news/2020/9/28/football-raiders-looking-for-a-rivalry-win" },
      { title: "Middle Tennessee Athletics — 2017 coach explicitly rejects hateful phrase", href: "https://goblueraiders.com/news/2017/11/13/football-mt-vs-wku-presser" },
      { title: "WKU Athletics — original 1914 entry in opponent history", href: "https://wkusports.com/sports/football/opponent-history/middle-tennessee-state/40" },
    ],
  },
];

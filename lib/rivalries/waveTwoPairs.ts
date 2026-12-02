import type { RivalryPilot } from "./verifiedPilots";

/**
 * Wave 2 staged reciprocal rivalry cards for editorial and fixture QA.
 * No automatic publication: founder approval and independent factual review
 * required. Source ledgers: research/rivalries/all-schools/wave-02 (PR #24).
 */
export const waveTwoRivalries: readonly RivalryPilot[] = [
  {
    id: "battle-i75",
    title: "Battle of I-75",
    sport: "Football",
    status: "Active",
    schools: ["bowling-green", "toledo"],
    paragraphs: [
      "Bowling Green and Toledo are connected by just a short trip along Interstate 75. The Falcons and Rockets first met in football in 1919, and generations of students have learned to recognize a familiar opponent just down the road.",
      "In 2011, leaders from both universities jointly chose a new trophy after listening to Native American community members about the symbolism of its predecessor. The new Battle of I-75 trophy wasn't finished in time for that season's game, so it was first hoisted after a game in 2012.",
    ],
    highlight: "The universities established the Battle of I-75 trophy in 2011 after consulting Native American community members. The finished trophy made its postgame debut in 2012.",
    backgroundNote: "The football series began in 1919. The schools established their new trophy in 2011; because it was unfinished that season, it was first hoisted after the 2012 game.",
    sources: [
      { title: "Bowling Green Athletics, joint 2011 trophy announcement", href: "https://bgsufalcons.com/news/2011/10/10/FB_1010113720" },
      { title: "Toledo Athletics, parallel 2011 announcement", href: "https://utrockets.com/news/2011/10/10/Toledo_and_Bowling_Green_Announce_New_Battle_of_I_75_Trophy_for_Football_Series" },
      { title: "University of Toledo, History and Traditions", href: "https://www.utoledo.edu/traditions/" },
      { title: "Bowling Green Athletics, Battle of I-75 All-Sports program (2025)", href: "https://bgsufalcons.com/sports/2025/9/26/battle-of-i-75" },
      { title: "Toledo Athletics, September 2012 postgame notes on the trophy's delayed debut", href: "https://utrockets.com/news/2012/9/16/Post_Game_Notes_Following_Toledo_s_27_15_Victory_Over_Bowling_Green" },
      { title: "Toledo Athletics, 2016 explanation of the 2011 award and 2012 first hoist", href: "https://utrockets.com/news/2016/10/10/football-rockets-host-bowling-green-in-homecoming-game-for-the-battle-of-i-75-trophy" },
    ],
  },
  {
    id: "battle-wagon-wheel",
    title: "Battle for the Wagon Wheel",
    sport: "Football",
    status: "Active",
    schools: ["akron", "kent-state"],
    paragraphs: [
      "Akron and Kent State are neighbors with a trophy that could have rolled straight out of a family storybook. Their football history began in 1923, and a wooden wagon wheel became the traveling prize in 1946.",
      "According to the cherished campus legend, the wheel came from the buggy of an Akron industrialist who got stuck in the mud near present-day Kent State. The story is folklore, not established fact. The wheel itself, however, is real—and is a wonderfully unusual reminder of two Ohio university communities growing up alongside one another.",
    ],
    highlight: "A wooden wheel became the football prize in 1946. Its supposed 1870 buggy origin remains a campus legend, not documented fact.",
    backgroundNote: "Football meetings began in 1923, and the Wagon Wheel became the prize in 1946. The separate all-sports Wagon Wheel Challenge ran from 2011 through 2022–23.",
    sources: [
      { title: "Kent State Magazine, Wheel of Fortune", href: "https://www.kent.edu/magazine/news/wheel-fortune" },
      { title: "University of Akron Athletics, 2025 Kent State preview", href: "https://gozips.com/news/2025/11/9/football-week-11-wagon-wheel-game-in-akron-preview" },
      { title: "Kent State University, History of the Wagon Wheel", href: "https://www.kent.edu/admissions/history-wagon-wheel" },
    ],
  },
  {
    id: "battle-of-the-bricks",
    title: "Battle of the Bricks",
    sport: "Football · Other sports",
    status: "Active",
    schools: ["miami-(ohio)", "ohio"],
    paragraphs: [
      "Two of Ohio's historic university towns, Oxford and Athens, have something more tangible than football in common: welcoming campuses built with plenty of red brick. Their football series began in 1908, long before anyone could follow it on a phone.",
      "The name Battle of the Bricks makes the connection visible. Miami's RedHawks and Ohio's Bobcats bring different school cultures to the same region, and the university rivalry has extended beyond football. Sometimes the most memorable shared tradition is right beneath your feet.",
    ],
    highlight: "Miami University and Ohio University share historic red-brick campuses in Oxford and Athens; the name celebrates what visitors see at both schools.",
    backgroundNote: "Football meetings began in 1908. The formal all-sports Battle of the Bricks series began in 2002–03, celebrating a much older university relationship.",
    sources: [
      { title: "Ohio University, 100th Battle of the Bricks institutional feature", href: "https://www.ohio.edu/100th-battle-bricks" },
      { title: "Miami University, university traditions Battle of the Bricks", href: "https://miamioh.edu/about/history/traditions/" },
      { title: "Miami University Athletics, November 2026 annual Battle of the Bricks preview", href: "https://miamiredhawks.com/news/2026/11/5/football-redhawks-host-ohio-on-senior-night" },
      { title: "Miami University, 2010–11 M Book, page 30: formal all-sports series began in 2002–03", href: "https://www.miamialum.org/s/916/images/editor_documents/HistoryTradition/2010-2011MBook.pdf" },
    ],
  },
  {
    id: "victory-cannon",
    title: "Victory Cannon",
    sport: "Football",
    status: "Active",
    schools: ["central-michigan", "western-michigan"],
    paragraphs: [
      "A college football cannon is noisy enough to get everyone's attention. Central Michigan and Western Michigan both have one at their stadiums, and students decided the two schools ought to share a quieter version: a traveling trophy with a miniature cannon on top.",
      "The student governments established the trophy in 2008. The Chippewas and Broncos have different campus traditions, but both helped design a symbol of the relationship. It's separate from the three-university Michigan MAC Trophy—another reminder that even neighboring rivals have overlapping college histories.",
    ],
    highlight: "Student governments from both schools created the cannon-topped trophy in 2008, drawing on cannon traditions at both stadiums.",
    backgroundNote: "Students introduced the two-school football trophy in 2008. The separate Michigan MAC Trophy began in 2005 and also includes Eastern Michigan.",
    sources: [
      { title: "Central Michigan Athletics, student-government trophy launch, October 2008", href: "https://cmuchippewas.com/news/2008/10/15/CMU_WMU_Rivalry_Trophy_to_Debut_Saturday" },
      { title: "Western Michigan Athletics, trophy and Michigan MAC context (2018)", href: "https://wmubroncos.com/news/2018/10/15/football-trophies-facts-behind-the-wmu-vs-cmu-rivalry.aspx" },
    ],
  },
  {
    id: "bronze-stalk",
    title: "Bronze Stalk",
    sport: "Football",
    status: "Historic",
    schools: ["ball-state", "northern-illinois"],
    paragraphs: [
      "Ball State and Northern Illinois found a trophy that looks like the country between their campuses: several bronze cornstalks. The schools first played football in 1941, and artist Renée Bemis created the traveling Bronze Stalk for the series beginning in 2008.",
      "The Cardinals and Huskies shared many MAC football seasons, but NIU's move to the Mountain West in 2026 changed the calendar. The trophy remains a lovely reminder of their Midwestern connection—one that can be celebrated even when a familiar game isn't scheduled.",
    ],
    highlight: "The Bronze Stalk, designed by DeKalb sculptor Renée Bemis, celebrates the Midwestern agricultural landscape shared by both university communities.",
    backgroundNote: "Football meetings began in 1941. The Bronze Stalk was announced in 2007 and first contested in 2008. NIU's 2026 move to the Mountain West changed the annual conference matchup.",
    sources: [
      { title: "NIU Athletics, original November 2007 joint trophy announcement", href: "https://niuhuskies.com/news/2007/11/21/Northern_Illinois_and_Ball_State_to_Play_for_The_Bronze_Stalk.aspx?path=football" },
      { title: "Ball State Athletics, original November 2007 announcement", href: "https://ballstatesports.com/news/2007/11/23/1325518" },
      { title: "Ball State Athletics, 2015 Bronze Stalk features", href: "https://ballstatesports.com/news/2015/10/7/210401645" },
      { title: "NIU Athletics, July 2026 conference transition", href: "https://niuhuskies.com/news/2026/7/1/baseball-niu-athletics-enters-new-era.aspx" },
      { title: "NIU Athletics, official 2026 football schedule", href: "https://niuhuskies.com/news/2026/3/9/dates-set-for-2026-niu-football-schedule.aspx" },
    ],
  },
  {
    id: "appstate-georgia-southern",
    title: "Appalachian State and Georgia Southern",
    sport: "Football",
    status: "Active",
    schools: ["appalachian-state", "georgia-southern"],
    paragraphs: [
      "Appalachian State and Georgia Southern built a familiar football connection long before their modern Sun Belt schedules. The Mountaineers of Boone and Eagles of Statesboro first met in 1932 and later shared years in the Southern Conference.",
      "One school looks out on North Carolina's mountains; the other makes its home in southeastern Georgia. Their surroundings are different, but their football paths have often run together. Both joined the Sun Belt in 2014, carrying a long Southern Conference connection into a new chapter.",
    ],
    highlight: "A shared tradition reaches from 1932 football history through Southern Conference years and today's Sun Belt connections, joining very different college towns.",
    backgroundNote: "The football series began in 1932. The schools shared the Southern Conference from 1993 through 2013 and entered the Sun Belt in 2014.",
    sources: [
      { title: "Georgia Southern Athletics, October 2026 opponent preview", href: "https://gseagles.com/news/2026/10/26/football-game-preview-old-rivals-renew-acquaintances-saturday" },
      { title: "Georgia Southern Athletics, December 2025 bowl history", href: "https://gseagles.com/news/2025/12/8/football-georgia-southern123-selected-for-jlab-birmingham-bowl" },
      { title: "Georgia Southern Athletics, 2016 rivalry feature", href: "https://gseagles.com/news/2016/10/24/football-long-time-rivals-set-to-meet-on-big-stage" },
      { title: "App State Athletics, 2014 Sun Belt opener and shared rivalry history", href: "https://appstatesports.com/news/2014/9/23/209672768.aspx" },
    ],
  },
  {
    id: "battle-for-the-belt",
    title: "Battle for the Belt",
    sport: "Football",
    status: "Active",
    schools: ["south-alabama", "troy"],
    paragraphs: [
      "Troy and South Alabama began their football series in 2012, and their students soon decided the rivalry deserved a prize unlike an ordinary silver cup. In 2015, student leaders from both universities introduced a championship-style belt.",
      "The Battle for the Belt name fits the traveling trophy and the schools' Sun Belt football heritage. A later road-safety campaign even gave the word 'belt' another meaning. The story begins with two university communities creating a tradition together.",
    ],
    highlight: "Student leaders created a championship-style traveling belt in 2015, a playful nod to the Sun Belt Conference shared by the two Alabama universities.",
    backgroundNote: "Troy and South Alabama first met in football in 2012. Their student governments introduced the championship-style belt in 2015.",
    sources: [
      { title: "South Alabama Athletics, September 2015 student-led launch", href: "https://usajaguars.com/news/2015/9/28/FB_0928150351.aspx" },
      { title: "Troy Athletics, September 2015 university release", href: "https://troytrojans.com/news/2015/9/28/FB_0928154222?path=football" },
      { title: "South Alabama Athletics, 2019 wider road-safety joint initiative", href: "https://usajaguars.com/news/2019/7/29/football-drive-safe-alabama-named-annual-battle-for-the-belt-presenting-sponsor.aspx" },
    ],
  },
  {
    id: "shula-bowl",
    title: "Shula Bowl",
    sport: "Football",
    status: "Active",
    schools: ["florida-atlantic", "florida-international"],
    paragraphs: [
      "Florida Atlantic and FIU have relatively young football programs, but their rivalry has a name tied to South Florida's remarkable football history. The two schools first met in 2002, and the Shula Bowl was named before that first game.",
      "The connection runs through their founding coaches: Florida Atlantic's Howard Schnellenberger coached with Miami Dolphins legend Don Shula, while FIU's Don Strock played for him. Boca Raton and Miami have different university communities, but they share a memorable piece of South Florida history.",
    ],
    highlight: "The schools began playing football in 2002, already calling the game Shula Bowl because both founding coaches had a connection to the Miami Dolphins' Don Shula.",
    backgroundNote: "The Shula Bowl name preceded the first game in 2002. After a pause in 2023, the series resumed under an agreement covering 2024 through 2027.",
    sources: [
      { title: "Florida Atlantic Athletics, joint four-game series renewal (2022)", href: "https://fausports.com/news/2022/9/26/football-fau-and-fiu-ink-four-game-series" },
      { title: "FIU Athletics, matching 2022 renewal announcement", href: "https://fiusports.com/news/2022/9/26/fiu-football-announces-continuation-of-shula-bowl-series-with-florida-atlantic.aspx" },
      { title: "Florida Atlantic Athletics, 2025 history of Schnellenberger / Strock connections", href: "https://fausports.com/news/2025/9/13/football-countdown-to-kickoff-at-fiu" },
      { title: "Florida Atlantic Athletics, university traditions reference", href: "https://fausports.com/sports/2025/5/7/athletics-traditions" },
    ],
  },
  {
    id: "battle-for-the-bell",
    title: "Battle for the Bell",
    sport: "Football",
    status: "Intermittent",
    schools: ["southern-mississippi", "tulane"],
    paragraphs: [
      "Southern Miss and Tulane share a Gulf South football tradition linking Hattiesburg and New Orleans. Their series began in 1979, and in 1999 the schools introduced a traveling bell donated by the Southern Miss Alumni Association.",
      "The three-foot trophy carries both schools' logos, giving their Gulf South connection a symbol they can pass between campuses. Conference changes have altered the calendar, but the Golden Eagles and Green Wave renewed their meetings in 2026.",
    ],
    highlight: "Southern Miss alumni donated a three-foot traveling bell, jointly embraced by the two universities in 1999 to celebrate their Gulf South football relationship.",
    backgroundNote: "Football meetings began in 1979, and the bell became the traveling prize in 1999. The series has continued through occasional renewals, including a 2026 meeting.",
    sources: [
      { title: "Tulane Athletics, original Aug. 1999 bell trophy launch", href: "https://tulanegreenwave.com/news/1999/8/11/Tulane_Southern_Miss_Add_Trophy_to_Intense_Rivalry" },
      { title: "Southern Miss Athletics, September 2026 rivalry renewal", href: "https://southernmiss.com/news/2026/9/25/southern-miss-football-travels-to-new-orleans-to-reclaim-the-bell" },
    ],
  },
  {
    id: "bayou-bucket",
    title: "Bayou Bucket Classic",
    sport: "Football",
    status: "Intermittent",
    schools: ["houston", "rice"],
    paragraphs: [
      "Rice and Houston share more than a city. Their football series began in 1971, and a few years later volunteers from the Touchdown Club of Houston searched for a trophy that would feel unmistakably local.",
      "According to a history preserved by Rice, club president Fred Curry found a beat-up old bucket in a New Braunfels antique shop and helped turn it into the Bayou Bucket in 1974. September 2025 was the last then-scheduled meeting, but the trophy preserves a wonderfully homespun connection between two universities in the same city.",
    ],
    highlight: "A Houston volunteer found a battered antique bucket in New Braunfels in 1974 and helped turn it into the city's beloved cross-campus football prize.",
    backgroundNote: "Rice and Houston first met in football in 1971 and introduced the Bayou Bucket in 1974. September 2025 was their last then-scheduled meeting; the schools did not meet in 2026.",
    sources: [
      { title: "Rice Athletics, Fred Curry original Bayou Bucket creation story (2006)", href: "https://riceowls.com/news/2006/7/20/Bayou_Bucket_Luncheon" },
      { title: "Rice University News, 2023 institutional series history", href: "https://news.rice.edu/news/2023/owls-clash-cougars-42nd-bayou-bucket-classic" },
      { title: "Houston Athletics, 2024 bilateral series renewal", href: "https://uhcougars.com/news/2024/1/24/football-bayou-bucket-series-renewed-for-2024-25-seasons" },
      { title: "Rice Athletics, September 2025 last scheduled football meeting", href: "https://riceowls.com/news/2025/9/5/football-extended-possession-of-bayou-bucket-on-the-line-saturday" },
      { title: "Houston Chronicle, September 2025 report quoting AD", href: "https://www.houstonchronicle.com/sports/college/article/rice-houston-bayou-bucket-rivalry-21031067.php" },
      { title: "Houston Athletics, official 2026 football schedule", href: "https://uhcougars.com/news/2026/1/20/full-2026-football-schedule-revealed" },
    ],
  },
];

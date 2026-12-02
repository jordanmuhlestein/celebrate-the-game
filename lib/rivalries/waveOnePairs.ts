import type { RivalryPilot } from "./verifiedPilots";

/**
 * Stage-only Wave 1 rivalry cards, sourced from ten researched CTG pair dossiers.
 * Every card is shared by two school profiles. The stories require founder
 * editorial approval before any merge or public release.
 * Sources: research/rivalries/all-schools/wave-01 (Draft PR #24)
 */
export const waveOneRivalries: readonly RivalryPilot[] = [
  {
    id: "palmetto-bowl",
    title: "The Palmetto Bowl",
    sport: "Football",
    status: "Active",
    schools: ["clemson", "south-carolina"],
    paragraphs: [
      "For generations, Clemson and South Carolina supporters have found two things on the calendar worth circling: a meeting between their universities and a chance to gather with family and friends across the state. In the early days, the game belonged to the excitement of Columbia's state fair and its celebrated “Big Thursday.”",
      "Their football history began in 1896, but “The Palmetto Bowl” is a much younger name. Both universities adopted it together in 2014, borrowing the state's familiar symbol for a tradition that belongs to both communities. Different school colors, one shared South Carolina home.",
    ],
    highlight: "Shared state tradition: The two universities jointly named the Palmetto Bowl in 2014, building on their much older State Fair-era gathering.",
    backgroundNote: "The football relationship dates to 1896, while the Palmetto Bowl name was jointly adopted in 2014. Earlier Big Thursday games were associated with the South Carolina State Fair.",
    sources: [
      { title: "Clemson Athletics, 2014 naming announcement", href: "https://clemsontigers.com/news/2014/11/26/clemson-usc-football-game-officially-named-the-palmetto-bowl" },
      { title: "University of South Carolina, Carolina vs. Clemson (2023)", href: "https://sc.edu/uofsc/posts/2023/11/carolina-clemson-rivalry-for-the-ages.php" },
      { title: "Clemson Athletics, Big Thursday historical feature (2008)", href: "https://clemsontigers.com/news/2008/11/27/clemson-football-game-program-feature-big-thursday" },
    ],
  },
  {
    id: "sunshine-showdown",
    title: "The Sunshine Showdown",
    sport: "Football · Other sports",
    status: "Active",
    schools: ["florida", "florida-state"],
    paragraphs: [
      "Gainesville and Tallahassee are different college towns with a familiar Florida connection. In one, orange and blue fill the stands; in the other, garnet and gold tell you where you are. The Gators and Seminoles began meeting in football in 1958, and their rivalry has become a statewide gathering for families and alumni.",
      "University athletics coverage calls the meeting the Sunshine Showdown. Behind that bright name are two distinct college towns, each with traditions that families and alumni carry far beyond campus.",
    ],
    highlight: "Shared Florida heritage: Football has connected the Gators and Seminoles since 1958, linking Gainesville and Tallahassee.",
    backgroundNote: "Both universities' opponent histories date the first football meeting to Nov. 22, 1958. The Sunshine Showdown name is used in Florida Athletics coverage.",
    sources: [
      { title: "Florida State Athletics, Florida opponent history", href: "https://seminoles.com/sports/football/opponent-history/university-of-florida/13" },
      { title: "Florida Athletics, Florida State opponent history", href: "https://floridagators.com/sports/football/opponent-history/florida-state-university/22" },
      { title: "Florida Athletics, Sunshine Showdown football game notes (2021)", href: "https://floridagators.com/news/2021/11/26/football-the-opening-kickoff-florida-state-at-florida-sunshine-showdown" },
    ],
  },
  {
    id: "fsu-miami",
    title: "Florida State and Miami",
    sport: "Football",
    status: "Active",
    schools: ["florida-state", "miami"],
    paragraphs: [
      "A football weekend connecting Tallahassee and South Florida can feel like a gathering of relatives who learned different school songs. Florida State's garnet and gold and Miami's orange and green are instantly recognizable, yet fans from both communities know how much a university can mean to its people.",
      "Their football history dates to 1951. Later seasons brought the Seminoles and Hurricanes into the same conference conversation, but the relationship is older than their shared conference membership. It is a story of two distinctive campuses and the Florida families who keep returning to it.",
    ],
    highlight: "Two campuses, one state: The Seminoles and Hurricanes share a football history beginning in 1951, regardless of later conference realignment.",
    backgroundNote: "Florida State's football records date the first meeting with Miami to Oct. 5, 1951. Their football relationship began long before they became conference opponents.",
    sources: [
      { title: "Florida State Athletics, football opponent history from Oct. 5, 1951", href: "https://seminoles.com/sports/football/opponent-history/university-of-miami/20" },
      { title: "Florida State Athletics, history of the Seminoles–Hurricanes series (2014)", href: "https://seminoles.com/news/2014/11/11/noles-vs-canes-greatest-hits" },
      { title: "University of Miami Athletics, Football History", href: "https://miamihurricanes.com/history/football-history" },
    ],
  },
  {
    id: "commonwealth-cup",
    title: "The Commonwealth Cup",
    sport: "Football · Related all-sports Clash",
    status: "Active",
    schools: ["virginia", "virginia-tech"],
    paragraphs: [
      "The Commonwealth Cup has an unusually thoughtful feature: a map of Virginia showing the two university communities it connects. Charlottesville and Blacksburg are both marked on the trophy, a reminder that the Cavaliers and Hokies have a place in the same state story.",
      "Their football history began in 1895; the substantial marble-and-cherry-wood cup arrived in 1996. A separate all-sports Commonwealth Clash celebrates meetings beyond football. It's one rivalry with several ways to appreciate the people who belong to both schools.",
    ],
    highlight: "A trophy that maps both universities: Charlottesville and Blacksburg are marked on the marble-and-cherry-wood Commonwealth Cup.",
    backgroundNote: "The football series began in 1895; the Commonwealth Cup dates to 1996. The Commonwealth Clash began separately in the 2014–15 season as an all-sports competition.",
    sources: [
      { title: "Virginia Tech Athletics, Commonwealth Cup institutional trophy history", href: "https://hokiesports.com/commonwealth-cup" },
      { title: "Virginia Athletics, Commonwealth Clash institutional description, 2026", href: "https://virginiasports.com/commonwealth-clash-2026" },
      { title: "Virginia Athletics, November 2026 Virginia–Virginia Tech game context", href: "https://virginiasports.com/news/2026/11/25/virginia-looks-to-flip-the-script-in-commonwealth-clash-at-virginia-tech-saturday" },
    ],
  },
  {
    id: "duke-unc",
    title: "Duke and North Carolina",
    sport: "Men's and women's basketball · Football",
    status: "Active",
    schools: ["duke", "north-carolina"],
    paragraphs: [
      "The first Carolina–Trinity men's basketball meeting in 1920 took place in a gym so small that today's fans might struggle to imagine it. Trinity later became Duke University, while its familiar neighbor remained North Carolina. The two campuses have helped make winter evenings a shared tradition.",
      "Football has its own tangible story: in 1948, students from both schools arranged a traveling Victory Bell, using an old railroad bell. Basketball fans have their own gatherings, including the women's teams. Two very different school colors, and plenty of history to ring a bell about.",
    ],
    highlight: "A small gym and a railroad bell: The men's basketball series began in 1920, while student cheerleaders created football's traveling Victory Bell in 1948.",
    backgroundNote: "The 1920 date belongs to men's basketball, when Duke was still Trinity College. Football's Victory Bell was introduced in 1948; the women's basketball series has its own history.",
    sources: [
      { title: "Duke Athletics, The Dawn of the Rivalry (2011)", href: "https://goduke.com/news/2011/2/7/205091517" },
      { title: "UNC Athletics, Duke basketball centennial notes (2020)", href: "https://goheels.com/news/2020/2/7/mens-basketball-carolina-duke-will-meet-saturday-night-in-the-smith-center" },
      { title: "Duke Athletics, North Carolina football and Victory Bell history (2021)", href: "https://goduke.com/news/2021/9/27/football-game-notes-north-carolina" },
      { title: "Duke Athletics, university facts identifying Trinity history (1924)", href: "https://goduke.com/sports/2019/9/5/duke-athletics-quick-facts" },
      { title: "UNC Athletics, women's basketball opponent history", href: "https://goheels.com/sports/wbball/opponent-history/duke-university/59" },
    ],
  },
  {
    id: "unc-nc-state",
    title: "North Carolina and NC State",
    sport: "Football · Men's and women's basketball",
    status: "Active",
    schools: ["north-carolina", "north-carolina-state"],
    paragraphs: [
      "A drive between Chapel Hill and Raleigh can feel like crossing from one campus family into another. Carolina blue and NC State red are easy to tell apart, but generations of students and alumni share the same North Carolina landscape.",
      "Their football meetings reach back to 1894. The women's basketball rivalry has its own deep history, and Reynolds Coliseum has hosted plenty of gatherings where Wolfpack and Tar Heel families could fill the same building. It is a relationship worth exploring in more than one season or sport.",
    ],
    highlight: "Beyond the gridiron: The football series began in 1894, while the universities' women's basketball history extends back to 1975.",
    backgroundNote: "The football series dates to 1894. UNC's women's basketball history traces that series to 1975, with meetings in Raleigh and Chapel Hill.",
    sources: [
      { title: "NC State Athletics, football opponent history since Oct. 12, 1894", href: "https://gopack.com/sports/football/opponent-history/north-carolina/14" },
      { title: "UNC Athletics, November 2026 Rivalry Weeks feature", href: "https://goheels.com/news/2026/11/26/football-extra-points-rivalry-weeks" },
      { title: "UNC Athletics, women's basketball NC State preview (February 2026)", href: "https://goheels.com/news/2026/2/1/rivalry-renewed-womens-basketball-goes-head-to-head-vs-nc-state-in-raleigh" },
      { title: "UNC Athletics, women's opponent-history listing", href: "https://goheels.com/sports/wbball/opponent-history/10-nc-state/119" },
    ],
  },
  {
    id: "souths-oldest-rivalry",
    title: "The South's Oldest Rivalry",
    sport: "Football",
    status: "Active",
    schools: ["north-carolina", "virginia"],
    paragraphs: [
      "In 1892, Virginia and North Carolina began a football conversation that has crossed more than a century of university life. Known as the South's Oldest Rivalry, it links Charlottesville and Chapel Hill, two historic university towns where autumn gatherings have brought families and alumni together for generations.",
      "For a stretch in the early twentieth century, the game was a Thanksgiving custom. That feels fitting: this rivalry is a story about people returning to familiar places, meeting neighbors and passing traditions along, season after season.",
    ],
    highlight: "A Thanksgiving tradition: Virginia and North Carolina met on the holiday for decades during the early twentieth century.",
    backgroundNote: "Virginia and North Carolina first met in football in 1892. The South's Oldest Rivalry is the series' traditional nickname, and Thanksgiving games were part of its early twentieth-century history.",
    sources: [
      { title: "Virginia Athletics, historic South's Oldest Rivalry and 1956 records explanation (2019)", href: "https://virginiasports.com/news/2019/10/28/football-uva-and-unc-meet-in-the-souths-oldest-rivalry-on-saturday-night-in-chapel-hill" },
      { title: "Virginia Athletics, November 2026 series heritage and Thanksgiving custom", href: "https://virginiasports.com/news/2026/11/18/souths-oldest-rivalry-matinee-senior-day-closes-cavaliers-home-slate" },
      { title: "North Carolina Athletics, 2026 Rivalry Weeks reporting", href: "https://goheels.com/news/2026/11/26/football-extra-points-rivalry-weeks" },
    ],
  },
  {
    id: "big-game",
    title: "The Big Game",
    sport: "Football · Axe trophy has baseball origins",
    status: "Active",
    schools: ["cal", "stanford"],
    paragraphs: [
      "A remarkable college trophy began in a different sport. The Stanford Axe appeared at a baseball rally in 1899, moved through years of colorful student lore and became the football Big Game trophy in 1933.",
      "But the rivalry itself is older still. Stanford and California first played football in San Francisco in 1892. The Cardinal and Golden Bears have since made the Bay Area an enduring stage for different traditions and a shared history. An ordinary object grew into a symbol because students on both campuses kept telling its story.",
    ],
    highlight: "From baseball to football: The Stanford Axe emerged at a baseball gathering in 1899 and was adopted as the Big Game trophy in 1933.",
    backgroundNote: "Cal and Stanford's current Big Game histories date the first contest to March 19, 1892; an older Stanford account gives March 10. Both place the first meeting in San Francisco in 1892.",
    sources: [
      { title: "Stanford Athletics, current Big Game history and first date (2026 page)", href: "https://gostanford.com/biggame" },
      { title: "California Athletics, Big Game and Axe history (2014)", href: "https://calbears.com/sports/2014/11/17/209769759" },
      { title: "Stanford Athletics, archived football history 1998 (date discrepancy)", href: "https://gostanford.com/news/1998/11/16/stanford-universitys-official-athletic-site-football-31" },
    ],
  },
  {
    id: "apple-cup",
    title: "The Apple Cup",
    sport: "Football",
    status: "Active",
    schools: ["washington", "washington-state"],
    paragraphs: [
      "Washington and Washington State have been football neighbors since 1900. Their schools are set in very different places—Seattle and Pullman—but the Apple Cup draws its name from something that helps define the state both call home.",
      "Before the Apple Cup name took hold in the early 1960s, the schools played for a Governor's Trophy. Conference realignment changed their schedules, but the universities announced plans to keep meeting through 2028. It's a fitting tradition for Huskies and Cougars who may share a state, a family or a love of an autumn road trip.",
    ],
    highlight: "A shared state emblem: The Apple Cup name evokes Washington's orchard heritage; universities agreed to continue the series across conference changes.",
    backgroundNote: "The football relationship dates to 1900. The Apple Cup name emerged in the early 1960s after the Governor's Trophy. The universities' agreement provides for games through 2028; announced dates can change.",
    sources: [
      { title: "Washington State Athletics, 2023 five-year continuation announced jointly", href: "https://wsucougars.com/news/2023/11/19/washington-state-and-washington-agree-to-five-year-continuation-of-the-apple-cup" },
      { title: "Washington State Athletics, 2025 Apple Cup schedule dates", href: "https://wsucougars.com/news/2025/01/24/cougars-set-apple-cup-dates-add-home-and-home-series-with-arizona" },
      { title: "Washington Athletics, Apple Cup notes and Governor's Trophy chronology, 2025", href: "https://gohuskies.com/news/2025/9/15/football-dawgs-headed-east-for-117th-boeing-apple-cup" },
      { title: "Washington Athletics, current future football schedules", href: "https://gohuskies.com/sports/2013/9/5/209251613" },
    ],
  },
  {
    id: "oregon-state-rivalry",
    title: "Oregon and Oregon State",
    sport: "Football · Men's basketball",
    status: "Intermittent",
    schools: ["oregon", "oregon-state"],
    paragraphs: [
      "The road between Eugene and Corvallis connects two university communities whose colors and traditions are different, but whose history has been intertwined for generations. The Ducks and Beavers share a remarkable men's basketball relationship dating to 1903, as well as a long football tradition.",
      "In 2020, the universities jointly retired their former rivalry nickname after discussions that included current and former student-athletes. The shared tradition continues to evolve: the schools have announced football meetings in 2028, 2029, 2031 and 2032, giving future Ducks and Beavers another reason to make the trip.",
    ],
    highlight: "A shared tradition: Students helped shape the universities' joint naming decision in 2020, and future football meetings are scheduled across both campuses.",
    backgroundNote: "The men's basketball series dates to 1903. The universities retired their former rivalry name across all sports in 2020. Future football games have been announced for 2028, 2029, 2031 and 2032.",
    sources: [
      { title: "Oregon Athletics, joint university statement retiring former nickname in 2020", href: "https://goducks.com/news/2020/6/26/general-uo-osu-series-no-longer-to-reference-civil-war" },
      { title: "Oregon Athletics, announcement of 2028–2032 future football meetings (2026)", href: "https://goducks.com/news/2026/5/26/oregon-football-adds-four-future-games-with-oregon-state" },
      { title: "Oregon State Athletics, matching football renewal schedule announcement (2026)", href: "https://osubeavers.com/news/2026/5/26/football-oregon-state-oregon-to-renew-rivalry-series-beginning-in-2028" },
      { title: "Oregon State Athletics, men's basketball rivalry dating to 1903 (2015)", href: "https://osubeavers.com/news/2015/10/26/210453689" },
      { title: "Oregon State Athletics, men's basketball Portland meeting (2026)", href: "https://osubeavers.com/news/2026/10/16/mens-basketball-beavers-to-face-ducks-at-moda-center" },
    ],
  },
];

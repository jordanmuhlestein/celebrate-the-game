import type { RivalryPilot } from "./verifiedPilots";

/**
 * Second research-backed batch (December 1, 2026).
 * Ordered editorially within each school after its original flagship rivalry.
 * Names lacking a commonly accepted title are intentionally plain, not invented.
 * These are shared factual stories, not institution-specific triumph narratives.
 */
export const expandedRivalries: readonly RivalryPilot[] = [
  // BYU — Holy War stays first in verifiedPilots.ts.
  {
    id: "old-wagon-wheel",
    title: "The Old Wagon Wheel",
    sport: "Football · Men's and women's basketball",
    status: "Intermittent",
    schools: ["brigham-young", "utah-state"],
    paragraphs: [
      "A wooden wagon wheel might not seem like the obvious prize for a football game, but it makes perfect sense between Provo and Logan. The Old Wagon Wheel has traveled between BYU and Utah State since 1948, when student Blue Key organizations established a trophy rooted in the state's pioneer-wagon heritage.",
      "Long before any wheel changed hands, the schools were basketball neighbors. Their men's teams first met in the 1905–06 season, and BYU's early basketball broadcasts featured Utah State visiting an intimate campus gym. The universities announced a new men's series in 2026, while the women's teams also renewed their matchup. Different sports, same familiar trip between two Utah college towns.",
    ],
    highlight: "Trophy tradition: Blue Key student groups established the traveling Old Wagon Wheel in 1948. Historical tales of its disappearance are part of the folklore, not an invitation to repeat the prank.",
    backgroundNote: "The football series has not remained annual; a 2021 announcement of future games does not guarantee those dates were played. A new men's basketball series was announced for the 2026–27 and 2027–28 seasons, and a women's meeting was scheduled for November 2026.",
    sources: [
      { title: "BYU Athletics — The Old Wagon Wheel", href: "https://byucougars.com/the-old-wagon-wheel" },
      { title: "Utah State Athletics — Traveling Trophies", href: "https://utahstateaggies.com/sports/2018/6/19/traveling-trophies.aspx" },
      { title: "Utah State Athletics — Basketball series renewal (2026)", href: "https://utahstateaggies.com/story.aspx?file_date=5%2F5%2F2026&filename=mens-basketball-utah-state-basketball-announces-series-with-byu" },
      { title: "BYU Athletics — Women's basketball reunion (2026)", href: "https://byucougars.com/news/2026/11/17/byu-renews-in-state-rivalry-with-utah-state-on-wednesday" },
    ],
  },
  {
    id: "byu-boise-state",
    title: "BYU and Boise State",
    sport: "Football",
    status: "Intermittent",
    schools: ["brigham-young", "boise-state"],
    paragraphs: [
      "The journey between Provo and Boise connects two programs whose fans are accustomed to bright autumn nights and distinctive shades of blue. BYU's Cougars and Boise State's Broncos built a regional football rivalry through repeated nonconference meetings, particularly during BYU's independent years.",
      "Their regularly scheduled stretch began in 2012, and athletic directors from both universities later announced plans to keep the relationship going. Schedules can change when conferences change, but the shared history remains: neighboring Mountain West communities still recognize the two names together. This is a rivalry built by choosing to meet, not by sharing the same league.",
    ],
    highlight: "An unusual kind of rivalry: The schools deliberately scheduled an extended football relationship even while competing in different conferences.",
    backgroundNote: "BYU and Boise State announced a proposed 2025–34 series in 2019, but later schedules changed. This card does not claim that the original future dates remain in effect.",
    sources: [
      { title: "BYU Athletics — Agreement with Boise State (2019)", href: "https://byucougars.com/news/2019/09/10/byu-announces-football-games-with-boise-state-and-southern-utah" },
      { title: "Boise State Athletics — Boise State–BYU agreement", href: "https://broncosports.com/news/2019/9/10/football-boise-state-byu-announce-new-series" },
      { title: "BYU Athletics — Regional rivalry recognition", href: "https://byucougars.com/news/2020/10/01/byu-boise-state-football-game-to-be-played-nov-7-in-boise" },
      { title: "BYU Athletics — 2026 football schedule", href: "https://byucougars.com/news/2026/01/21/byu-big-12-announce-2026-football-schedule" },
    ],
  },
  {
    id: "byu-wyoming",
    title: "BYU and Wyoming",
    sport: "Football",
    status: "Intermittent",
    schools: ["brigham-young", "wyoming"],
    paragraphs: [
      "Laramie and Provo have more in common than mountain views and football weather that calls for a jacket. BYU and Wyoming shared decades in the Western Athletic Conference and were founding members of the Mountain West. The schools first met on the football field in 1922, and generations of fans came to associate the Cougars and Cowboys with familiar conference Saturdays.",
      "They no longer share a league, but the rivalry has made room for occasional reunions. BYU players preparing to visit Laramie in 2024 spoke about hearing the history from their families. That's one of the best things about an old rivalry: the stories travel even when the teams don't play every autumn.",
    ],
    highlight: "Shared conference roots: BYU and Wyoming helped establish the Mountain West together after years in the WAC.",
    backgroundNote: "This is a historic, periodically renewed football rivalry, not a guaranteed annual conference game. BYU Athletics identifies its first meeting as 1922.",
    sources: [
      { title: "BYU Athletics — Wyoming future series and conference history", href: "https://byucougars.com/news/2018/08/28/byu-wyoming-announce-future-football-series" },
      { title: "BYU Athletics — Former rivals reflect on Wyoming (2024)", href: "https://byucougars.com/news/2024/09/9/byu-football-game-week-at-wyoming" },
    ],
  },
  {
    id: "byu-sdsu-basketball",
    title: "BYU and San Diego State",
    sport: "Men's basketball",
    status: "Intermittent",
    schools: ["brigham-young", "san-diego-state"],
    paragraphs: [
      "Not every college rivalry needs shoulder pads. In the Mountain West years, BYU's Marriott Center and San Diego State's Viejas Arena became two invitingly intimidating places for visiting basketball teams. The Cougars and Aztecs shared a league, passionate student sections, and a habit of turning winter evenings into a community event.",
      "The 2011 meetings featuring BYU's Jimmer Fredette and San Diego State's Kawhi Leonard are especially memorable to fans on both sides. The universities later found ways to schedule games after their conference paths separated. When these two schools meet, their different basketball traditions reconnect for an evening.",
    ],
    highlight: "Two basketball homes: Marriott Center in Provo and Viejas Arena in San Diego are central characters in this shared story.",
    backgroundNote: "The series developed as a conference rivalry in the WAC and Mountain West; later games have been scheduled individually rather than as a permanent annual matchup.",
    sources: [
      { title: "San Diego State Athletics — Continuing the BYU basketball series", href: "https://goaztecs.com/news/2020/11/12/aztecs-hosting-byu-in-viejas-arena" },
      { title: "BYU Athletics — Men's basketball home-and-home with SDSU", href: "https://byucougars.com/news/2020/05/01/byu-and-san-diego-state-ink-home-and-home-series" },
      { title: "BYU Athletics — Jimmer and the SDSU meetings", href: "https://byucougars.com/jimmer" },
    ],
  },
  {
    id: "byu-colorado-state",
    title: "BYU and Colorado State",
    sport: "Football",
    status: "Intermittent",
    schools: ["brigham-young", "colorado-state"],
    paragraphs: [
      "Fort Collins and Provo share a little of the same Rocky Mountain sensibility: university towns surrounded by dramatic landscapes, filled with students who know exactly where to find their team's colors on a Saturday. Colorado State's Rams and BYU's Cougars were conference neighbors in several leagues, from the old Rocky Mountain and Mountain States eras through the WAC and Mountain West.",
      "The schools stepped onto different conference paths after 2010, but they arranged to meet again in 2026 and 2029. A returning football game offers longtime alumni a chance to share stories of trips to the other campus—and gives a new generation a reason to discover a different mountain town.",
    ],
    highlight: "Historic companions: BYU and Colorado State shared multiple conference homes before meeting again as nonconference opponents.",
    backgroundNote: "BYU Athletics documents a September 2026 reunion following their 2010 meeting and a scheduled reciprocal date in 2029; future dates remain subject to change.",
    sources: [
      { title: "BYU Athletics — Future games with Colorado State", href: "https://byucougars.com/news/2024/09/25/byu-announces-future-football-games" },
      { title: "BYU Athletics — Colorado State and shared league history (2026)", href: "https://byucougars.com/news/2026/08/06/fall-camp-week-1-a-look-at-byus-2026-schedule" },
      { title: "BYU Athletics — Fort Collins football weekend", href: "https://byucougars.com/news/2026/09/14/byu-football-game-week-2026-at-colorado-state" },
    ],
  },
  // Auburn — Iron Bowl stays first in verifiedPilots.ts.
  {
    id: "deep-south-oldest-rivalry",
    title: "The Deep South's Oldest Rivalry",
    sport: "Football",
    status: "Active",
    schools: ["auburn", "georgia"],
    paragraphs: [
      "Before there were packed stadiums and long televised Saturdays, two professors were introducing college football to their universities. Auburn's George Petrie and Georgia's Charles Herty helped arrange the schools' first meeting at Atlanta's Piedmont Park in February 1892. A friendship between educators helped launch one of the region's oldest and most enduring traditions.",
      "The Auburn–Georgia relationship has stretched across generations of families and communities in both states. The schools have kept their annual football meeting alive through conference changes, with the interruptions of the world wars recorded as rare exceptions. Red and black on one side, orange and blue on the other: the colors are different, but the history belongs to both.",
    ],
    highlight: "It began with educators: George Petrie of Auburn and Charles Herty of Georgia were instrumental in arranging the 1892 meeting.",
    backgroundNote: "Georgia's alumni history places the first game at Atlanta's Piedmont Park on February 20, 1892. The nickname refers to the longstanding football series, not a claim about every earlier Southern sport.",
    sources: [
      { title: "University of Georgia Alumni — History of the rivalry", href: "https://alumni.uga.edu/2023/08/21/history-of-the-rivalry-auburn/" },
      { title: "Auburn Athletics — Protected annual Georgia rivalry (2026–29)", href: "https://auburntigers.com/news/2025/09/23/sec-releases-auburns-conference-opponents-for-2026-29" },
    ],
  },
  {
    id: "auburn-lsu",
    title: "Auburn and LSU",
    sport: "Football",
    status: "Intermittent",
    schools: ["auburn", "lsu"],
    paragraphs: [
      "When Auburn and LSU meet, everyone in the stadium can agree on one thing: this is a gathering of Tigers. Their shared nickname has made the matchup easy to remember, and decades of SEC football have supplied stories that reach beyond either sideline.",
      "In 1988, a burst of cheering at LSU's Tiger Stadium registered on a campus seismograph. Eight years later, while the schools met in Auburn, the old Auburn Sports Arena caught fire; the aftermath eventually helped inspire a new home for Auburn gymnastics. Even apart from the final whistle, these meetings have become chapters in the histories of two universities, their campuses and their people.",
    ],
    highlight: "Campus history beyond football: LSU researchers documented a seismograph reading in 1988, while Auburn later rebuilt its gymnastics facilities after a 1996 arena fire.",
    backgroundNote: "The term “Earthquake Game” belongs to a specific 1988 meeting, not the overall rivalry's official name. LSU and Auburn met annually from 1992 through 2023 before a scheduling break; they met again in 2026.",
    sources: [
      { title: "LSU University Relations — The 1988 seismograph reading", href: "https://lsusports.net/news/2008/09/17/164367" },
      { title: "Auburn Athletics — Arena fire and rebuilding for gymnastics", href: "https://auburntigers.com/news/2016/06/13/former-auburn-gymnastics-coach-robert-dillard-passes-away" },
      { title: "Auburn Athletics — LSU series renewed in 2026", href: "https://auburntigers.com/news/2026/10/21/the-opening-drive-2026-auburn-vs-lsu" },
    ],
  },
  {
    id: "auburn-florida",
    title: "Auburn and Florida",
    sport: "Football",
    status: "Intermittent",
    schools: ["auburn", "florida"],
    paragraphs: [
      "For a long time, Auburn and Florida were a regular part of each other's autumn. Orange and blue mean something different in Auburn than in Gainesville, but both campuses recognize those colors as signals that a football weekend has arrived.",
      "The teams played every year from 1945 through 2002, leaving generations of Tigers and Gators with familiar stories from Jordan-Hare Stadium and the Swamp. Conference schedules later made their meetings much less frequent. When the series returned to the Plains in 2026, Auburn's own coverage described the occasion as a chance to renew a rivalry that still mattered to longtime fans.",
    ],
    highlight: "A familiar autumn tradition: An annual football meeting ran from 1945 through 2002 before changing conference schedules made reunions less frequent.",
    backgroundNote: "This is a historically important rivalry with occasional modern meetings, not a presently guaranteed annual series. Auburn Athletics records a 2026 renewal.",
    sources: [
      { title: "Auburn Athletics — The Opening Drive: Auburn vs. Florida (2026)", href: "https://auburntigers.com/news/2026/09/16/the-opening-drive-2026-auburn-vs-florida" },
    ],
  },
  {
    id: "auburn-georgia-tech",
    title: "Auburn and Georgia Tech",
    sport: "Football",
    status: "Historic",
    schools: ["auburn", "georgia-institute-of-technology"],
    paragraphs: [
      "Once upon a time, Auburn students needed little encouragement to put on pajamas in public. Their “Wreck Tech” parade became a fall custom before the Tigers played Georgia Tech, complete with costumes, floats, music and enough school spirit to turn a weekday afternoon into a campus occasion.",
      "This is more than a piece of football folklore. Auburn's student newspapers documented the parade in the 1930s, '50s and '60s, including the freshman groups who helped bring it to life. Football schedules eventually parted ways, but the archived photographs and articles preserve a delightfully human tradition: students finding unusual ways to celebrate their school while another familiar university came to town.",
    ],
    highlight: "The Wreck Tech Pajama Parade: A verified Auburn student tradition, documented by contemporary issues of The Auburn Plainsman.",
    backgroundNote: "The famous tale of greased railroad tracks is folklore, not presented here as established fact. The parade itself is directly documented by original Auburn newspapers. The football series has not been a regular fixture since the 1980s.",
    sources: [
      { title: "Auburn University Digital Collections — Wreck Tech parade (1934)", href: "https://content.lib.auburn.edu/digital/collection/plainsman/id/538" },
      { title: "Auburn University Digital Collections — Pajama Parade (1952)", href: "https://content.lib.auburn.edu/digital/collection/plainsman/id/1520/" },
      { title: "Auburn University Digital Collections — Wreck Tech editorial (1967)", href: "https://content.lib.auburn.edu/digital/collection/plainsman/id/2091/" },
      { title: "Auburn University Archives — Photographs of the pajama parade", href: "https://content.lib.auburn.edu/digital/api/collection/testfa/id/2048/download" },
    ],
  },
  {
    id: "auburn-clemson",
    title: "Auburn and Clemson",
    sport: "Football",
    status: "Historic",
    schools: ["auburn", "clemson"],
    paragraphs: [
      "Orange is a familiar color in both Auburn and Clemson, but these Tigers have different school songs, different traditions and different home landscapes. Their football connection reaches back to a time when Southern universities had to travel farther and work harder to find opponents.",
      "The schools were once familiar competitors before the relationship quieted for decades. In 2010, Auburn Athletics called their meeting a renewal of a long-dormant Southern rivalry. It's a useful reminder that the college football map has changed many times—and that two universities can have a meaningful shared history even when their schedules rarely cross today.",
    ],
    highlight: "Two sets of Tigers: Auburn's orange and blue and Clemson's orange and purple meet in a historic Southern football relationship.",
    backgroundNote: "This is a historic, episodically renewed football relationship, not an annual current rivalry. Auburn's official reporting characterizes its 2010 meeting as a revival of a vintage, long-dormant Southern rivalry.",
    sources: [
      { title: "Auburn Athletics — A long-dormant Southern rivalry renewed", href: "https://auburntigers.com/news/2010/09/18/auburn-prevails-in-overtime-versus-clemson-27-24" },
    ],
  },
];

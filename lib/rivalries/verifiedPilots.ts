import { winterPairs } from "./winter-basketball";
import { hawaiiHiloBasketball, niuUicBasketball, niuWesternIllinoisBasketball } from "./fbs-completion-basketball";
import { airForceArmyBasketball, airForceNavyBasketball, wyomingColoradoStateBasketball } from "./fbs-air-force-wyoming-basketball";
import { samHoustonSfaBasketball } from "./sam-houston-sfa-basketball";
import { libertyRadfordBasketball } from "./liberty-radford-basketball";
import { delawareRouteOne, missouriWomensBasketball, missouriStateSouthernIllinois } from "./cusa-newcomers-basketball";
import { umassRhodeIslandBasketball } from "./umass-rhode-island-basketball";
import { michiganMacBasketball } from "./michigan-mac-basketball";
import { ballStateMiamiBasketball, buffaloCanisiusBasketball } from "./mac-cardinals-bulls";
import { southernMissLouisianaBasketball } from "./southern-miss-louisiana-basketball";
import { i20Showdown } from "./i-20-showdown";
import { louisianaLouisianaTechBasketball } from "./louisiana-louisiana-tech-basketball";
import { jamesMadisonGeorgeMason, marshallOhioBasketball } from "./sun-belt-final-basketball";
import { coastalCharlestonSouthernBasketball, coastalWinthropBasketball } from "./coastal-basketball";
import { arkansasStateCentralArkansasBasketball, arkansasStateLittleRockBasketball } from "./arkansas-state-basketball";
import { getExpansionSchools } from "../division-i/catalog";
import { wichitaTulsaBasketball } from "./wichita-tulsa-basketball";
import { ecuUncwBasketball, hornetsNestBasketball } from "./carolina-basketball";
import { cincinnatiXavierBasketball } from "./cincinnati-xavier-basketball";
import { hasBasketballCoverage } from "@/lib/basketball/pilot";
import { baylorTcuBasketball } from "./baylor-tcu-basketball";
import { battleOfTheBrothers } from "./battleOfTheBrothers";
import { expandedRivalries } from "./expandedPairs";
import { curatedRivalries } from "./curatedPairs";
import { waveOneRivalries } from "./waveOnePairs";
import { waveTwoRivalries } from "./waveTwoPairs";
import { waveThreeRivalries } from "./waveThreePairs";
import { waveFourRivalries } from "./waveFourPairs";
import { waveFiveRivalries } from "./waveFivePairs";
import { final36RivalriesA } from "./final36PairsA";
import { final36RivalriesB } from "./final36PairsB";

/**
 * Editorially researched CTG rivalry pilot. Store one shared two-school
 * narrative per relationship; school profiles supply the opposite school's
 * verified slug and colors at render time.
 *
 * This registry is deliberately separate from historical/unreviewed Supabase
 * rivalry rows. Only source-reviewed content enters public story cards.
 */
export type RivalrySource = {
  title: string;
  href: string;
};
export type RivalryPilot = {
  id: string;
  title: string;
  sport: string;
  status: "Active" | "Intermittent" | "Historic";
  schools: readonly string[];
  paragraphs: readonly [string, string];
  highlight?: string;
  backgroundNote?: string;
  sources: readonly RivalrySource[];
};

export const pilotRivalries: readonly RivalryPilot[] = [
  {
    id: "holy-war",
    title: "The Holy War",
    sport: "Football",
    status: "Active",
    schools: ["brigham-young", "utah"],
    paragraphs: [
      "Along the Wasatch Front, autumn brings two instantly recognizable colors into view: BYU blue and Utah red. Provo and Salt Lake City have different campus personalities, but their students, alumni, friends and families share a corner of the world. That closeness gives the Holy War much of its meaning.",
      "Even its beginning invites a little historical conversation. Utah counts football meetings with Brigham Young Academy in the 1890s; BYU begins its university-sanctioned football history in 1922. More recently, university leaders on both sides launched “Rival Right,” encouraging fans to bring passion and kindness to the same Saturday. The jerseys may say Cougars and Utes. The people wearing them are often neighbors.",
    ],
    highlight: "A shared tradition: Both universities began the Rival Right initiative in 2024 to encourage passionate, respectful support.",
    backgroundNote: "A historical distinction: Utah counts Brigham Young Academy meetings from the 1890s; BYU's university-sanctioned football chronology begins in 1922.",
    sources: [
      { title: "BYU Athletics — The Holy War: a historical look", href: "https://byucougars.com/news/2000/11/22/the-holy-war-a-historical-look-at-the-76th-meeting-between-utah-and-byu" },
      { title: "Utah Athletics — BYU opponent history", href: "https://utahutes.com/sports/football/opponent-history/byu/51" },
      { title: "University of Utah — Utah–BYU kicks off Rival Right era", href: "https://attheu.utah.edu/events/utah-byu-kicks-off-rival-right-civility/" },
    ],
  },
  {
    id: "iron-bowl",
    title: "The Iron Bowl",
    sport: "Football",
    status: "Active",
    schools: ["alabama", "auburn"],
    paragraphs: [
      "In Alabama, family gatherings have a way of revealing two loyalties: crimson for the Crimson Tide and orange and blue for Auburn's Tigers. The schools first played football in Birmingham in 1893. The nickname Iron Bowl arrived later, honoring the city's industrial heritage, where so many early meetings took place.",
      "There was once a stretch of four decades when the schools didn't play at all. Disagreements over officiating and expenses kept them apart, until students symbolically buried a hatchet when the rivalry returned in 1948. That same year, student leadership groups from both universities established a sportsmanship trophy—later named for James E. Foy. It is a lovely reminder that even Alabama's fiercest football neighbors can share a tradition of respect.",
    ],
    highlight: "A trophy for sportsmanship: The schools' Omicron Delta Kappa chapters established a traveling trophy in 1948. Its presentation connects the football rivalry to a basketball gathering.",
    backgroundNote: "The 1893 game predates the Iron Bowl nickname. Sources trace the later name to Birmingham's ironmaking heritage. The rivalry paused after 1907 and resumed in 1948.",
    sources: [
      { title: "Alabama Athletics — Series Preview: Alabama vs. Auburn", href: "https://rolltide.com/news/2008/11/27/Series_Preview_Alabama_vs_Auburn" },
      { title: "Auburn Athletics — Foy-ODK trophy presentation", href: "https://auburntigers.com/news/2018/02/19/rival-rematch-no-12-auburn-returns-home-to-face-alabama" },
      { title: "Alabama Athletics — Foy Trophy history", href: "https://rolltide.com/news/2003/11/18/Alabama_Football_Game_Twelve_Notes_at_Auburn" },
      { title: "Encyclopedia of Alabama — Iron Bowl", href: "https://encyclopediaofalabama.org/article/iron-bowl/" },
      { title: "Auburn Athletics — The Opening Drive: Auburn at Alabama", href: "https://auburntigers.com/news/2022/11/23/the-opening-drive-auburn-at-alabama" },
    ],
  },
];

export const pilotSchools: Readonly<Record<string, string>> = {
  "brigham-young": "Brigham Young University",
  "utah": "University of Utah",
  "alabama": "University of Alabama",
  "auburn": "Auburn University",
  "utah-state": "Utah State University",
  "boise-state": "Boise State University",
  "wyoming": "University of Wyoming",
  "san-diego-state": "San Diego State University",
  "colorado-state": "Colorado State University",
  "georgia": "University of Georgia",
  "lsu": "Louisiana State University",
  "florida": "University of Florida",
  "georgia-institute-of-technology": "Georgia Institute of Technology",
  "clemson": "Clemson University",
  "south-carolina": "University of South Carolina",
  "florida-state": "Florida State University",
  "miami": "University of Miami",
  "virginia": "University of Virginia",
  "virginia-tech": "Virginia Tech",
  "duke": "Duke University",
  "north-carolina": "University of North Carolina",
  "north-carolina-state": "North Carolina State University",
  "cal": "University of California, Berkeley",
  "stanford": "Stanford University",
  "washington": "University of Washington",
  "washington-state": "Washington State University",
  "oregon": "University of Oregon",
  "oregon-state": "Oregon State University",
  "bowling-green": "Bowling Green State University",
  "toledo": "University of Toledo",
  "akron": "University of Akron",
  "kent-state": "Kent State University",
  "miami-(ohio)": "Miami University (Ohio)",
  "ohio": "Ohio University",
  "central-michigan": "Central Michigan University",
  "western-michigan": "Western Michigan University",
  "ball-state": "Ball State University",
  "northern-illinois": "Northern Illinois University",
  "appalachian-state": "Appalachian State University",
  "georgia-southern": "Georgia Southern University",
  "south-alabama": "University of South Alabama",
  "troy": "Troy University",
  "florida-atlantic": "Florida Atlantic University",
  "florida-international": "Florida International University",
  "southern-mississippi": "University of Southern Mississippi",
  "tulane": "Tulane University",
  "houston": "University of Houston",
  "rice": "Rice University",
  "army": "United States Military Academy",
  "navy": "United States Naval Academy",
  "indiana": "Indiana University",
  "purdue": "Purdue University",
  "michigan": "University of Michigan",
  "michigan-state": "Michigan State University",
  "usc": "University of Southern California",
  "ucla": "University of California, Los Angeles",
  "smu": "Southern Methodist University",
  "tcu": "Texas Christian University",
  "ucf": "University of Central Florida",
  "usf": "University of South Florida",
  "texas-state": "Texas State University",
  "utsa": "University of Texas at San Antonio",
  "new-mexico-state": "New Mexico State University",
  "utep": "University of Texas at El Paso",
  "nevada---las-vegas": "University of Nevada, Las Vegas",
  "nevada-reno": "University of Nevada, Reno",
  "middle-tennessee-state": "Middle Tennessee State University",
  "western-kentucky": "Western Kentucky University",
  "ohio-state": "Ohio State University",
  "iowa": "University of Iowa",
  "iowa-state": "Iowa State University",
  "arizona": "University of Arizona",
  "arizona-state": "Arizona State University",
  "minnesota": "University of Minnesota",
  "wisconsin": "University of Wisconsin–Madison",
  "kansas": "University of Kansas",
  "kansas-state": "Kansas State University",
  "texas": "University of Texas at Austin",
  "oklahoma": "University of Oklahoma",
  "ole-miss": "University of Mississippi",
  "mississippi-state": "Mississippi State University",
  "pittsburgh": "University of Pittsburgh",
  "west-virginia": "West Virginia University",
  "texas-am": "Texas A&M University",
  "northwestern": "Northwestern University",
  "illinois": "University of Illinois Urbana-Champaign",
  "kentucky": "University of Kentucky",
  "louisville": "University of Louisville",
  "marshall": "Marshall University",
  "east-carolina": "East Carolina University",
  "louisiana": "University of Louisiana at Lafayette",
  "louisiana-monroe": "University of Louisiana Monroe",
  "fresno-state": "Fresno State University",
  "san-jose-state-": "San José State University",
  "penn-state": "Pennsylvania State University",
  "syracuse": "Syracuse University",
  "uab": "University of Alabama at Birmingham",
  "memphis": "University of Memphis",
  "georgia-state": "Georgia State University",
  "oklahoma-state": "Oklahoma State University",
  "cincinnati": "University of Cincinnati",
  "arkansas": "University of Arkansas",
  "temple": "Temple University",
  "charlotte": "University of North Carolina at Charlotte",
  "north-texas": "University of North Texas",
  "tulsa": "University of Tulsa",
  "boston-college": "Boston College",
  "wake-forest": "Wake Forest University",
  "baylor": "Baylor University",
  "texas-tech": "Texas Tech University",
  "colorado": "University of Colorado Boulder",
  "rutgers": "Rutgers University",
  "maryland": "University of Maryland",
  "nebraska": "University of Nebraska–Lincoln",
  "jacksonville-state": "Jacksonville State University",
  "kennesaw-state": "Kennesaw State University",
  "liberty": "Liberty University",
  "louisiana-tech": "Louisiana Tech University",
  "missouri-state": "Missouri State University",
  "sam-houston-state": "Sam Houston State University",
  "delaware": "University of Delaware",
  "uconn": "University of Connecticut",
  "notre-dame": "University of Notre Dame",
  "eastern-michigan": "Eastern Michigan University",
  "sacramento-state": "Sacramento State University",
  "buffalo": "University at Buffalo",
  "umass": "University of Massachusetts Amherst",
  "air-force": "United States Air Force Academy",
  "north-dakota-state": "North Dakota State University",
  "hawaii": "University of Hawai‘i at Mānoa",
  "new-mexico": "University of New Mexico",
  "missouri": "University of Missouri",
  "tennessee": "University of Tennessee",
  "vanderbilt": "Vanderbilt University",
  "arkansas-state": "Arkansas State University",
  "coastal-carolina": "Coastal Carolina University",
  "james-madison": "James Madison University",
  "old-dominion": "Old Dominion University",
};

// Resolve legacy story IDs once, before building cards, directories and both sides of a story.
const profileSlugs: Readonly<Record<string, string>> = {
  "south-dakota-state": "south-dakota-state-university",
  radford: "radford-university",
  "southern-illinois": "southern-illinois-university-at-carbondale",
  "delaware-state": "delaware-state-university",
  davidson: "davidson-college",
  "unc-wilmington": "university-of-north-carolina-wilmington",
  xavier: "xavier-university",
};

export const allVerifiedRivalries: readonly RivalryPilot[] = [
  ...winterPairs.filter(pair => hasBasketballCoverage(pair.schools[0])),
  ...pilotRivalries, ...expandedRivalries, ...waveOneRivalries, ...waveTwoRivalries, ...waveThreeRivalries, ...waveFourRivalries, ...waveFiveRivalries, ...final36RivalriesA, ...final36RivalriesB, ...curatedRivalries, battleOfTheBrothers,
  ...(hasBasketballCoverage("hawaii") ? [hawaiiHiloBasketball] : []),
  ...(hasBasketballCoverage("northern-illinois") ? [niuUicBasketball, niuWesternIllinoisBasketball] : []),
  ...(hasBasketballCoverage("air-force") && hasBasketballCoverage("army") ? [airForceArmyBasketball] : []),
  ...(hasBasketballCoverage("air-force") && hasBasketballCoverage("navy") ? [airForceNavyBasketball] : []),
  ...(hasBasketballCoverage("wyoming") && hasBasketballCoverage("colorado-state") ? [wyomingColoradoStateBasketball] : []),
  ...(hasBasketballCoverage("sam-houston-state") ? [samHoustonSfaBasketball] : []),
  ...(hasBasketballCoverage("liberty") ? [libertyRadfordBasketball] : []),
  ...(hasBasketballCoverage("delaware") ? [delawareRouteOne] : []),
  ...(hasBasketballCoverage("missouri-state") ? [missouriWomensBasketball, missouriStateSouthernIllinois] : []),
  ...(hasBasketballCoverage("umass") ? [umassRhodeIslandBasketball] : []),
  ...(michiganMacBasketball.schools.every(hasBasketballCoverage) ? [michiganMacBasketball] : []),
  ...(hasBasketballCoverage("ball-state") ? [ballStateMiamiBasketball] : []),
  ...(hasBasketballCoverage("buffalo") ? [buffaloCanisiusBasketball] : []),
  ...(southernMissLouisianaBasketball.schools.every(hasBasketballCoverage) ? [southernMissLouisianaBasketball] : []),
  ...(i20Showdown.schools.every(hasBasketballCoverage) ? [i20Showdown] : []),
  ...(louisianaLouisianaTechBasketball.schools.every(hasBasketballCoverage) ? [louisianaLouisianaTechBasketball] : []),
  ...(hasBasketballCoverage("james-madison") ? [jamesMadisonGeorgeMason] : []),
  ...(hasBasketballCoverage("marshall") ? [marshallOhioBasketball] : []),
  ...(hasBasketballCoverage("coastal-carolina") ? [coastalWinthropBasketball, coastalCharlestonSouthernBasketball] : []),
  ...(hasBasketballCoverage("arkansas-state") ? [arkansasStateLittleRockBasketball, arkansasStateCentralArkansasBasketball] : []),
  ...(wichitaTulsaBasketball.schools.every(hasBasketballCoverage) ? [wichitaTulsaBasketball] : []),
  ...(hasBasketballCoverage("charlotte") ? [hornetsNestBasketball] : []),
  ...(hasBasketballCoverage("east-carolina") ? [ecuUncwBasketball] : []),
  ...(hasBasketballCoverage("cincinnati") ? [cincinnatiXavierBasketball] : []),
  ...(baylorTcuBasketball.schools.every(hasBasketballCoverage) ? [baylorTcuBasketball] : []),
].map(story => ({...story, schools: story.schools.map(slug => profileSlugs[slug] ?? slug)}));

/** Only opponents without a CTG profile go to an external site. */
export const externalRivalrySchools: Readonly<Record<string, {name: string; url: string}>> = {
  "hawaii-hilo": { name: "University of Hawai‘i at Hilo", url: "https://hiloathletics.com/" },
};

const expansionRivalrySchoolNames = new Map(getExpansionSchools().map(({ slug, name }) => [slug, name]));

export function rivalrySchoolName(slug: string) {
  if (slug === "gonzaga") return "Gonzaga University";
  return pilotSchools[slug] ?? externalRivalrySchools[slug]?.name ?? expansionRivalrySchoolNames.get(slug);
}

export function getPilotRivalriesForSchool(slug: string) {
  const pairs = allVerifiedRivalries.flatMap((rivalry) => {
    if (!rivalry.schools.includes(slug)) return [];
    const opponentSlugs = rivalry.schools.filter((school) => school !== slug);
    if (!opponentSlugs.length || opponentSlugs.some((opponent) => !rivalrySchoolName(opponent))) return [];
    const opponentSlug = opponentSlugs[0];
    const opponentNames = opponentSlugs.map((opponent) => rivalrySchoolName(opponent));
    return [{ rivalry, opponentSlug, opponentSlugs, opponentName: opponentNames.join(" and ") }];
  });

  // The strongest rivalry should come first on *each* school's profile.
  // Do not rely on a single global array order for relationships shared by
  // multiple schools (for example Clemson-Auburn versus Clemson-South Carolina).
  const featuredOrder: Readonly<Record<string, readonly string[]>> = {
    clemson: ["palmetto-bowl", "auburn-clemson"],
    "south-carolina": ["palmetto-bowl"],
    florida: ["sunshine-showdown", "auburn-florida"],
    "florida-state": ["sunshine-showdown", "fsu-miami"],
    miami: ["fsu-miami"],
    virginia: ["commonwealth-cup", "souths-oldest-rivalry"],
    "virginia-tech": ["commonwealth-cup"],
    duke: ["duke-unc"],
    "north-carolina": ["duke-unc", "unc-nc-state", "souths-oldest-rivalry"],
    "north-carolina-state": ["unc-nc-state"],
    cal: ["big-game"],
    stanford: ["big-game"],
    washington: ["apple-cup"],
    "washington-state": ["apple-cup"],
    oregon: ["oregon-state-rivalry"],
    "oregon-state": ["oregon-state-rivalry"],
    michigan: ["michigan-ohio-state", "paul-bunyan"],
    "ohio-state": ["michigan-ohio-state"],
    iowa: ["cy-hawk"],
    "iowa-state": ["cy-hawk"],
    arizona: ["territorial-cup"],
    "arizona-state": ["territorial-cup"],
    minnesota: ["paul-bunyans-axe"],
    wisconsin: ["paul-bunyans-axe"],
    kansas: ["sunflower-showdown"],
    "kansas-state": ["sunflower-showdown"],
    texas: ["red-river-rivalry", "lone-star-showdown"],
    "ole-miss": ["golden-egg"],
    "mississippi-state": ["golden-egg"],
    pittsburgh: ["backyard-brawl"],
    "west-virginia": ["backyard-brawl"],
    "texas-am": ["lone-star-showdown"],
    illinois: ["land-of-lincoln"],
    northwestern: ["land-of-lincoln"],
    oklahoma: ["red-river-rivalry", "bedlam"],
    "georgia-southern": ["appstate-georgia-southern", "georgia-grown-bowl"],
    lsu: ["golden-boot-arkansas-lsu"],
    "miami-(ohio)": ["battle-of-the-bricks", "victory-bell-cincinnati-miami"],
  };
  const preference = featuredOrder[slug] ?? [];
  const rank = (id: string) => {
    const position = preference.indexOf(id);
    return position < 0 ? 1000 : position;
  };
  return pairs.sort((a, b) => rank(a.rivalry.id) - rank(b.rivalry.id));
}

import { conferenceStoryExtensions } from "./conferenceStoryExtensions";

export type MembershipKind = "full" | "football-only" | "affiliate" | "independent" | "reclassifying";

export type ConferenceStoryTheme = "Origins" | "Moments" | "Community" | "Traditions" | "Evolution";

export type ConferenceInstitution = {
  name: string;
  href: string;
  kind: MembershipKind;
  colors?: { primary: string; secondary: string };
  scope: string;
};

export type ConferencePilot = {
  slug: string;
  name: string;
  shortName: string;
  colors: { primary: string; secondary: string; accent?: string } | null;
  colorsVerified: boolean;
  colorNote: string;
  colorSource?: string;
  membershipNote: string;
  membershipSource: string;
  historySource: string;
  introduction: string;
  isCategory?: boolean;
  programCountLabel?: string;
  directorySummary?: string;
  foundedYear?: number | null;
  footballCount?: number;
  stories: { title: string; summary: string; theme: ConferenceStoryTheme }[];
  affiliateCount?: number;
  fullMembers: ConferenceInstitution[];
  affiliates: ConferenceInstitution[];
};

const school = (name: string, slug: string, scope = "All conference-sponsored sports"): ConferenceInstitution => ({
  name,
  href: `/schools/${slug}`,
  kind: "full",
  scope,
});

const partner = (name: string, href: string, kind: MembershipKind, scope: string): ConferenceInstitution => ({
  name,
  href,
  kind,
  scope,
});

export const conferencePilots: Record<string, ConferencePilot> = {
  acc: {
    slug: "acc",
    name: "Atlantic Coast Conference",
    shortName: "ACC",
    colors: { primary: "#013CA6", secondary: "#A5A9AB" },
    colorsVerified: true,
    colorNote: "The 2025 ACC Brand Standards Guide specifies ACC Blue and silver gray for the primary logo palette. The guide does not document a historical origin for those colors.",
    membershipNote: "Notre Dame is a full ACC member in conference-sponsored sports except football. The conference has 18 institutional members and 17 ACC football programs.",
    membershipSource: "https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx",
    colorSource: "https://theacc.com/documents/2025/12/19/ACC_BrandStandards_Guide_12_2025_web.pdf",
    historySource: "https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx",
    introduction: "From a 1953 meeting near Greensboro to a league that now spans the country, the ACC is a gathering of distinct campuses, traditions and sports. Its roster includes Notre Dame in every conference-sponsored sport except football.",
    footballCount: 17,
    stories: [
      { title: "A conference began with bylaws, newspaper names and a $200 bill", theme: "Origins", summary: "Seven schools, a naming debate and a modest shared expense started a league whose map would one day stretch far beyond its first footprint." },
      { title: "The ACC held a women’s basketball tournament before anyone else", theme: "Moments", summary: "A 1978 championship in Charlottesville connects an early crowd of 2,750 to the tournament’s much larger modern stages." },
      { title: "The ACC added three campuses and crossed the country", theme: "Evolution", summary: "Cal, SMU and Stanford joined in 2024, while Notre Dame shows why conference membership and football participation are not the same count." },
    ],
    fullMembers: [
      school("Boston College", "boston-college"), school("California", "cal"), school("Clemson", "clemson"),
      school("Duke", "duke"), school("Florida State", "florida-state"), school("Georgia Tech", "georgia-institute-of-technology"),
      school("Louisville", "louisville"), school("Miami", "miami"), school("North Carolina", "north-carolina"),
      school("NC State", "north-carolina-state"), school("Notre Dame", "notre-dame", "Conference-sponsored sports except football"),
      school("Pitt", "pittsburgh"), school("SMU", "smu"), school("Stanford", "stanford"), school("Syracuse", "syracuse"),
      school("Virginia", "virginia"), school("Virginia Tech", "virginia-tech"), school("Wake Forest", "wake-forest"),
    ],
    affiliates: [],
  },
  "pac-12": {
    slug: "pac-12",
    name: "Pac-12 Conference",
    shortName: "Pac-12",
    colors: { primary: "#000000", secondary: "#FFFFFF" },
    colorsVerified: true,
    colorNote: "The April 2026 identity guide specifies black and white, with a silver-gray accent (PMS Cool Gray 2C). Its extracted digital hex is malformed, so this page treats the exact silver hex as unverified.",
    membershipNote: "The Pac-12 has nine full members, including Gonzaga, which does not sponsor football, plus 12 affiliate memberships across five sports. The other eight full members sponsor football.",
    membershipSource: "https://pac-12.com/news/2026/6/30/general-the-new-pac-12-conference-officially-launches-with-the-addition-of-seven-full-time-members.aspx",
    colorSource: "https://pac-12.com/documents/2026/4/27/Pac_12_New_Logo_Guidelines_April_2026_FINAL.pdf",
    historySource: "https://pac-12.com/sports/2024/6/15/about.aspx",
    introduction: "The Pac-12’s new chapter brings nine full members together across the West, carrying a long conference history into a different map. Gonzaga is a full member without football, and sport-specific affiliates add still more paths into the league.",
    stories: [
      { title: "Washington State won a Rose Bowl before it joined the conference", theme: "Moments", summary: "A 1916 win over Brown remains in the league’s archive, alongside a chronology that places Washington State’s membership a year later." },
      { title: "Gonzaga joined a football conference without football", theme: "Evolution", summary: "Gonzaga’s full membership is a vivid reminder that a conference can bring institutions together across sports." },
      { title: "Two schools kept the Pac-12 name moving", theme: "Evolution", summary: "Oregon State and Washington State maintained the league through its transition before seven new full members arrived in 2026." },
    ],
    affiliateCount: 12,
    fullMembers: [
      school("Boise State", "boise-state"), school("Colorado State", "colorado-state"), school("Fresno State", "fresno-state"),
      partner("Gonzaga", "https://www.gonzaga.edu/", "full", "Full member; does not sponsor football"),
      school("Oregon State", "oregon-state"), school("San Diego State", "san-diego-state"),
      school("Texas State", "texas-state"), school("Utah State", "utah-state"), school("Washington State", "washington-state"),
    ],
    affiliates: [
      partner("Dallas Baptist", "https://www.dbu.edu/", "affiliate", "Baseball"),
      partner("California Baptist", "https://calbaptist.edu/", "affiliate", "Men’s soccer and women’s swimming"),
      partner("Cal Poly", "https://www.calpoly.edu/", "affiliate", "Men’s soccer"),
      partner("UC Riverside", "https://www.ucr.edu/", "affiliate", "Men’s soccer"),
      partner("UC San Diego", "https://ucsd.edu/", "affiliate", "Men’s soccer"),
      partner("Southern Utah", "https://www.suu.edu/", "affiliate", "Women’s gymnastics"),
      partner("Air Force", "/schools/air-force", "affiliate", "Wrestling"),
      partner("Northern Colorado", "https://www.unco.edu/", "affiliate", "Wrestling"),
      partner("North Dakota State", "/schools/north-dakota-state", "affiliate", "Wrestling"),
      partner("Northern Illinois", "/schools/northern-illinois", "affiliate", "Wrestling"),
      partner("South Dakota State", "https://www.sdstate.edu/", "affiliate", "Wrestling"),
    ],
  },
  "mountain-west": {
    slug: "mountain-west",
    name: "Mountain West Conference",
    shortName: "Mountain West",
    colors: { primary: "#6A4C9E", secondary: "#CDCDCD", accent: "#1E0047" },
    colorsVerified: true,
    colorNote: "The 2026–27 Mountain West Brand Guide specifies MW Summit Purple (#6A4C9E) and MW Steel Gray (#CDCDCD) as primary colors. Its secondary palette includes MW Light Purple and MW Dark Purple.",
    membershipNote: "The 10 full members include eight football members and two full members outside football. Four sport-specific affiliate institutions are listed separately.",
    membershipSource: "https://themw.com/sports/2026/5/28/this-is-mountain-west.aspx",
    colorSource: "https://themw.com/documents/2026/7/28/Mountain_West_Brand_Guidelines_0625.pdf",
    historySource: "https://themw.com/sports/2026/5/28/chronology.aspx",
    introduction: "The Mountain West brings together a broad western map and a membership model that reaches beyond football. Its 2026–27 roster includes ten full institutions, eight football programs and sport-specific affiliates whose seasons add new routes through the region.",
    stories: [
      { title: "Denver hosted a women’s basketball first at mountain time", theme: "Moments", summary: "In 2012, the Women’s Final Four arrived in the Mountain Time Zone for the first time, according to the conference’s history." },
      { title: "One Utah school picked first in two pro drafts", theme: "Community", summary: "Alex Smith and Andrew Bogut made Utah the first pick in two major pro drafts in 2005, a rare double in the conference chronology." },
      { title: "A conference can have a football roster and a wider family", theme: "Evolution", summary: "Ten full members and four sport affiliates make the current Mountain West larger than its football standings." },
    ],
    fullMembers: [
      school("Air Force", "air-force"), school("Hawai‘i", "hawaii"), school("Nevada", "nevada-reno"),
      school("New Mexico", "new-mexico"), school("San José State", "san-jose-state-"), school("UNLV", "nevada---las-vegas"),
      school("UTEP", "utep"), school("Wyoming", "wyoming"),
      partner("Grand Canyon", "https://www.gcu.edu/", "full", "Full member; outside football"),
      partner("UC Davis", "https://www.ucdavis.edu/", "full", "Full member; outside football"),
    ],
    affiliates: [
      partner("Colorado College", "https://www.coloradocollege.edu/", "affiliate", "Women’s soccer"),
      partner("Northern Illinois", "/schools/northern-illinois", "affiliate", "Football and women’s gymnastics"),
      partner("North Dakota State", "/schools/north-dakota-state", "affiliate", "Football"),
      partner("Utah Tech", "https://utahtech.edu/", "affiliate", "Baseball and men’s soccer"),
    ],
  },
  aac: {
    slug: "aac",
    name: "American Conference",
    shortName: "American",
    colors: { primary: "#041E41", secondary: "#EE2231" },
    colorsVerified: false,
    colorNote: "The 2025 brand launch page describes the new identity but does not publish color specifications. The page’s current database colors remain provisional pending the current official brand guide.",
    membershipNote: "The 13 full members include Wichita State, which does not sponsor football. Army and Navy are football-only members. James Madison is scheduled to join July 1, 2027.",
    membershipSource: "https://theamerican.org/news/2026/12/3/general-motts-named-official-applesauce-of-the-american-conference.aspx",
    colorSource: "https://theamerican.org/news/2025/7/20/about-american-conference-launches-modernized-brand-identity-ahead-of-football-media-days.aspx",
    historySource: "https://theamerican.org/news/2026/11/19/general-james-madison-to-join-american-conference-on-july-1-2027.aspx",
    introduction: "The American Conference’s current name arrived with a 2025 identity refresh, but its institutions carry many different histories. Wichita State is a full member without football; Army and Navy compete in the league in football only.",
    stories: [
      { title: "A familiar conference name found a new voice", theme: "Evolution", summary: "The 2025 identity gives the league a new public name while its own history records earlier chapters dating to 1979 and 2013." },
      { title: "Tulane’s season turned on a fourth quarter in Dallas", theme: "Moments", summary: "A year after going 2–10, Tulane finished 12–2 with a conference title and a 46–45 Cotton Bowl comeback over USC." },
      { title: "Navy and Army joined the same football league a decade apart", theme: "Evolution", summary: "Navy entered in 2015 and Army in 2024, bringing distinct service academy histories into the same football conference." },
    ],
    fullMembers: [
      school("UAB", "uab"), school("Charlotte", "charlotte"), school("East Carolina", "east-carolina"),
      school("Florida Atlantic", "florida-atlantic"), school("Memphis", "memphis"), school("North Texas", "north-texas"),
      school("Rice", "rice"), school("South Florida", "usf"), school("Temple", "temple"), school("Tulane", "tulane"),
      school("Tulsa", "tulsa"), school("UTSA", "utsa"),
      partner("Wichita State", "https://www.wichita.edu/", "full", "Basketball and Olympic sports; no football"),
    ],
    affiliates: [
      partner("Army West Point", "/schools/army", "football-only", "Football"),
      partner("Navy", "/schools/navy", "football-only", "Football"),
    ],
  },
};

export function getConferencePilot(slug: string): ConferencePilot | undefined {
  return conferencePilots[slug] ?? conferenceStoryExtensions[slug];
}

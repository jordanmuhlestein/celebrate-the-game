import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { basketballSources, pilotArticles, pilotExperiences, hasBasketballCoverage } from "@/lib/basketball/pilot";
import palettes from "@/lib/verifiedAthleticColorPalettes.json";

import { kyoSchools, type KyoSport } from "./shared";
export type KyoStory = { title: string; text: string; sources: { label: string; href: string }[]; href?: string; linkLabel?: string; venue?: string };

const football: Partial<Record<string, KyoStory>> = {
  "kansas": { title: "A walk down Campanile Hill", text: "In 2015, Kansas introduced the Hawk Walk, a welcome for the Jayhawks along Campanile Hill before football games. It is a tradition about the connection between a team and its community.", venue: "David Booth Kansas Memorial Stadium", href: "/experiences/jayhawk-walk", linkLabel: "Explore the Hawk Walk", sources: [{label:"Kansas Athletics: 2015 game-day announcement",href:"https://kuathletics.com/news/2024/5/8/kansas-athletics-announces-gameday-information-leading-up-to-saturdays-football-home-opener"},{label:"Kansas Athletics: reimagined stadium",href:"https://kuathletics.com/news/2025/8/19/football-university-of-kansas-opens-reimagined-stadium-complex-completing-phase-1-of-the-gateway-district"}] },
  "delaware-state-university": { title: "A championship tradition in Dover", text: "The Hornets won four conference football titles in five seasons from 1985 through 1989 and another in 2007. Those championships are part of the program’s proud history. Alumni Stadium is scheduled for renovation; confirm the game venue with Delaware State Athletics.", sources: [{label:"Delaware State Athletics: 2019 football game notes",href:"https://static.dsuhornets.com/custompages/pdf/2019dsufbnotesvs.howard_9.21.19_.pdf#page=6"},{label:"Delaware State Athletics: stadium renovation update",href:"https://dsuhornets.com/news/2026/12/8/university-removes-interim-tag-names-nyema-nemo-washington-head-football-coach.aspx"}] },
  "brigham-young": { title: "A welcome before kickoff", text: "Before kickoff, the Cougar Walk brings BYU players through a corridor of fans near LaVell Edwards Stadium. Cougar Canyon gave that familiar team welcome a new gathering place in 2019.", venue: "LaVell Edwards Stadium", href: "/experiences/cougar-walk", linkLabel: "Explore the Cougar Walk", sources: [{ label: "BYU Athletics: Cougar Canyon and the Cougar Walk", href: "https://byucougars.com/news/2019/06/18/cougar-canyon-coming-to-edwards-stadium-in-2019" }] },
  "ohio-state": { title: "A signature written by the band", text: "When the marching band forms the word Ohio on the field, one musician gets the celebrated honor of dotting the i. Script Ohio is a signature moment that belongs to the Buckeyes’ band as much as to the football crowd.", venue: "Ohio Stadium", href: "/experiences/script-ohio", linkLabel: "Explore Script Ohio", sources: [{ label: "Ohio State Marching and Athletic Bands: Traditions", href: "https://tbdbitl.osu.edu/marching-band/traditions" }] },
  "south-carolina": { title: "When the team arrives", text: "Gamecock Walk turns the football team's arrival into a shared welcome. South Carolina’s 2012 game-day guide described fans gathering along the route toward Williams-Brice Stadium. It is a moment of connection before the team takes the field.", venue: "Williams-Brice Stadium", href: "/experiences/south-carolina-gamecock-walk", linkLabel: "Explore Gamecock Walk", sources: [{ label: "South Carolina Athletics: Pregame activities", href: "https://gamecocksonline.com/news/2012/08/24/pregame-activities-announced-for-former-farmers-market/" }] },
};
// Editorial rule: KYO is a short introduction, not a second article library.
// These one-paragraph teasers point to CTG’s canonical basketball stories and
// inherit their titles, sources and venue context. Full stories stay there.
const basketballTeasers: Readonly<Record<string, string>> = {
  "brigham-young-men": "The Marriott Center is a big room, but the student section gives it a familiar voice. Ask a longtime Cougar fan where they used to sit. Their answer may tell you why a basketball arena can feel like home long after graduation.",
  "brigham-young-women": "In 2021, Lauren Gustin collected 20 rebounds and scored 27 points against Pepperdine at the Marriott Center. Her teammates cheered as she left the court. BYU Athletics called it the program’s best home rebounding performance in 40 years.",
  "delaware-state-university-men": "Delaware State surprised Duke with five guards in its first NCAA tournament appearance in 2005. Tracey Worley’s putback tied the game late in the first half. Duke won, but the Hornets showed they could compete on their own terms.",
  "delaware-state-university-women": "In 2019, NaJai Pollard broke Delaware State’s career scoring record on a fast break that began with teammate Shonnyvelle Regalado’s outlet pass. Pollard finished over three defenders. The record belongs to Pollard; the play belongs to both of them.",
  "kansas-men": "A room full of Jayhawk fans knows how to join the Rock Chalk Chant. They know when to slow down and when to come in. For a Kansas graduate who has lived far from Lawrence for years, that sound can still feel like home.",
  "kansas-women": "During Lynette Woodard’s senior season, fans waited outside Allen Fieldhouse knowing they might see the Jayhawk forward do something remarkable. The crowd came to see a woman play basketball and knew it was witnessing history.",
  "ohio-state-men": "In 2001, Ohio State gave its basketball student section a name: the Buckeye Nut House. The name gives generations of fans a way to describe the familiar voice cheering from the stands.",
  "ohio-state-women": "Two generations of Ohio State women’s basketball fans may picture different home courts: St. John Arena or the Schottenstein Center. The program’s history spans both buildings, giving older and newer fans different memories of cheering for the same team.",
  "south-carolina-men": "A Gamecocks basketball game at Colonial Life Arena can feel like going downtown for the evening and arriving on campus at the same time. Fans converge from different directions, then share the same room and the same team.",
  "south-carolina-women": "Colonial Life Arena has welcomed regular-season sellout crowds and NCAA tournament games for South Carolina women’s basketball. That support tells a story of its own: a community that has made cheering for the Gamecocks part of life in Columbia.",
};

export function guideFor(slug: string, sport: KyoSport) {
  const school = kyoSchools.find(s => s.slug === slug);
  if (!school) return null;
  const expansion = getExpansionSchools().find(s => s.slug === slug)?.profile;
  const palette = palettes[slug as keyof typeof palettes];
  const colorStory = getSchoolColorStory(slug);
  const core: KyoStory = colorStory ? {
    title: colorStory.title, text: colorStory.profileTeaser.introduction,
    href: colorStory.profileTeaser.href, linkLabel: "Explore the full color story",
    sources: colorStory.sources.slice(0, 2).map(s => ({ label: s.publisher + ": " + s.title, href: s.href })),
  } : {
    title: "The doors that opened in Dover", text: "Delaware State began in 1891 as a land-grant college created to expand educational opportunities for Black students. Its doors opened in 1892. Today, Hornets athletes represent a historically Black university with a proud mission of education and public service.",
    sources: [{label:"Delaware State University: Our History",href:"https://www.desu.edu/about/our-history"},{label:"Delaware State University: About",href:"https://www.desu.edu/about"}],
  };
  // Keep verified venue context even when the full experience comes from another CTG collection.
  const arena: Record<string,string> = { "brigham-young": "Marriott Center", "kansas": "Allen Fieldhouse", "delaware-state-university": "Memorial Hall / Bayhealth Court" };
  let featured: KyoStory | undefined;
  if (sport === "swim" && slug === "arizona") featured = {
    title: "Two titles, one unforgettable spring",
    text: "In 2008, Arizona’s women won the university’s first NCAA swimming team title. One week later, the men earned their own championship, finishing with a victory in the 400 freestyle relay.",
    venue: "Hillenbrand Aquatic Center (outdoor pool)",
    sources: [
      {label:"Arizona Athletics: 2008 championship team",href:"https://arizonawildcats.com/sports/2014/2/19/209411210"},
      {label:"Arizona Athletics: Hillenbrand Aquatic Center",href:"https://arizonawildcats.com/sports/2019/1/31/facilities-hillenbrand-aquatic-center"},
    ],
  };
  else if (sport === "swim" && slug === "brigham-young") featured = {
    title: "A legacy that leaps from the platform",
    text: "BYU’s Courtney Nelson Murrell won consecutive NCAA platform diving championships in 1990 and 1991, and Vanessa Bergman Thelin won the one-meter title in 1994. In 2024, more than 20 alumni returned to the Richards Building Pool to meet the next generation of Cougars.",
    venue: "Richards Building Pool",
    sources: [
      {label:"BYU Athletics: women’s NCAA championship results",href:"https://byucougars.com/womens-swim-and-dive-ncaa-championships-results"},
      {label:"BYU Athletics: alumni return to the pool",href:"https://byucougars.com/news/2024/09/21/swim-and-dive-welcomes-home-alumni-showcases-2024-25-team"},
      {label:"BYU Athletics: swimming and diving facilities",href:"https://byucougars.com/swimming-and-diving-facilities"},
    ],
  };
  else if (sport === "swim" && slug === "kansas") featured = {
    title: "The Jayhawk who taught generations",
    text: "Maureen Sheehan captained Kansas, twice earned All-America honors in the AIAW era and helped the Jayhawks to four Big Eight championships. After her time in Lawrence, she spent decades serving the swimming community as a coach, helping young swimmers who would later become Olympians.",
    venue: "Robinson Natatorium (women’s swimming and diving)",
    sources: [
      {label:"Kansas Athletics: remembering Maureen Sheehan",href:"https://kuathletics.com/news/2024/4/2/kansas-swimming-legend-maureen-mo-sheehan-passes"},
      {label:"Kansas Athletics: Robinson Natatorium",href:"https://kuathletics.com/sports/2024/4/23/robinson-natatorium"},
    ],
  };
  else if (sport === "football") featured = football[slug];
  else if ((sport === "men" || sport === "women") && hasBasketballCoverage(slug)) {
    const article = pilotArticles.find(a => a.school === slug && a.team === sport);
    const experience = pilotExperiences.find(e => e.school === slug && e.sports.includes(sport));
    if (article && basketballTeasers[article.slug]) featured = {
      title: article.title,
      text: basketballTeasers[article.slug],
      href: "/schools/" + slug + "/basketball/" + article.slug,
      linkLabel: "Explore the basketball story",
      sources: basketballSources(article.refs),
      venue: arena[slug] ?? experience?.venue,
    };
  }
  return { school, core, featured, colors: (palette?.primary ?? expansion?.colors ?? []).filter((c): c is typeof c & {hex:string} => Boolean(c.hex)), sport, profileHref: "/schools/" + slug };
}

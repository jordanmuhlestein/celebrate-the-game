import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { basketballSources, pilotArticles, pilotExperiences, hasBasketballCoverage } from "@/lib/basketball/pilot";
import palettes from "@/lib/verifiedAthleticColorPalettes.json";

import { kyoSchools, type KyoSport } from "./shared";
export type KyoStory = { title: string; text: string; sources: { label: string; href: string }[]; href?: string; venue?: string };

const football: Partial<Record<string, KyoStory>> = {
  "kansas": { title: "A walk down Campanile Hill", text: "In 2015, Kansas Athletics introduced the Hawk Walk, inviting fans to line Campanile Hill as the football team made its way toward the stadium. A walk to the game became a chance for the team and community to meet. Check current game-day information for the latest arrangements.", venue: "David Booth Kansas Memorial Stadium", sources: [{label:"Kansas Athletics: 2015 game-day announcement",href:"https://kuathletics.com/news/2024/5/8/kansas-athletics-announces-gameday-information-leading-up-to-saturdays-football-home-opener"},{label:"Kansas Athletics: reimagined stadium",href:"https://kuathletics.com/news/2025/8/19/football-university-of-kansas-opens-reimagined-stadium-complex-completing-phase-1-of-the-gateway-district"}] },
  "delaware-state-university": { title: "A championship tradition in Dover", text: "Delaware State’s football notes published in 2019 record six conference titles, including four in the five seasons from 1985 through 1989. The Hornets also claimed the 2007 conference title. Those seasons are part of a proud football history that visiting teams can discover. Alumni Stadium is scheduled for renovation; confirm the actual game venue with Delaware State Athletics before travel.", sources: [{label:"Delaware State Athletics: 2019 football game notes",href:"https://static.dsuhornets.com/custompages/pdf/2019dsufbnotesvs.howard_9.21.19_.pdf#page=6"},{label:"Delaware State Athletics: stadium renovation update",href:"https://dsuhornets.com/news/2026/12/8/university-removes-interim-tag-names-nyema-nemo-washington-head-football-coach.aspx"}] },
  "brigham-young": { title: "A welcome before kickoff", text: "On football Saturdays, the Cougar Walk brings the team through a corridor of fans near LaVell Edwards Stadium. Cougar Canyon, introduced in 2019, gave the existing walk a new gathering place. Check the current game-day guide for arrangements.", venue: "LaVell Edwards Stadium", sources: [{ label: "BYU Athletics: Cougar Canyon and the Cougar Walk", href: "https://byucougars.com/news/2019/06/18/cougar-canyon-coming-to-edwards-stadium-in-2019" }] },
  "ohio-state": { title: "A signature written by the band", text: "Script Ohio brings music and movement together as the marching band forms the word Ohio on the field. Watch for the celebrated dotting of the i. It is a reminder that a football game carries stories well beyond the final score.", venue: "Ohio Stadium", sources: [{ label: "Ohio State Marching and Athletic Bands: Traditions", href: "https://tbdbitl.osu.edu/marching-band/traditions" }] },
  "south-carolina": { title: "When the team arrives", text: "Gamecock Walk turns the football team's arrival into a shared welcome. In its 2012 game-day announcement, South Carolina described fans gathering along the route toward Williams-Brice Stadium. Consult current athletics information for the day's plans.", venue: "Williams-Brice Stadium", sources: [{ label: "South Carolina Athletics: Pregame activities", href: "https://gamecocksonline.com/news/2012/08/24/pregame-activities-announced-for-former-farmers-market/" }] },
};
export function guideFor(slug: string, sport: KyoSport) {
  const school = kyoSchools.find(s => s.slug === slug);
  if (!school) return null;
  const expansion = getExpansionSchools().find(s => s.slug === slug)?.profile;
  const palette = palettes[slug as keyof typeof palettes];
  const colorStory = getSchoolColorStory(slug);
  const core: KyoStory = colorStory ? {
    title: colorStory.title, text: colorStory.profileTeaser.introduction,
    href: colorStory.profileTeaser.href,
    sources: colorStory.sources.slice(0, 2).map(s => ({ label: s.publisher + ": " + s.title, href: s.href })),
  } : {
    title: "The doors that opened in Dover", text: "Delaware State began in 1891 as a land-grant college created to expand educational opportunities for Black students. Its doors opened to students in 1892, and today the Hornets represent a historically Black university whose founding mission was education and public service. That history is part of the pride visitors encounter in Dover.",
    sources: [{label:"Delaware State University: Our History",href:"https://www.desu.edu/about/our-history"},{label:"Delaware State University: About",href:"https://www.desu.edu/about"}],
  };
  // Keep verified venue context even when the full experience comes from another CTG collection.
  const arena: Record<string,string> = { "brigham-young": "Marriott Center", "kansas": "Allen Fieldhouse", "delaware-state-university": "Memorial Hall / Bayhealth Court" };
  let featured: KyoStory | undefined;
  if (sport === "football") featured = football[slug];
  else if ((sport === "men" || sport === "women") && hasBasketballCoverage(slug)) {
    const article = pilotArticles.find(a => a.school === slug && a.team === sport);
    const experience = pilotExperiences.find(e => e.school === slug && e.sports.includes(sport));
    if (article) featured = { title: article.title, text: article.deck + " " + article.body[0], href: "/schools/" + slug + "/basketball/" + article.slug, sources: basketballSources(article.refs), venue: arena[slug] ?? experience?.venue };
  }
  // The first paragraph of a long article is sometimes only a setup. Give
  // traveling athletes the complete memorable moment even if they do not click.
  if (featured && slug === "delaware-state-university" && sport === "men") {
    featured.text = "In its first NCAA tournament appearance in 2005, Delaware State surprised Duke by putting five guards on the floor. The Hornets took an early lead, and Tracey Worley tied the score with a putback late in the first half. Duke won, but Delaware State’s tournament debut showed how a team could compete on its own terms.";
  } else if (featured && slug === "delaware-state-university" && sport === "women") {
    featured.text = "In February 2019, NaJai Pollard broke Delaware State’s career scoring record against North Carolina Central. The milestone began with teammate Shonnyvelle Regalado’s outlet pass; Pollard took it upcourt and finished over three defenders. The record belongs to Pollard. The play belongs to both of them.";
  } else if (featured && slug === "brigham-young" && sport === "women") {
    featured.text = "In February 2021, Lauren Gustin collected 20 rebounds and scored 27 points against Pepperdine at the Marriott Center. When she left the floor, her teammates cheered and applauded. BYU Athletics called it the program’s best home rebounding performance in 40 years. It was a night the Cougars could celebrate together.";
  }
  return { school, core, featured, colors: (palette?.primary ?? expansion?.colors ?? []).filter((c): c is typeof c & {hex:string} => Boolean(c.hex)), sport, profileHref: "/schools/" + slug };
}

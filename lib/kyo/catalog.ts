import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { basketballSources, pilotArticles, pilotExperiences, hasBasketballCoverage } from "@/lib/basketball/pilot";
import palettes from "@/lib/verifiedAthleticColorPalettes.json";

import { kyoSchools, type KyoSport } from "./shared";
export type KyoStory = { title: string; text: string; sources: { label: string; href: string }[]; href?: string; venue?: string };

const football: Partial<Record<string, KyoStory>> = {
  "kansas": { title: "A walk down Campanile Hill", text: "In 2015, Kansas Athletics introduced the Hawk Walk, inviting fans to line Campanile Hill as the football team made its way toward the stadium. A walk to the game became a chance for the team and community to meet. Check current game-day information for the latest arrangements.", sources: [{label:"Kansas Athletics: 2015 game-day announcement",href:"https://kuathletics.com/news/2024/5/8/kansas-athletics-announces-gameday-information-leading-up-to-saturdays-football-home-opener"}] },
  "delaware-state-university": { title: "A championship tradition in Dover", text: "Delaware State’s football notes published in 2019 record six conference titles, including four in the five seasons from 1985 through 1989. The Hornets also claimed the 2007 conference title. Those seasons are part of a proud football history that visiting teams can discover.", sources: [{label:"Delaware State Athletics: 2019 football game notes",href:"https://static.dsuhornets.com/custompages/pdf/2019dsufbnotesvs.howard_9.21.19_.pdf#page=6"}] },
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
    title: "The school behind the Hornets", text: expansion?.intro ?? "",
    sources: (expansion?.sources ?? []).slice(0,2).map(s => ({ label:s.label, href:s.url })),
  };
  let featured: KyoStory | undefined;
  if (sport === "football") featured = football[slug];
  else if ((sport === "men" || sport === "women") && hasBasketballCoverage(slug)) {
    const article = pilotArticles.find(a => a.school === slug && a.team === sport);
    const experience = pilotExperiences.find(e => e.school === slug && e.sports.includes(sport));
    if (article) featured = { title: article.title, text: article.deck + " " + article.body[0], href: "/schools/" + slug + "/basketball/" + article.slug, sources: basketballSources(article.refs), venue: experience?.venue };
  }
  return { school, core, featured, colors: (palette?.primary ?? expansion?.colors ?? []).filter((c): c is typeof c & {hex:string} => Boolean(c.hex)), sport, profileHref: "/schools/" + slug };
}

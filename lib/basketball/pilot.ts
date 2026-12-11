import athleticsColors from "@/lib/verifiedAthleticColorPalettes.json";
import initial from "./stories.json";
import expanded from "./expanded-stories.json";
import accGroupOne from "./acc-group-one-stories.json";
import accGroupTwo from "./acc-group-two-stories.json";
import { accGroupOneLineup, accGroupTwoLineup, basketballLineup } from "./lineup";
import { teamLabels, type BasketballTeam } from "./sports";

export const basketballFixtureEnabled = () =>
  process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" || process.env.CTG_PREVIEW_FIXTURES === "1";

const accGroupOneEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_ACC_GROUP_ONE === "1";
const accGroupTwoEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_ACC_GROUP_TWO === "1";
const activeLineup = {
  ...basketballLineup,
  ...(accGroupOneEnabled ? accGroupOneLineup : {}),
  ...(accGroupTwoEnabled ? accGroupTwoLineup : {}),
};

const data = {
  sources: { ...initial.sources, ...expanded.sources, ...accGroupOne.sources, ...accGroupTwo.sources },
  articles: { ...initial.articles, ...expanded.articles, ...(accGroupOneEnabled ? accGroupOne.articles : {}), ...(accGroupTwoEnabled ? accGroupTwo.articles : {}) },
  experiences: [...initial.experiences, ...expanded.experiences, ...(accGroupOneEnabled ? accGroupOne.experiences : []), ...(accGroupTwoEnabled ? accGroupTwo.experiences : [])],
};

export const basketballPreviewEnabled = () =>
  basketballFixtureEnabled() || process.env.CTG_BASKETBALL_PILOT === "1";

export function basketballLaunchFeatureVisible(now: Date) {
  if (basketballFixtureEnabled()) return true;
  const end = Date.parse(process.env.CTG_BASKETBALL_LAUNCH_FEATURE_UNTIL ?? "");
  return basketballPreviewEnabled() && Number.isFinite(end) && now.getTime() < end;
}

export const basketballSchools: Record<string, { label: string; name: string; color: string }> =
  Object.fromEntries(Object.entries(activeLineup).map(([slug, school]) => [
    slug, { ...school, color: athleticsColors[slug as keyof typeof athleticsColors].primary[0].hex },
  ]));

export const basketballTeams = ["men", "women"] as const;
export const pilotExperiences = data.experiences.map((story) => ({
  ...story,
  sports: story.sports as BasketballTeam[],
}));
export const pilotArticles = Object.entries(data.articles).map(([slug, story]) => ({
  ...story,
  slug,
  team: story.sports[0] as BasketballTeam,
}));

export function hasBasketballCoverage(slug: string) {
  return basketballPreviewEnabled() && Object.hasOwn(basketballSchools, slug);
}

export function basketballLabels(sports: readonly BasketballTeam[]) {
  return sports.map((sport) => teamLabels[sport]).join(" · ");
}

export function basketballSources(keys: readonly string[]) {
  return keys.map((key) => {
    const [label, href] = data.sources[key as keyof typeof data.sources];
    return { label, href };
  });
}

import stories from "./schoolNameStories.json";
import { teamNames } from "./basketball/team-names";

export function nameStory(slug: string) {
  return Object.hasOwn(stories, slug) ? stories[slug as keyof typeof stories] : undefined;
}

export function nameFacts(slug: string, nickname?: string | null) {
  const story = nameStory(slug);
  if (story) return story.facts;
  const facts = nickname?.trim() ? [{ label: "Athletic nickname", value: nickname.trim() }] : [];
  const sports = teamNames[slug];
  for (const team of ["men", "women"] as const) {
    const value = sports?.[team]?.name;
    if (value && value !== nickname) {
      facts.push({ label: team === "men" ? "Men’s basketball" : "Women’s basketball", value });
    }
  }
  return facts;
}

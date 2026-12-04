import entries from "./editorialFeatures.json";
import { getSchoolColorPresentation, isReviewedColorSelection } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";

export type SpotlightSchool = {
  slug: string; label: string; primary: string; secondary: string;
  primaryName: string; secondaryName: string; ink: string;
};
export type SpotlightFeature = {
  title: string; category: string; description: string; href: string;
  schools: SpotlightSchool[];
};

/** Server-generated palette data; no invented or fallback school colors. */
export function getDailySpotlightFeatures(): SpotlightFeature[] {
  return entries.map((entry) => ({
    title: entry.title,
    category: entry.category,
    description: entry.description,
    href: entry.href,
    schools: entry.schools.map(({ slug, label }) => {
      const profile = getSchoolColorPresentation(slug, {}).profile;
      if (!isReviewedColorSelection(profile) || !profile.first.hex || !profile.second.hex) {
        throw new Error(`Missing reviewed primary or secondary editorial color for ${slug}`);
      }
      return {
        slug, label,
        primary: profile.first.hex, secondary: profile.second.hex,
        primaryName: profile.first.name, secondaryName: profile.second.name,
        ink: readableTextOn(profile.first.hex),
      };
    }),
  }));
}

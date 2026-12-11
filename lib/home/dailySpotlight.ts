import { getSupabase } from "@/lib/supabase";
import { byuExperiencePilots } from "@/lib/experiences/byuPilots";
import { featuredPhoto } from "@/lib/experiences/featuredPhoto";
import { experiencePhotoCovers } from "@/lib/experiences/experiencePhotoCovers";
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
  cover?: { src: string; thumb: string; alt: string };
};

/** Server-generated palette data; no invented or fallback school colors. */
export async function getDailySpotlightFeatures(): Promise<SpotlightFeature[]> {
  const supabase = getSupabase();
  const experienceSlug = (href: string) => href.startsWith("/experiences/") ? href.slice("/experiences/".length) : "";
  const databaseSlugs = entries.map(({ href }) => experienceSlug(href))
    .filter((slug) => slug && !byuExperiencePilots[slug]);
  const { data: experiences } = databaseSlugs.length
    ? await supabase.from("experiences").select("experience_id, experience_slug").in("experience_slug", databaseSlugs)
    : { data: [] };
  const ids = (experiences ?? []).map((experience) => experience.experience_id);
  const { data: photos } = ids.length
    ? await supabase.from("experience_photos")
      .select("experience_id, photo_url, caption, featured_flag, sort_order").in("experience_id", ids)
    : { data: [] };
  const covers = experiencePhotoCovers(photos);

  function coverFor(href: string, title: string) {
    const slug = experienceSlug(href);
    const pilot = byuExperiencePilots[slug];
    if (pilot) {
      const cover = featuredPhoto(pilot.photos, pilot.featuredPhotoId);
      return cover && { src: cover.src, thumb: cover.thumb, alt: cover.alt };
    }
    const id = experiences?.find((experience) => experience.experience_slug === slug)?.experience_id;
    const src = id == null ? undefined : covers[String(id)];
    if (!src) return undefined;
    const alt = photos?.find((photo) => photo.experience_id === id && photo.photo_url === src)?.caption;
    return { src, thumb: src, alt: alt || `Photograph of ${title}` };
  }

  return entries.map((entry) => ({
    title: entry.title,
    category: entry.category,
    description: entry.description,
    href: entry.href,
    cover: coverFor(entry.href, entry.title),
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

/** Balance both basketball teams and reserve seasonal lead slots for football. */
export function withBasketballRotation(
  features: SpotlightFeature[],
  basketball: readonly { team: "men" | "women"; feature: SpotlightFeature }[],
  dayIndex: number,
  month: number,
) {
  if (!features.length || !basketball.length) return { features, dayIndex };
  const basketballDaysPerWeek = month <= 4 ? 5 : month <= 6 ? 0 : 2;
  const weekday = dayIndex % 7;
  const basketballLeads = basketballDaysPerWeek === 0 ? dayIndex % 2 === 0 : weekday < basketballDaysPerWeek;
  const basketballIndex = basketballDaysPerWeek === 0
    ? Math.floor(dayIndex / 2)
    : Math.floor(dayIndex / 7) * basketballDaysPerWeek + Math.min(weekday, basketballDaysPerWeek - 1);
  const men = basketball.filter(({ team }) => team === "men");
  const women = basketball.filter(({ team }) => team === "women");
  const rotation = Array.from({ length: Math.max(men.length, women.length) }, (_, index) =>
    [men[index % men.length]?.feature, women[index % women.length]?.feature]
  ).flat().filter((feature) => feature !== undefined);
  if (!rotation.length) return { features, dayIndex };
  const basketballLead = rotation[basketballIndex % rotation.length];
  const football = features.filter(({ category }) => category === "Great rivalries");
  const footballPool = football.length ? football : features;
  const footballLead = footballPool[dayIndex % footballPool.length];
  const lead = basketballLeads ? basketballLead : footballLead;
  return { features: [lead, ...[...rotation, ...features].filter(({ href }) => href !== lead.href)], dayIndex: 0 };
}

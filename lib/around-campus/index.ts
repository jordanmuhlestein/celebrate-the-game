import entries from "./entries.json";
import type { ExperiencePhoto } from "@/lib/experiences/byuPilots";

export type CampusPlace = (typeof entries)[number] & { photos?: ExperiencePhoto[] };

export const campusPlaces: readonly CampusPlace[] = entries;

export function campusPlaceHref(place: CampusPlace) {
  return `/around-campus/${place.schoolSlug}/${place.slug}`;
}

import entries from "./entries.json";
import georgiaSchools from "./georgia-schools.json";
import kentuckySchools from "./kentucky-schools.json";
import type { ExperiencePhoto } from "@/lib/experiences/byuPilots";

export type CampusPlace = (typeof entries)[number] & { photos?: ExperiencePhoto[] };

export const campusPlaces: readonly CampusPlace[] = [...entries, ...georgiaSchools, ...kentuckySchools];

export function campusPlaceHref(place: CampusPlace) {
  return `/around-campus/${place.schoolSlug}/${place.slug}`;
}

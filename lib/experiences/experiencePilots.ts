import { byuExperiencePilots, type EditorialExperience } from "./byuPilots";
import { southCarolinaExperiencePilots } from "./southCarolinaPilots";
import { tennesseeExperiencePilots } from "./tennesseePilots";
import { texasExperiencePilots } from "./texasPilots";
import { vanderbiltExperiencePilots } from "./vanderbiltPilots";

export function getExperiencePilot(
  schoolSlug: string | null | undefined,
  experienceSlug: string,
  fixtureMode = process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1",
): EditorialExperience | undefined {
  if (schoolSlug === "brigham-young") return byuExperiencePilots[experienceSlug];
  if (fixtureMode && schoolSlug === "south-carolina") {
    return southCarolinaExperiencePilots[experienceSlug];
  }
  if (fixtureMode && schoolSlug === "tennessee") {
    return tennesseeExperiencePilots[experienceSlug];
  }
  if (fixtureMode && schoolSlug === "texas") {
    return texasExperiencePilots[experienceSlug];
  }
  if (fixtureMode && schoolSlug === "vanderbilt") {
    return vanderbiltExperiencePilots[experienceSlug];
  }
  return undefined;
}

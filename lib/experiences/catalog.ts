import { returningBasketballExperiences, returningFootball } from "@/lib/basketball/lineup";
import { footballPilots } from "@/lib/basketball/football";
import { basketballLabels, basketballPreviewEnabled, basketballSchools, pilotExperiences } from "@/lib/basketball/pilot";
import type { BasketballTeam, SportFilter } from "@/lib/basketball/sports";
import { fixtureTables } from "@/lib/preview/fixtures";
import type { StoredSchoolColors } from "@/lib/schoolColorPresentation";

type RelatedSchool = StoredSchoolColors & { SchoolName?: string | null; SchoolSlug?: string | null };
type Experience = { slug: string; name: string; description: string; school: string; schoolSlug: string; kind: string; colors: StoredSchoolColors; sports?: readonly (BasketballTeam | "football")[] };
function relatedSchool(value: RelatedSchool | RelatedSchool[] | null | undefined): RelatedSchool | null {
  return Array.isArray(value) ? value[0] ?? null : value ?? null;
}
function withPilotExperiences(experiences: Experience[]): Experience[] {
  if (!basketballPreviewEnabled()) return experiences;
  const football = Object.entries(footballPilots).map(([schoolSlug, { experience }]) => ({
    slug: experience.id, name: experience.title, description: experience.deck, kind: "Football",
    school: basketballSchools[schoolSlug].name, schoolSlug,
    colors: { PrimaryColor: basketballSchools[schoolSlug].color, SecondaryColor: "#FFFFFF" },
    sports: ["football" as const],
  }));
  const basketball = pilotExperiences.map((item) => ({
    slug: item.id, name: item.title, description: item.deck, kind: basketballLabels(item.sports),
    school: basketballSchools[item.school].name, schoolSlug: item.school,
    colors: { PrimaryColor: basketballSchools[item.school].color, SecondaryColor: "#FFFFFF" },
    sports: item.sports,
  }));
  const pilot = [...football, ...basketball];
  const pilotSlugs = new Set(pilot.map(({ slug }) => slug));
  return [...experiences.filter(({ slug }) => !pilotSlugs.has(slug)), ...pilot];
}

export async function getExperiences(): Promise<Experience[]> {
  if (process.env.CTG_PREVIEW_FIXTURES === "1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    const fixtures = fixtureTables.experiences.map((item) => {
      const school = relatedSchool(item.schools);
      const basketball = returningBasketballExperiences[item.experience_slug];
      const sports: Experience["sports"] = [
        ...(item.sport_scope === "Football" ? ["football" as const] : []),
        ...(basketball?.school === school?.SchoolSlug ? basketball?.sports ?? [] : []),
      ];
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        kind: item.experience_type ?? "",
        sports: sports.length ? sports : undefined,
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    });
    return withPilotExperiences(fixtures);
  }
  try {
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("experiences")
      .select("experience_slug,experience_name,short_description,experience_type,schools(SchoolName,SchoolSlug,PrimaryColor,SecondaryColor,SchoolColors)")
      .order("experience_name");
    if (error) throw error;
    return withPilotExperiences((data ?? []).filter((item) => item.experience_slug).map((item) => {
      const school = relatedSchool(item.schools as unknown as RelatedSchool | RelatedSchool[] | null);
      const tags = basketballPreviewEnabled() && returningBasketballExperiences[item.experience_slug];
      const football = basketballPreviewEnabled() && school?.SchoolSlug
        ? returningFootball[school.SchoolSlug]
        : undefined;
      const sports: Experience["sports"] = [
        ...(tags && tags.school === school?.SchoolSlug ? tags.sports : []),
        ...(football && [football.feature, football.experience].includes(item.experience_slug) ? ["football" as const] : []),
      ];
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        kind: item.experience_type ?? "",
        sports: sports.length ? sports : undefined,
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    }));
  } catch (error) {
    console.error("Unable to load experiences", error);
    return [];
  }
}


export function experiencesForSport(experiences: Experience[], sport: SportFilter) {
  if (sport === "all") return experiences;
  return experiences.filter((experience) => sport === "football"
    ? experience.sports?.includes("football") || (!experience.sports && /football|tailgat/i.test(`${experience.kind} ${experience.description}`))
    : experience.sports?.includes(sport));
}

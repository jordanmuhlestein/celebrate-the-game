import roster from "./roster.json";
import profiles from "./profiles.json";
import type { DirectorySchool, FootballClassification } from "../schoolDirectory";

type Profile = {
  nickname: string;
  city: string;
  state: string;
  foundingYear: number;
  universityType: string;
  enrollment: number;
  enrollmentPeriod: string;
  motto?: string;
  footballConference?: { slug: string; name: string };
  intro: string;
  colors: { name: string; hex?: string; approximate?: boolean }[];
  sources: { label: string; url: string }[];
};

const research: Partial<Record<string, Profile>> = profiles;

export function getExpansionSchools() {
  if (process.env.CTG_PREVIEW_FIXTURES !== "1" || process.env.VERCEL_ENV === "production") return [];

  return roster.map((school) => ({
    ...school,
    football: school.football as FootballClassification,
    profile: research[school.slug],
  }));
}

export function expansionDirectorySchool(school: ReturnType<typeof getExpansionSchools>[number]): DirectorySchool {
  const { profile } = school;
  return {
    SchoolID: -100000 - school.id,
    SchoolSlug: school.slug,
    SchoolName: school.name,
    Nickname: profile?.nickname ?? null,
    City: profile?.city ?? null,
    State: profile?.state ?? null,
    FoundingYear: profile?.foundingYear ?? null,
    PrimaryColor: profile?.colors[0]?.hex ?? null,
    SecondaryColor: profile?.colors[1]?.hex ?? null,
    footballClassification: school.football,
    conferences: {
      ConferenceAbbreviation: school.conferenceName,
      ConferenceName: school.conferenceName,
      ConferencePrimaryColor: "#234448",
      ConferenceSecondaryColor: "#D5A14A",
    },
  };
}

export function getExpansionConferences() {
  const groups = new Map<string, {
    name: string;
    schools: ReturnType<typeof getExpansionSchools>;
    footballAffiliates: ReturnType<typeof getExpansionSchools>;
  }>();
  const schools = getExpansionSchools();
  for (const school of schools) {
    const group = groups.get(school.conference);
    if (group) group.schools.push(school);
    else groups.set(school.conference, { name: school.conferenceName, schools: [school], footballAffiliates: [] });
  }
  for (const school of schools) {
    const football = school.profile?.footballConference;
    if (!football || football.slug === school.conference) continue;
    const group = groups.get(football.slug);
    if (group) group.footballAffiliates.push(school);
    else groups.set(football.slug, { name: football.name, schools: [], footballAffiliates: [school] });
  }
  return groups;
}

/** Pure, reusable directory logic. No database or browser access. */
export type SchoolConference = {
  ConferenceAbbreviation: string;
  ConferenceName: string;
  ConferencePrimaryColor: string;
  ConferenceSecondaryColor: string;
};

export type FootballClassification = "fbs" | "fcs" | "none";

export type DirectorySchool = {
  footballClassification?: FootballClassification;
  SchoolID: number;
  SchoolName: string;
  Nickname: string | null;
  City: string | null;
  State: string | null;
  FoundingYear: number | null;
  SchoolSlug: string;
  PrimaryColor: string | null;
  SecondaryColor: string | null;
  SchoolColors?: string | null;
  // A foreign-key join may be returned as one object, while other joins are arrays.
  conferences?: SchoolConference | SchoolConference[] | null;
  school_aliases?: { alias: string; alias_type: string }[];
};

export function getSchoolConferences(school: DirectorySchool): SchoolConference[] {
  const value = school.conferences;
  return Array.isArray(value) ? value : value ? [value] : [];
}

export function getSchoolInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => !["of", "the", "at", "and"].includes(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

export function getConferenceOptions(schools: DirectorySchool[]): [string, string][] {
  const byAbbreviation = new Map<string, string>();
  for (const school of schools) {
    for (const conference of getSchoolConferences(school)) {
      if (conference.ConferenceAbbreviation) {
        byAbbreviation.set(
          conference.ConferenceAbbreviation,
          conference.ConferenceName || conference.ConferenceAbbreviation,
        );
      }
    }
  }
  return [...byAbbreviation].sort((a, b) => a[0].localeCompare(b[0]));
}

export function filterDirectorySchools(
  schools: DirectorySchool[],
  search: string,
  conferenceFilter: string,
  footballFilter: FootballClassification | "" = "",
): DirectorySchool[] {
  const term = search.trim().toLocaleLowerCase();
  return schools.filter((school) => {
    if (footballFilter && school.footballClassification !== footballFilter) return false;
    const conferences = getSchoolConferences(school);
    if (conferenceFilter && !conferences.some((conference) => conference.ConferenceAbbreviation === conferenceFilter)) {
      return false;
    }
    if (!term) return true;
    return [
      school.SchoolName,
      school.Nickname,
      school.City,
      school.State,
      ...conferences.flatMap((conference) => [conference.ConferenceAbbreviation, conference.ConferenceName]),
      ...(school.school_aliases ?? []).map((alias) => alias.alias),
    ].some((value) => value?.toLocaleLowerCase().includes(term));
  });
}

import type { DirectorySchool, SchoolConference } from "../schoolDirectory";

// Only schools with a different football and basketball home need two labels.
// Use the same keys as the directory's database and expansion conference options.
function league(slug: string, name: string, abbreviation = name) {
  return { slug, name, abbreviation };
}
const independent = league("independents", "FBS Independents", "IND");
const american = league("aac", "American Conference", "AAC");
const mountainWest = league("mountain-west", "Mountain West Conference", "MWC");
const patriot = league("patriot-league", "Patriot League");
type League = ReturnType<typeof league>;
export const splitMemberships: Partial<Record<string, {football: League; basketball: League}>> = {
  "northern-illinois": {football: mountainWest, basketball: league("horizon-league", "Horizon League")},
  "sacramento-state": {football: league("mac", "Mid-American Conference", "MAC"), basketball: league("big-west", "Big West Conference")},
  "north-dakota-state": {football: mountainWest, basketball: league("summit-league", "The Summit League")},
  "notre-dame": {football: independent, basketball: league("acc", "Atlantic Coast Conference", "ACC")},
  uconn: {football: independent, basketball: league("big-east", "BIG EAST Conference")},
  army: {football: american, basketball: patriot},
  navy: {football: american, basketball: patriot},
};

export function directoryMemberships(school: DirectorySchool, basketballOnly: boolean): DirectorySchool {
  const split = splitMemberships[school.SchoolSlug];
  if (!split) {
    // The expansion roster uses full names for two leagues also present in the FBS feed.
    const current = school.conferences;
    if (!current || Array.isArray(current)) return school;
    const shared = [american, mountainWest].find(league => league.name === current.ConferenceName ||
      league.abbreviation === current.ConferenceAbbreviation);
    if (!shared) return school;
    return {...school, conferences: {...current, ConferenceName: shared.name, ConferenceAbbreviation: shared.abbreviation}};
  }
  const affiliations = basketballOnly ? [split.basketball] : [split.football, split.basketball];
  const conferences: SchoolConference[] = affiliations.map(league => ({
    ConferenceAbbreviation: league.abbreviation,
    ConferenceName: league.name,
    ConferencePrimaryColor: "#234448",
    ConferenceSecondaryColor: "#D5A14A",
  }));
  return {...school, conferences};
}

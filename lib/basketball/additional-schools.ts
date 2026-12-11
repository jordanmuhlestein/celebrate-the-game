import { hasBasketballCoverage } from "./pilot";

const gonzaga = {
  SchoolID: -1,
  SchoolSlug: "gonzaga",
  SchoolName: "Gonzaga University",
  Nickname: "Bulldogs",
  City: "Spokane",
  State: "WA",
  FoundingYear: null,
  PrimaryColor: null,
  SecondaryColor: null,
  SchoolColors: null,
  Enrollment: null,
  UniversityType: null,
  Motto: null,
  CampusLandmarks: null,
  OffCampusLandmarks: null,
  SchoolWideTraditions: null,
  SchoolHistory: null,
  NotesForVisitingFans: null,
  conferences: {
    ConferenceSlug: "pac-12",
    ConferenceAbbreviation: "Pac-12",
    ConferenceName: "Pac-12 Conference",
    ConferencePrimaryColor: "#000000",
    ConferenceSecondaryColor: "#FFFFFF",
  },
  school_aliases: [{ alias: "Zags", alias_type: "common" }],
};

export function getAdditionalBasketballSchool(slug: string) {
  return slug === gonzaga.SchoolSlug && hasBasketballCoverage(slug) ? gonzaga : undefined;
}

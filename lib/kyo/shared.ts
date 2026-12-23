export const kyoSchools = [
  { slug: "arizona", name: "Arizona", nickname: "Wildcats", location: "Tucson, Arizona", founded: 1885 },
  { slug: "brigham-young", name: "BYU", nickname: "Cougars", location: "Provo, Utah", founded: 1875 },
  { slug: "delaware-state-university", name: "Delaware State", nickname: "Hornets", location: "Dover, Delaware", founded: 1891 },
  { slug: "kansas", name: "Kansas", nickname: "Jayhawks", location: "Lawrence, Kansas", founded: 1865 },
  { slug: "ohio-state", name: "Ohio State", nickname: "Buckeyes", location: "Columbus, Ohio", founded: 1870 },
  { slug: "south-carolina", name: "South Carolina", nickname: "Gamecocks", location: "Columbia, South Carolina", founded: 1801 },
] as const;

export const kyoSports = [["all", "School culture"], ["football", "Football"], ["men", "Men’s basketball"], ["women", "Women’s basketball"], ["swim", "Swimming & diving"]] as const;
export type KyoSport = typeof kyoSports[number][0];
const swimmingSchools = new Set(["arizona", "brigham-young", "kansas"]);
export const hasSwimmingGuide = (slug: string) => swimmingSchools.has(slug);
export function sportsForSchool(slug: string) {
  return kyoSports.filter(([key]) => !slug || key === "all" || (key === "swim" ? hasSwimmingGuide(slug) : slug !== "arizona"));
}
export const readKyoSport = (value: unknown, slug = ""): KyoSport => sportsForSchool(slug).some(([key]) => key === value) ? value as KyoSport : "all";
export const isKyoSchool = (slug: string) => kyoSchools.some(school => school.slug === slug);
export function kyoHref(slug: string, sport: KyoSport = "all", family = false) {
  const params = new URLSearchParams();
  if (sport !== "all") params.set("sport", sport);
  if (family) params.set("view", "family");
  return "/know-your-opponent/" + slug + (params.size ? "?" + params : "");
}

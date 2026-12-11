export const sportChoices = [
  ["all", "All"],
  ["football", "Football"],
  ["men", "Men’s Basketball"],
  ["women", "Women’s Basketball"],
] as const;

export type SportFilter = (typeof sportChoices)[number][0];
export type BasketballTeam = "men" | "women";

export const basketballRivalryId = "duke-unc";

export const teamLabels = { men: "Men’s Basketball", women: "Women’s Basketball" } as const;

export function readSport(value: unknown): SportFilter {
  return value === "football" || value === "men" || value === "women" ? value : "all";
}

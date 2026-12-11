import type { BasketballTeam } from "./sports";

export const basketballLineup = {
  duke: { label: "Duke", name: "Duke University" },
  "north-carolina": { label: "North Carolina", name: "University of North Carolina" },
  "brigham-young": { label: "BYU", name: "Brigham Young University" },
  utah: { label: "Utah", name: "University of Utah" },
  uconn: { label: "UConn", name: "University of Connecticut" },
  tennessee: { label: "Tennessee", name: "University of Tennessee, Knoxville" },
  "south-carolina": { label: "South Carolina", name: "University of South Carolina" },
  lsu: { label: "LSU", name: "Louisiana State University" },
  kansas: { label: "Kansas", name: "University of Kansas" },
  "kansas-state": { label: "Kansas State", name: "Kansas State University" },
};

type TeamRivalry = { id: string; name: string; teams: readonly BasketballTeam[] };
const holyWar = { id: "holy-war", name: "BYU–Utah rivalry", teams: ["men", "women"] } as const;
const sunflower = { id: "sunflower-showdown", name: "Sunflower Showdown", teams: ["men", "women"] } as const;
const huskiesLadyVols = { id: "tennessee-uconn-womens-basketball", name: "Tennessee–UConn rivalry", teams: ["women"] } as const;
export const teamRivalries: Partial<Record<string, TeamRivalry>> = {
  duke: { id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] },
  "north-carolina": { id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] },
  "brigham-young": holyWar,
  utah: holyWar,
  kansas: sunflower,
  "kansas-state": sunflower,
  tennessee: huskiesLadyVols,
  uconn: huskiesLadyVols,
};

export const returningBasketballExperiences: Record<string, { school: string; sports: readonly BasketballTeam[] }> = {
  roc: { school: "brigham-young", sports: ["men", "women"] },
  "marriott-center": { school: "brigham-young", sports: ["men", "women"] },
  "uconn-gampel-pavilion": { school: "uconn", sports: ["men", "women"] },
  "allen-fieldhouse": { school: "kansas", sports: ["men", "women"] },
  "rock-chalk-chant": { school: "kansas", sports: ["men", "women"] },
  "booth-family-hall-of-athletics": { school: "kansas", sports: ["men", "women"] },
  "kansas-state-bramlage-coliseum": { school: "kansas-state", sports: ["men", "women"] },
};

export const returningFootball: Record<string, { feature: string; experience: string; rivalry: string; title: string }> = {
  "brigham-young": { feature: "lavell-edwards-stadium", experience: "cougar-walk", rivalry: "holy-war", title: "BYU–Utah rivalry" },
  utah: { feature: "muss", experience: "ute-walk", rivalry: "holy-war", title: "BYU–Utah rivalry" },
  uconn: { feature: "uconn-husky-walk", experience: "uconn-jonathan-husky", rivalry: "uconn-umass", title: "UConn–UMass rivalry" },
  tennessee: { feature: "tennessee-vol-navy", experience: "tennessee-vol-walk", rivalry: "tennessee-vandy", title: "Tennessee–Vanderbilt rivalry" },
  "south-carolina": { feature: "south-carolina-sandstorm", experience: "south-carolina-gamecock-walk", rivalry: "palmetto-bowl", title: "Palmetto Bowl" },
  lsu: { feature: "lsu-tiger-stadium-death-valley", experience: "lsu-victory-hill", rivalry: "golden-boot-arkansas-lsu", title: "Battle for the Golden Boot" },
  kansas: { feature: "kansas-memorial-stadium", experience: "jayhawk-walk", rivalry: "sunflower-showdown", title: "Sunflower Showdown" },
  "kansas-state": { feature: "kansas-state-wabash-cannonball", experience: "kansas-state-wildcat-walk", rivalry: "sunflower-showdown", title: "Sunflower Showdown" },
};

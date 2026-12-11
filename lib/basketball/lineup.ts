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

export const accGroupOneLineup = {
  "boston-college": { label: "Boston College", name: "Boston College" },
  "cal": { label: "Cal", name: "University of California, Berkeley" },
  "clemson": { label: "Clemson", name: "Clemson University" },
  "florida-state": { label: "Florida State", name: "Florida State University" },
  "georgia-institute-of-technology": { label: "Georgia Tech", name: "Georgia Institute of Technology" },
  "louisville": { label: "Louisville", name: "University of Louisville" },
  "miami": { label: "Miami", name: "University of Miami" },
  "north-carolina-state": { label: "NC State", name: "North Carolina State University" },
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
  "boston-college": { feature: "boston-college-red-bandanna-game", experience: "boston-college-baldwin-the-eagle", rivalry: "boston-college-notre-dame", title: "Boston College–Notre Dame rivalry" },
  "cal": { feature: "cal-card-stunts", experience: "cal-oski", rivalry: "big-game", title: "The Big Game" },
  "clemson": { feature: "clemson-the-hill", experience: "clemson-howards-rock", rivalry: "palmetto-bowl", title: "Palmetto Bowl" },
  "florida-state": { feature: "florida-state-osceola-and-renegade", experience: "florida-state-sod-cemetery", rivalry: "fsu-miami", title: "Florida State–Miami rivalry" },
  "georgia-institute-of-technology": { feature: "georgia-tech-ramblin-wreck", experience: "georgia-tech-whistle", rivalry: "clean-old-fashioned-hate", title: "Clean, Old-Fashioned Hate" },
  "louisville": { feature: "louisville-card-march", experience: "louisville-johnny-unitas-statue", rivalry: "governors-cup-kentucky-louisville", title: "Governor’s Cup" },
  "miami": { feature: "miami-run-through-the-smoke", experience: "miami-hurricane-walk", rivalry: "fsu-miami", title: "Florida State–Miami rivalry" },
  "north-carolina-state": { feature: "north-carolina-state-walk-of-champions", experience: "north-carolina-state-mr-and-ms-wuf", rivalry: "unc-nc-state", title: "Carolina–NC State rivalry" },
};

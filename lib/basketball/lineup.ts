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

export const accGroupTwoLineup = {
  "notre-dame": { label: "Notre Dame", name: "University of Notre Dame" },
  "pittsburgh": { label: "Pitt", name: "University of Pittsburgh" },
  "smu": { label: "SMU", name: "Southern Methodist University" },
  "stanford": { label: "Stanford", name: "Stanford University" },
  "syracuse": { label: "Syracuse", name: "Syracuse University" },
  "virginia": { label: "Virginia", name: "University of Virginia" },
  "virginia-tech": { label: "Virginia Tech", name: "Virginia Tech" },
  "wake-forest": { label: "Wake Forest", name: "Wake Forest University" },
};

type TeamRivalry = { id: string; name: string; teams: readonly BasketballTeam[]; schools?: readonly string[]; standalone?: boolean };
const holyWar = { id: "holy-war", name: "BYU–Utah rivalry", teams: ["men", "women"] } as const;
const sunflower = { id: "sunflower-showdown", name: "Sunflower Showdown", teams: ["men", "women"] } as const;
const huskiesLadyVols = { id: "tennessee-uconn-womens-basketball", name: "Tennessee–UConn rivalry", teams: ["women"] } as const;
const bay = { id: "big-game", name: "Cal–Stanford rivalry", teams: ["men", "women"], schools: ["cal", "stanford"] } as const;
const commonwealth = { id: "commonwealth-cup", name: "Commonwealth Clash", teams: ["men", "women"], schools: ["virginia", "virginia-tech"] } as const;
const barnBurner = { id: "old-oaken-bucket", name: "Barn Burner Trophy", teams: ["women"], schools: ["indiana", "purdue"] } as const;
const illinoisNorthwestern = { id: "land-of-lincoln", name: "Illinois–Northwestern rivalry", teams: ["men", "women"], schools: ["illinois", "northwestern"] } as const;
const michiganMichiganState = { id: "paul-bunyan", name: "Michigan–Michigan State rivalry", teams: ["men", "women"], schools: ["michigan", "michigan-state"] } as const;
const borderBattle = { id: "paul-bunyans-axe", name: "Border Battle", teams: ["men", "women"], schools: ["minnesota", "wisconsin"] } as const;
const michiganOhioState = { id: "michigan-ohio-state", name: "Michigan–Ohio State rivalry", teams: ["men", "women"], schools: ["michigan", "ohio-state"] } as const;
const oregonOregonState = { id: "oregon-state-rivalry", name: "Oregon–Oregon State rivalry", teams: ["men", "women"], schools: ["oregon", "oregon-state"] } as const;
const washingtonWashingtonState = { id: "apple-cup", name: "Washington–Washington State rivalry", teams: ["men", "women"], schools: ["washington", "washington-state"] } as const;
const losAngeles = { id: "victory-bell-usc-ucla", name: "USC–UCLA rivalry", teams: ["men", "women"], schools: ["usc", "ucla"] } as const;
const alabamaAuburn = { id: "iron-bowl", name: "Alabama–Auburn rivalry", teams: ["men"], schools: ["alabama", "auburn"] } as const;
const kentuckyLouisville = { id: "governors-cup-kentucky-louisville", name: "Kentucky–Louisville rivalry", teams: ["men", "women"], schools: ["kentucky", "louisville"] } as const;
const vanderbiltTennessee = { id: "tennessee-vandy", name: "Tennessee–Vanderbilt rivalry", teams: ["men", "women"], schools: ["tennessee", "vanderbilt"] } as const;
const floridaGeorgia = { id: "florida-georgia", name: "Florida–Georgia rivalry", teams: ["men"], schools: ["florida", "georgia"] } as const;
const mississippiRivalry = { id: "golden-egg", name: "Mississippi State–Ole Miss rivalry", teams: ["men", "women"], schools: ["mississippi-state", "ole-miss"] } as const;
const borderShowdown = { id: "missouri-kansas", name: "Missouri–Kansas rivalry", teams: ["men", "women"], schools: ["missouri", "kansas"] } as const;
const redRiver = { id: "red-river-rivalry", name: "Red River Rivalry", teams: ["men", "women"], schools: ["oklahoma", "texas"] } as const;
const loneStar = { id: "lone-star-showdown", name: "Lone Star Showdown", teams: ["men", "women"], schools: ["texas", "texas-am"] } as const;
const arizonaArizonaState = { id: "territorial-cup", name: "Arizona–Arizona State rivalry", teams: ["men", "women"], schools: ["arizona", "arizona-state"] } as const;
const baylorTcu = { id: "baylor-tcu-basketball", name: "Baylor–TCU rivalry", teams: ["men", "women"], schools: ["baylor", "tcu"], standalone: true } as const;
const cyHawk = { id: "cy-hawk", name: "Cy-Hawk Series", teams: ["men", "women"], schools: ["iowa-state", "iowa"] } as const;
const bedlam = { id: "bedlam", name: "Bedlam", teams: ["men", "women"], schools: ["oklahoma-state", "oklahoma"] } as const;
const backyardBrawl = { id: "backyard-brawl", name: "Backyard Brawl", teams: ["men", "women"], schools: ["west-virginia", "pittsburgh"] } as const;
export const teamRivalries: Partial<Record<string, TeamRivalry | TeamRivalry[]>> = {
  tulane: { id: "battle-for-the-bell", name: "Tulane–Southern Miss rivalry", teams: ["men"] },
  memphis: { id: "battle-for-the-bones", name: "Memphis–UAB rivalry", teams: ["men"] },
  cincinnati: { id: "cincinnati-xavier-basketball", name: "Crosstown Shootout", teams: ["men", "women"], standalone: true },
  iowa: cyHawk,
  "iowa-state": cyHawk,
  "oklahoma-state": bedlam,
  "west-virginia": backyardBrawl,
  pittsburgh: backyardBrawl,
  baylor: baylorTcu,
  tcu: baylorTcu,
  uab: { id: "battle-for-the-bones", name: "Memphis–UAB rivalry", teams: ["men"], schools: ["memphis", "uab"] },
  rice: { id: "bayou-bucket", name: "Houston–Rice rivalry", teams: ["men", "women"], schools: ["houston", "rice"] },
  houston: [
    { id: "bayou-bucket", name: "Houston–Rice rivalry", teams: ["men"] },
    { id: "bayou-bucket", name: "Houston–Rice rivalry", teams: ["women"], schools: ["houston", "rice"] },
  ],
  arizona: arizonaArizonaState,
  "arizona-state": arizonaArizonaState,
  missouri: borderShowdown,
  oklahoma: [redRiver, bedlam],
  texas: [redRiver, loneStar],
  "texas-am": loneStar,
  florida: floridaGeorgia,
  georgia: floridaGeorgia,
  "mississippi-state": mississippiRivalry,
  "ole-miss": mississippiRivalry,
  alabama: alabamaAuburn,
  auburn: alabamaAuburn,
  kentucky: kentuckyLouisville,
  louisville: kentuckyLouisville,
  vanderbilt: vanderbiltTennessee,
  oregon: oregonOregonState,
  "oregon-state": oregonOregonState,
  washington: washingtonWashingtonState,
  "washington-state": washingtonWashingtonState,
  ucla: losAngeles,
  usc: losAngeles,
  "ohio-state": michiganOhioState,
  minnesota: borderBattle,
  wisconsin: borderBattle,
  michigan: [michiganMichiganState, michiganOhioState],
  "michigan-state": michiganMichiganState,
  illinois: illinoisNorthwestern,
  northwestern: illinoisNorthwestern,
  indiana: barnBurner,
  purdue: barnBurner,
  "san-diego-state": { id: "byu-sdsu-basketball", name: "BYU–San Diego State rivalry", teams: ["men"], standalone: true },
  cal: bay,
  stanford: bay,
  virginia: commonwealth,
  "virginia-tech": commonwealth,
  duke: { id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] },
  "north-carolina": { id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] },
  "brigham-young": holyWar,
  utah: holyWar,
  kansas: [sunflower, borderShowdown],
  "kansas-state": sunflower,
  tennessee: [huskiesLadyVols, vanderbiltTennessee],
  uconn: huskiesLadyVols,
};

export const returningBasketballExperiences: Record<string, { school: string; sports: readonly BasketballTeam[] }> = {
  "fifth-third-arena": { school: "cincinnati", sports: ["men", "women"] },
  "hilton-coliseum": { school: "iowa-state", sports: ["men", "women"] },
  "oklahoma-state-gallagher-iba-arena": { school: "oklahoma-state", sports: ["men", "women"] },
  "foster-pavilion": { school: "baylor", sports: ["men", "women"] },
  "tcu-schollmaier-arena": { school: "tcu", sports: ["men", "women"] },
  "texas-tech-united-supermarkets-arena": { school: "texas-tech", sports: ["men", "women"] },
  "houston-fertitta-center": { school: "houston", sports: ["men", "women"] },
  "arizona-mckale-center-zonazoo": { school: "arizona", sports: ["men", "women"] },
  "ucf-addition-financial-arena": { school: "ucf", sports: ["men", "women"] },
  "arkansas-bud-walton-arena": { school: "arkansas", sports: ["men", "women"] },
  "missouri-mizzou-arena": { school: "missouri", sports: ["men", "women"] },
  "auburn-neville-arena": { school: "auburn", sports: ["men", "women"] },
  "kentucky-rupp-arena-basketball": { school: "kentucky", sports: ["men"] },
  "kentucky-big-blue-madness": { school: "kentucky", sports: ["men", "women"] },
  "ucla-eight-clap": { school: "ucla", sports: ["men", "women"] },
  "maryland-flash-mob": { school: "maryland", sports: ["men"] },
  "maize-rage": { school: "michigan", sports: ["men"] },
  "indiana-candy-stripes": { school: "indiana", sports: ["men"] },
  "san-diego-state-the-show": { school: "san-diego-state", sports: ["men"] },
  "pittsburgh-oakland-zoo": { school: "pittsburgh", sports: ["men"] },
  roc: { school: "brigham-young", sports: ["men", "women"] },
  "marriott-center": { school: "brigham-young", sports: ["men", "women"] },
  "uconn-gampel-pavilion": { school: "uconn", sports: ["men", "women"] },
  "allen-fieldhouse": { school: "kansas", sports: ["men", "women"] },
  "rock-chalk-chant": { school: "kansas", sports: ["men", "women"] },
  "booth-family-hall-of-athletics": { school: "kansas", sports: ["men", "women"] },
  "kansas-state-bramlage-coliseum": { school: "kansas-state", sports: ["men", "women"] },
};

export const returningFootball: Record<string, { feature: string; experience?: string; rivalry?: string; title?: string }> = {
  uab: { feature: "uab-blazer-walk", experience: "uab-blazer-village", rivalry: "battle-for-the-bones", title: "Battle for the Bones" },
  rice: { feature: "rice-train-horn", rivalry: "bayou-bucket", title: "Bayou Bucket Classic" },
  tulsa: { feature: "tulsa-wave-the-flag", rivalry: "tulsa-okstate", title: "Tulsa–Oklahoma State rivalry" },
  tulane: { feature: "tulane-riptide", rivalry: "battle-for-the-bell", title: "Battle for the Bell" },
  memphis: { feature: "memphis-tiger-lane", rivalry: "battle-for-the-bones", title: "Battle for the Bones" },
  temple: { feature: "temple-cherry-and-white", rivalry: "temple-rutgers", title: "Temple–Rutgers rivalry" },
  cincinnati: { feature: "nippert-stadium", experience: "down-the-drive", rivalry: "victory-bell-cincinnati-miami", title: "Victory Bell" },
  "iowa-state": { feature: "jack-trice-stadium", experience: "spirit-walk", rivalry: "cy-hawk", title: "Cy-Hawk rivalry" },
  "oklahoma-state": { feature: "oklahoma-state-boone-pickens-stadium", experience: "oklahoma-state-the-walk", rivalry: "bedlam", title: "Bedlam" },
  "west-virginia": { feature: "wvu-mountaineer-mantrip", experience: "wvu-mountaineer-field-milan-puskar-stadium", rivalry: "backyard-brawl", title: "Backyard Brawl" },
  baylor: { feature: "baylor-line", experience: "mclane-stadium", rivalry: "baylor-texas-tech", title: "Baylor–Texas Tech rivalry" },
  tcu: { feature: "tcu-frog-walk", experience: "tcu-amon-g-carter-stadium", rivalry: "iron-skillet", title: "Iron Skillet" },
  "texas-tech": { feature: "texas-tech-masked-rider-tradition", experience: "texas-tech-raider-walk", rivalry: "baylor-texas-tech", title: "Baylor–Texas Tech rivalry" },
  houston: { feature: "houston-tdecu-stadium-cougar-walk", experience: "houston-cougar-red-friday", rivalry: "bayou-bucket", title: "Bayou Bucket Classic" },
  arizona: { feature: "arizona-arizona-stadium-bear-down", experience: "arizona-territorial-cup-rivalry", rivalry: "territorial-cup", title: "Territorial Cup" },
  "arizona-state": { feature: "sun-devil-walk", experience: "mountain-america-stadium", rivalry: "territorial-cup", title: "Territorial Cup" },
  colorado: { feature: "colorado-ralphie-run", experience: "colorado-folsom-field", rivalry: "colorado-nebraska", title: "Colorado–Nebraska rivalry" },
  ucf: { feature: "ucf-bounce-house", experience: "ucf-knight-walk-march-to-victory", rivalry: "i4-rivalry", title: "War on I-4" },
  arkansas: { feature: "arkansas-hog-walk", experience: "arkansas-donald-w-reynolds-razorback-stadium", rivalry: "golden-boot-arkansas-lsu", title: "Battle for the Golden Boot" },
  missouri: { feature: "missouri-tiger-walk", experience: "missouri-faurot-field-rock-m", rivalry: "missouri-kansas", title: "Missouri–Kansas rivalry" },
  oklahoma: { feature: "oklahoma-sooner-schooner", experience: "oklahoma-walk-of-champions", rivalry: "red-river-rivalry", title: "Red River Rivalry" },
  texas: { feature: "texas-bevo", experience: "texas-hook-em-horns", rivalry: "lone-star-showdown", title: "Lone Star Showdown" },
  "texas-am": { feature: "texas-am-kyle-field", experience: "texas-am-midnight-yell-practice", rivalry: "lone-star-showdown", title: "Lone Star Showdown" },
  florida: { feature: "florida-gator-walk", experience: "florida-the-swamp-ben-hill-griffin-stadium", rivalry: "florida-georgia", title: "Florida–Georgia rivalry" },
  georgia: { feature: "georgia-dawg-walk", experience: "georgia-sanford-stadium-between-the-hedges", rivalry: "florida-georgia", title: "Florida–Georgia rivalry" },
  "ole-miss": { feature: "olemiss-the-grove", experience: "olemiss-walk-of-champions", rivalry: "golden-egg", title: "Egg Bowl" },
  "mississippi-state": { feature: "msu-cowbell-tradition", experience: "msu-the-junction", rivalry: "golden-egg", title: "Egg Bowl" },
  alabama: { feature: "bryant-denny-stadium", experience: "rammer-jammer", rivalry: "iron-bowl", title: "Iron Bowl" },
  auburn: { feature: "auburn-tiger-walk", experience: "auburn-jordan-hare-stadium", rivalry: "iron-bowl", title: "Iron Bowl" },
  kentucky: { feature: "kentucky-wildcat-walk", experience: "kentucky-kroger-field", rivalry: "governors-cup-kentucky-louisville", title: "Governor’s Cup" },
  vanderbilt: { feature: "vanderbilt-star-walk", experience: "vanderbilt-anchor", rivalry: "tennessee-vandy", title: "Tennessee–Vanderbilt rivalry" },
  oregon: { feature: "oregon-motorcycle-entrance", experience: "oregon-shout", rivalry: "oregon-state-rivalry", title: "Oregon–Oregon State rivalry" },
  washington: { feature: "washington-sailgating", experience: "washington-the-wave", rivalry: "apple-cup", title: "Apple Cup" },
  ucla: { feature: "ucla-victory-bell", experience: "ucla-eight-clap", rivalry: "victory-bell-usc-ucla", title: "Victory Bell" },
  usc: { feature: "usc-traveler", experience: "usc-spirit-of-troy", rivalry: "victory-bell-usc-ucla", title: "Victory Bell" },
  "ohio-state": { feature: "skull-session", experience: "script-ohio", rivalry: "michigan-ohio-state", title: "The Game" },
  "penn-state": { feature: "penn-state-white-out", experience: "penn-state-blue-band-floating-lions", rivalry: "penn-state-syracuse", title: "Penn State–Syracuse rivalry" },
  maryland: { feature: "maryland-flag-unfurling", rivalry: "maryland-west-virginia", title: "Maryland–West Virginia rivalry" },
  rutgers: { feature: "rutgers-first-game", experience: "rutgers-scarlet-walk", rivalry: "temple-rutgers", title: "Temple–Rutgers rivalry" },
  iowa: { feature: "iowa-hawkeye-wave", experience: "iowa-swarm", rivalry: "cy-hawk", title: "Cy-Hawk rivalry" },
  minnesota: { feature: "minnesota-minnesota-rouser", rivalry: "paul-bunyans-axe", title: "Paul Bunyan’s Axe" },
  nebraska: { feature: "nebraska-tunnel-walk", experience: "nebraska-sea-of-red", rivalry: "heroes-game", title: "Heroes Game" },
  wisconsin: { feature: "wisconsin-jump-around", experience: "wisconsin-fifth-quarter", rivalry: "paul-bunyans-axe", title: "Paul Bunyan’s Axe" },
  michigan: { feature: "michigan-stadium", experience: "michigan-tunnel-entrance", rivalry: "paul-bunyan", title: "Paul Bunyan Trophy" },
  "michigan-state": { feature: "michigan-state-go-green-go-white", rivalry: "paul-bunyan", title: "Paul Bunyan Trophy" },
  illinois: { feature: "illinois-block-i", experience: "illinois-three-in-one", rivalry: "land-of-lincoln", title: "Land of Lincoln Trophy" },
  northwestern: { feature: "northwestern-walk-with-us", rivalry: "land-of-lincoln", title: "Land of Lincoln Trophy" },
  indiana: { feature: "indiana-heps-rock", experience: "indiana-the-walk", rivalry: "old-oaken-bucket", title: "Old Oaken Bucket" },
  purdue: { feature: "purdue-big-bass-drum", experience: "purdue-boilermaker-special", rivalry: "old-oaken-bucket", title: "Old Oaken Bucket" },
  "boise-state": { feature: "boise-state-the-blue", experience: "boise-state-bronco-walk", rivalry: "fresno-boise-milk-can", title: "Milk Can rivalry" },
  "colorado-state": { feature: "colorado-state-comatose-cannon", experience: "colorado-state-cam-the-ram", rivalry: "byu-colorado-state", title: "BYU–Colorado State rivalry" },
  "fresno-state": { feature: "fresno-state-red-tractor-entrance", experience: "fresno-state-victor-e-bulldog", rivalry: "fresno-boise-milk-can", title: "Milk Can rivalry" },
  "texas-state": { feature: "texas-state-victory-ball", experience: "texas-state-victory-star", rivalry: "i35-rivalry", title: "I-35 rivalry" },
  "oregon-state": { feature: "oregon-state-chainsaw-at-reser", experience: "oregon-state-miley-singalong", rivalry: "oregon-state-rivalry", title: "Oregon–Oregon State rivalry" },
  "washington-state": { feature: "washington-state-gameday-pullman", experience: "washington-state-ol-crimson", rivalry: "apple-cup", title: "Apple Cup" },
  "utah-state": { feature: "utah-state-scotsman", rivalry: "battle-of-the-brothers", title: "The Battle of the Brothers" },
  "san-diego-state": { feature: "san-diego-state-marching-aztecs" },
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
  "notre-dame": { feature: "notre-dame-trumpets-under-the-dome", experience: "notre-dame-player-walk", rivalry: "notre-dame-usc", title: "Notre Dame–USC rivalry" },
  "pittsburgh": { feature: "pittsburgh-victory-lights", rivalry: "backyard-brawl", title: "Backyard Brawl" },
  "smu": { feature: "smu-boulevarding", experience: "smu-peruna", rivalry: "iron-skillet", title: "Iron Skillet" },
  "stanford": { feature: "stanford-band-run", experience: "stanford-stanford-tree", rivalry: "big-game", title: "The Big Game" },
  "syracuse": { feature: "syracuse-dome-stomp", experience: "syracuse-otto-the-orange", rivalry: "penn-state-syracuse", title: "Penn State–Syracuse rivalry" },
  "virginia": { feature: "virginia-the-good-old-song", experience: "virginia-mounted-cavalier", rivalry: "commonwealth-cup", title: "Commonwealth Cup" },
  "virginia-tech": { feature: "virginia-tech-enter-sandman", experience: "virginia-tech-skipper-cannon", rivalry: "commonwealth-cup", title: "Commonwealth Cup" },
  "wake-forest": { feature: "wake-forest-rolling-the-quad", experience: "wake-forest-demon-deacon", rivalry: "wake-ncstate", title: "Wake Forest–NC State rivalry" },
};

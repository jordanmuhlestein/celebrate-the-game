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
const byuUtahState = { id: "old-wagon-wheel", name: "BYU–Utah State basketball", teams: ["men", "women"], schools: ["brigham-young", "utah-state"], standalone: true } as const;
const carolinaState = { id: "unc-nc-state", name: "North Carolina–NC State basketball", teams: ["men", "women"], schools: ["north-carolina", "north-carolina-state"], standalone: true } as const;
const byuSanDiegoState = { id: "byu-sdsu-basketball", name: "BYU–San Diego State rivalry", teams: ["men"], standalone: true } as const;
const delawareRouteOne = { id: "delaware-delaware-state-basketball", name: "Delaware–Delaware State rivalry", teams: ["men", "women"], standalone: true } as const;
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
const michiganMacTrophy: TeamRivalry = {
  id: "michigan-mac-basketball",
  name: "Michigan MAC Trophy",
  teams: ["men"],
  schools: ["central-michigan", "eastern-michigan", "western-michigan"],
  standalone: true,
};

export const teamRivalries: Partial<Record<string, TeamRivalry | TeamRivalry[]>> = {
  "university-of-arkansas-at-little-rock": { id: "arkansas-state-little-rock-basketball", name: "Arkansas State–Little Rock rivalry", teams: ["men", "women"], standalone: true },
  "canisius-university": { id: "buffalo-canisius-basketball", name: "Buffalo–Canisius rivalry", teams: ["men", "women"], standalone: true },
  "university-of-north-carolina-wilmington": { id: "east-carolina-uncw-basketball", name: "East Carolina–UNCW rivalry", teams: ["men"], standalone: true },
  "charleston-southern-university": { id: "coastal-carolina-charleston-southern-basketball", name: "Coastal Carolina–Charleston Southern rivalry", teams: ["women"], standalone: true },
  "radford-university": { id: "liberty-radford-basketball", name: "Liberty–Radford rivalry", teams: ["men", "women"], standalone: true },
  "winthrop-university": { id: "coastal-carolina-winthrop-basketball", name: "Coastal Carolina–Winthrop rivalry", teams: ["men"], standalone: true },
  "xavier-university": { id: "cincinnati-xavier-basketball", name: "Crosstown Shootout", teams: ["men", "women"], standalone: true },
  "uc-davis": { id: "sacstate-ucdavis", name: "Causeway rivalry", teams: ["men", "women"] },
  "davidson-college": { id: "battle-for-the-hornets-nest", name: "Battle for the Hornets’ Nest", teams: ["men"], standalone: true },
  "george-mason-university": { id: "james-madison-george-mason-basketball", name: "James Madison–George Mason rivalry", teams: ["men"], standalone: true },
  "university-of-rhode-island": { id: "umass-rhode-island-basketball", name: "UMass–Rhode Island rivalry", teams: ["men", "women"], standalone: true },
  "southern-illinois-university-at-carbondale": { id: "missouri-state-southern-illinois-basketball", name: "Missouri State–Southern Illinois rivalry", teams: ["men"], standalone: true },
  "university-of-illinois-chicago": { id: "niu-uic-mens-basketball", name: "Northern Illinois–UIC rivalry", teams: ["men"], standalone: true },
  "saint-mary-s-college-of-california": { id: "gonzaga-saint-marys-men", name: "Gonzaga–Saint Mary’s rivalry", teams: ["men"], standalone: true },
  "western-illinois-university": { id: "niu-western-illinois-womens-basketball", name: "Northern Illinois–Western Illinois rivalry", teams: ["women"], standalone: true },
  "appalachian-state": { id: "appstate-georgia-southern", name: "App State–Georgia Southern rivalry", teams: ["men"] },
  "georgia-southern": [
    { id: "appstate-georgia-southern", name: "App State–Georgia Southern rivalry", teams: ["men"], schools: ["appalachian-state"] },
    { id: "georgia-grown-bowl", name: "Georgia Southern–Georgia State rivalry", teams: ["men", "women"] },
  ],
  "georgia-state": { id: "georgia-grown-bowl", name: "Georgia Southern–Georgia State rivalry", teams: ["men", "women"], schools: ["georgia-southern"] },
  "central-michigan": [
    michiganMacTrophy,
    { id: "victory-cannon", name: "Central Michigan–Western Michigan rivalry", teams: ["women"] },
    { id: "emu-cmu", name: "Central Michigan–Eastern Michigan rivalry", teams: ["women"] },
  ],
  "eastern-michigan": [
    michiganMacTrophy,
    { id: "emu-cmu", name: "Central Michigan–Eastern Michigan rivalry", teams: ["women"] },
  ],
  "western-michigan": [
    michiganMacTrophy,
    { id: "victory-cannon", name: "Central Michigan–Western Michigan rivalry", teams: ["women"] },
  ],
  "ball-state": { id: "ball-state-miami-womens-basketball", name: "Ball State–Miami rivalry", teams: ["women"], standalone: true },
  hawaii: { id: "hawaii-hilo-basketball", name: "Hawai‘i–Hawai‘i Hilo rivalry", teams: ["men"], standalone: true },
  "san-jose-state-": { id: "valley-trophy-fresno-san-jose", name: "San José State–Fresno State rivalry", teams: ["men"], schools: ["fresno-state"] },
  "fresno-state": { id: "valley-trophy-fresno-san-jose", name: "San José State–Fresno State rivalry", teams: ["men"], schools: ["san-jose-state-"] },
  "northern-illinois": [
    { id: "niu-uic-mens-basketball", name: "Northern Illinois–UIC rivalry", teams: ["men"], standalone: true },
    { id: "niu-western-illinois-womens-basketball", name: "Northern Illinois–Western Illinois rivalry", teams: ["women"], standalone: true },
  ],
  "north-dakota-state": { id: "ndsu-sdsu", name: "North Dakota State–South Dakota State rivalry", teams: ["men", "women"] },
  "south-dakota-state-university": { id: "ndsu-sdsu", name: "North Dakota State–South Dakota State rivalry", teams: ["men", "women"] },
  "sacramento-state": { id: "sacstate-ucdavis", name: "Causeway rivalry", teams: ["men", "women"] },
  "nevada-reno": { id: "fremont-cannon", name: "Nevada–UNLV Silver State Series", teams: ["men", "women"], schools: ["nevada---las-vegas"] },
  "nevada---las-vegas": { id: "fremont-cannon", name: "Nevada–UNLV Silver State Series", teams: ["men", "women"], schools: ["nevada-reno"] },
  army: [
    { id: "army-navy", name: "Army–Navy rivalry", teams: ["men", "women"], schools: ["navy"] },
    { id: "air-force-army-womens-basketball", name: "Air Force–Army Silver Star", teams: ["women"], schools: ["air-force"], standalone: true },
  ],
  navy: [
    { id: "army-navy", name: "Army–Navy rivalry", teams: ["men", "women"], schools: ["army"] },
    { id: "air-force-navy-mens-basketball", name: "Air Force–Navy rivalry", teams: ["men"], schools: ["air-force"], standalone: true },
  ],
  "air-force": [
    { id: "air-force-army-womens-basketball", name: "Air Force–Army Silver Star", teams: ["women"], schools: ["army"], standalone: true },
    { id: "air-force-navy-mens-basketball", name: "Air Force–Navy rivalry", teams: ["men"], schools: ["navy"], standalone: true },
  ],
  wyoming: { id: "wyoming-colorado-state-basketball", name: "Border War", teams: ["men", "women"], schools: ["colorado-state"], standalone: true },
  "colorado-state": { id: "wyoming-colorado-state-basketball", name: "Border War", teams: ["men", "women"], schools: ["wyoming"], standalone: true },
  "new-mexico-state": [
    { id: "newmexico-nmsu", name: "New Mexico–New Mexico State rivalry", teams: ["men", "women"] },
    { id: "battle-i10", name: "Battle of I-10", teams: ["men", "women"] },
  ],
  "new-mexico": { id: "newmexico-nmsu", name: "New Mexico–New Mexico State rivalry", teams: ["men", "women"], schools: ["new-mexico-state"] },
  utep: { id: "battle-i10", name: "Battle of I-10", teams: ["men", "women"], schools: ["new-mexico-state"] },
  "sam-houston-state": { id: "sam-houston-sfa-basketball", name: "Sam Houston–Stephen F. Austin rivalry", teams: ["men", "women"], standalone: true },
  "stephen-f-austin-state-university": { id: "sam-houston-sfa-basketball", name: "Sam Houston–Stephen F. Austin rivalry", teams: ["men", "women"], standalone: true },
  "university-of-central-arkansas": { id: "arkansas-state-central-arkansas-basketball", name: "Arkansas State–Central Arkansas rivalry", teams: ["women"], standalone: true },
  "florida-international": { id: "shula-bowl", name: "FIU–Florida Atlantic rivalry", teams: ["men", "women"], schools: ["florida-atlantic"] },
  "florida-atlantic": { id: "shula-bowl", name: "FIU–Florida Atlantic rivalry", teams: ["men", "women"], schools: ["florida-international"] },
  liberty: { id: "liberty-radford-basketball", name: "Liberty–Radford rivalry", teams: ["men", "women"], standalone: true },
  "jacksonville-state": { id: "jaxstate-kennesaw", name: "Jax State–Kennesaw State rivalry", teams: ["men", "women"], schools: ["kennesaw-state"] },
  "kennesaw-state": { id: "jaxstate-kennesaw", name: "Jax State–Kennesaw State rivalry", teams: ["men", "women"], schools: ["jacksonville-state"] },
  delaware: delawareRouteOne,
  "delaware-state-university": delawareRouteOne,
  "missouri-state": [
    { id: "missouri-state-southern-illinois-basketball", name: "Missouri State–Southern Illinois rivalry", teams: ["men"], standalone: true },
    { id: "missouri-state-missouri-womens-basketball", name: "Missouri State–Missouri rivalry", teams: ["women"], standalone: true },
  ],
  "middle-tennessee-state": { id: "wku-mtsu", name: "Western Kentucky and Middle Tennessee", teams: ["men", "women"], schools: ["western-kentucky"] },
  "western-kentucky": { id: "wku-mtsu", name: "Western Kentucky and Middle Tennessee", teams: ["men", "women"], schools: ["middle-tennessee-state"] },
  "miami-(ohio)": [
    { id: "battle-of-the-bricks", name: "Battle of the Bricks", teams: ["men", "women"], schools: ["miami-(ohio)", "ohio"] },
    { id: "ball-state-miami-womens-basketball", name: "Ball State–Miami rivalry", teams: ["women"], schools: ["ball-state"], standalone: true },
  ],
  ohio: [
    { id: "battle-of-the-bricks", name: "Battle of the Bricks", teams: ["men", "women"], schools: ["miami-(ohio)", "ohio"] },
    { id: "marshall-ohio-basketball", name: "Marshall–Ohio rivalry", teams: ["men"], schools: ["marshall"], standalone: true },
  ],
  umass: { id: "umass-rhode-island-basketball", name: "UMass–Rhode Island rivalry", teams: ["men", "women"], standalone: true },
  buffalo: { id: "buffalo-canisius-basketball", name: "Buffalo–Canisius rivalry", teams: ["men", "women"], standalone: true },
  "bowling-green": { id: "battle-i75", name: "Battle of I-75", teams: ["men", "women"], schools: ["bowling-green", "toledo"] },
  toledo: { id: "battle-i75", name: "Battle of I-75", teams: ["men", "women"], schools: ["bowling-green", "toledo"] },
  akron: { id: "battle-wagon-wheel", name: "Akron–Kent State rivalry", teams: ["men", "women"], schools: ["akron", "kent-state"] },
  "kent-state": { id: "battle-wagon-wheel", name: "Akron–Kent State rivalry", teams: ["men", "women"], schools: ["akron", "kent-state"] },
  "south-alabama": { id: "battle-for-the-belt", name: "South Alabama–Troy rivalry", teams: ["men", "women"], schools: ["south-alabama", "troy"] },
  troy: { id: "battle-for-the-belt", name: "South Alabama–Troy rivalry", teams: ["men", "women"], schools: ["south-alabama", "troy"] },
  "southern-mississippi": [
    { id: "battle-for-the-bell", name: "Tulane–Southern Miss rivalry", teams: ["men"], schools: ["tulane"] },
    { id: "southern-miss-louisiana-basketball", name: "Southern Miss–Louisiana rivalry", teams: ["men"], schools: ["louisiana"], standalone: true },
    { id: "latech-southernmiss", name: "Louisiana Tech–Southern Miss rivalry", teams: ["women"], schools: ["louisiana-tech"] },
  ],
  louisiana: [
    { id: "southern-miss-louisiana-basketball", name: "Southern Miss–Louisiana rivalry", teams: ["men"], schools: ["southern-mississippi"], standalone: true },
    { id: "louisiana-louisiana-tech-basketball", name: "Louisiana–Louisiana Tech rivalry", teams: ["men", "women"], schools: ["louisiana", "louisiana-tech"], standalone: true },
    { id: "battle-on-the-bayou", name: "Louisiana–ULM rivalry", teams: ["men", "women"] },
  ],
  "louisiana-monroe": [
    { id: "battle-on-the-bayou", name: "Louisiana–ULM rivalry", teams: ["men", "women"], schools: ["louisiana"] },
    { id: "i-20-showdown", name: "I-20 Showdown", teams: ["men", "women"], schools: ["louisiana-tech", "louisiana-monroe"] },
  ],
  "louisiana-tech": [
    { id: "latech-southernmiss", name: "Louisiana Tech–Southern Miss rivalry", teams: ["women"], schools: ["southern-mississippi"] },
    { id: "louisiana-louisiana-tech-basketball", name: "Louisiana–Louisiana Tech rivalry", teams: ["men", "women"], schools: ["louisiana", "louisiana-tech"], standalone: true },
    { id: "i-20-showdown", name: "I-20 Showdown", teams: ["men", "women"], schools: ["louisiana-tech", "louisiana-monroe"] },
  ],
  "old-dominion": [
    { id: "odu-jmu", name: "Royal Rivalry", teams: ["men", "women"], schools: ["james-madison"] },
  ],
  "james-madison": [
    { id: "james-madison-george-mason-basketball", name: "James Madison–George Mason rivalry", teams: ["men"], standalone: true },
    { id: "odu-jmu", name: "Royal Rivalry", teams: ["women"] },
    { id: "odu-jmu", name: "Royal Rivalry", teams: ["men"], schools: ["old-dominion"] },
  ],
  marshall: { id: "marshall-ohio-basketball", name: "Marshall–Ohio rivalry", teams: ["men"], standalone: true },
  "coastal-carolina": [
    { id: "coastal-carolina-winthrop-basketball", name: "Coastal Carolina–Winthrop rivalry", teams: ["men"], standalone: true },
    { id: "coastal-carolina-charleston-southern-basketball", name: "Coastal Carolina–Charleston Southern rivalry", teams: ["women"], standalone: true },
  ],
  "arkansas-state": [
    { id: "arkansas-state-little-rock-basketball", name: "Arkansas State–Little Rock rivalry", teams: ["men", "women"], standalone: true },
    { id: "arkansas-state-central-arkansas-basketball", name: "Arkansas State–Central Arkansas rivalry", teams: ["women"], standalone: true },
  ],
  tulsa: { id: "wichita-state-tulsa-basketball", name: "Wichita State–Tulsa rivalry", teams: ["men"], schools: ["wichita-state", "tulsa"], standalone: true },
  "wichita-state": { id: "wichita-state-tulsa-basketball", name: "Wichita State–Tulsa rivalry", teams: ["men"], schools: ["wichita-state", "tulsa"], standalone: true },
  usf: { id: "i4-rivalry", name: "War on I-4", teams: ["men", "women"], schools: ["usf", "ucf"] },
  ucf: { id: "i4-rivalry", name: "War on I-4", teams: ["men", "women"], schools: ["usf", "ucf"] },
  charlotte: { id: "battle-for-the-hornets-nest", name: "Battle for the Hornets’ Nest", teams: ["men"], standalone: true },
  "east-carolina": { id: "east-carolina-uncw-basketball", name: "East Carolina–UNCW rivalry", teams: ["men"], standalone: true },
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
  missouri: [
    borderShowdown,
    { id: "missouri-state-missouri-womens-basketball", name: "Missouri State–Missouri rivalry", teams: ["women"], schools: ["missouri-state"], standalone: true },
  ],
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
  "san-diego-state": byuSanDiegoState,
  cal: bay,
  stanford: bay,
  virginia: commonwealth,
  "virginia-tech": commonwealth,
  duke: { id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] },
  "north-carolina": [{ id: "duke-unc", name: "Duke–Carolina rivalry", teams: ["men", "women"] }, carolinaState],
  "north-carolina-state": carolinaState,
  "brigham-young": [holyWar, byuUtahState, byuSanDiegoState],
  "utah-state": byuUtahState,
  utah: holyWar,
  kansas: [sunflower, borderShowdown],
  "kansas-state": sunflower,
  tennessee: [huskiesLadyVols, vanderbiltTennessee],
  uconn: [huskiesLadyVols, {"id":"notre-dame-uconn-women","name":"Notre Dame–UConn rivalry","teams":["women"],"schools":["notre-dame","uconn"],"standalone":true}],
  "texas-state": {
    "id": "i35-rivalry",
    "name": "I-35 basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "texas-state",
      "utsa"
    ]
  },
  "utsa": {
    "id": "i35-rivalry",
    "name": "I-35 basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "texas-state",
      "utsa"
    ]
  },
  "clemson": {
    "id": "palmetto-bowl",
    "name": "Clemson–South Carolina basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "clemson",
      "south-carolina"
    ]
  },
  "south-carolina": {
    "id": "palmetto-bowl",
    "name": "Clemson–South Carolina basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "clemson",
      "south-carolina"
    ]
  },
  "florida-state": {
    "id": "fsu-miami",
    "name": "Florida State–Miami basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "florida-state",
      "miami"
    ]
  },
  "miami": {
    "id": "fsu-miami",
    "name": "Florida State–Miami basketball",
    "teams": [
      "men",
      "women"
    ],
    "schools": [
      "florida-state",
      "miami"
    ]
  },
  "notre-dame": {
    "id": "notre-dame-uconn-women",
    "name": "Notre Dame–UConn rivalry",
    "teams": [
      "women"
    ],
    "schools": [
      "notre-dame",
      "uconn"
    ],
    "standalone": true
  },
  "gonzaga": {
    "id": "gonzaga-saint-marys-men",
    "name": "Gonzaga–Saint Mary’s rivalry",
    "teams": [
      "men"
    ],
    "standalone": true
  },
};

export const returningBasketballExperiences: Record<string, { school: string; sports: readonly BasketballTeam[] }> = {
  "new-mexico-pit": { school: "new-mexico", sports: ["men", "women"] },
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
  hawaii: { feature: "hawaii-rainbow-warriors", rivalry: "hawaii-wyoming", title: "Hawai‘i–Wyoming rivalry" },
  "san-jose-state-": { feature: "san-jose-state-the-charge", rivalry: "valley-trophy-fresno-san-jose", title: "Valley Trophy" },
  "northern-illinois": { feature: "northern-illinois-homecoming", rivalry: "bronze-stalk", title: "Bronze Stalk" },
  "north-dakota-state": { feature: "north-dakota-state-stampede-march", rivalry: "ndsu-sdsu", title: "Dakota Marker" },
  "sacramento-state": { feature: "sacramento-state-hornet-walk", rivalry: "sacstate-ucdavis", title: "Causeway Classic" },
  "new-mexico": { feature: "new-mexico-stand-until-score", rivalry: "newmexico-nmsu", title: "Rio Grande Rivalry" },
  utep: { feature: "utep-miner-walk", rivalry: "battle-i10", title: "Battle of I-10" },
  "nevada-reno": { feature: "nevada-wolf-pack-name", rivalry: "fremont-cannon", title: "The Fremont Cannon" },
  "nevada---las-vegas": { feature: "unlv-fremont-cannon", rivalry: "fremont-cannon", title: "The Fremont Cannon" },
  "air-force": { feature: "air-force-cadet-march-on" },
  wyoming: { feature: "wyoming-cowboy-walk", rivalry: "byu-wyoming", title: "BYU–Wyoming rivalry" },
  army: { feature: "army-army-navy-march-on", rivalry: "army-navy", title: "Army–Navy" },
  navy: { feature: "navy-brigade-march-on", rivalry: "army-navy", title: "Army–Navy" },
  "new-mexico-state": { feature: "new-mexico-state-aggie-walk", rivalry: "newmexico-nmsu", title: "Rio Grande Rivalry" },
  "sam-houston-state": { feature: "sam-houston-paw", rivalry: "samhouston-texasstate", title: "A Century Renewed" },
  "florida-international": { feature: "fiu-panther-walk", rivalry: "shula-bowl", title: "Shula Bowl" },
  liberty: { feature: "liberty-flames-walk" },
  "jacksonville-state": { feature: "jacksonville-state-marching-southerners", rivalry: "jaxstate-kennesaw", title: "Growing Together" },
  "kennesaw-state": { feature: "kennesaw-state-owl-walk", rivalry: "jaxstate-kennesaw", title: "Growing Together" },
  delaware: { feature: "delaware-west-stands-march" },
  "missouri-state": { feature: "missouri-state-bear-walk", rivalry: "missouri-state-arkstate", title: "Missouri State–Arkansas State" },
  "middle-tennessee-state": { feature: "middle-tennessee-raider-walk", rivalry: "wku-mtsu", title: "Western Kentucky and Middle Tennessee" },
  "western-kentucky": { feature: "western-kentucky-the-hill", rivalry: "wku-mtsu", title: "Western Kentucky and Middle Tennessee" },
  "miami-(ohio)": { feature: "miami-ohio-cradle-of-coaches", rivalry: "battle-of-the-bricks", title: "Battle of the Bricks" },
  ohio: { feature: "ohio-marching-110", rivalry: "battle-of-the-bricks", title: "Battle of the Bricks" },
  umass: { feature: "umass-minuteman-band" },
  "central-michigan": { feature: "central-michigan-fire-up-chips", rivalry: "victory-cannon", title: "Victory Cannon" },
  "eastern-michigan": { feature: "eastern-michigan-gray-turf", rivalry: "emu-cmu", title: "Eastern Michigan–Central Michigan rivalry" },
  "western-michigan": { feature: "western-michigan-bronco-marching-band", rivalry: "victory-cannon", title: "Victory Cannon" },
  "ball-state": { feature: "ball-state-cardinal-walk" },
  buffalo: { feature: "buffalo-victory-walk" },
  "bowling-green": { feature: "bowling-green-falcon-marching-band", rivalry: "battle-i75", title: "Battle of I-75" },
  toledo: { feature: "toledo-rocket-cannon", rivalry: "battle-i75", title: "Battle of I-75" },
  akron: { feature: "akron-wagon-wheel", rivalry: "battle-wagon-wheel", title: "Battle for the Wagon Wheel" },
  "kent-state": { feature: "kent-state-wagon-wheel", rivalry: "battle-wagon-wheel", title: "Battle for the Wagon Wheel" },
  "south-alabama": { feature: "south-alabama-hancock-whitney-stadium", experience: "south-alabama-jaguar-prowl", rivalry: "battle-for-the-belt", title: "Battle for the Belt" },
  "southern-mississippi": { feature: "southern-mississippi-eagle-walk", rivalry: "battle-for-the-bell", title: "Battle for the Bell" },
  troy: { feature: "troy-trojan-walk", rivalry: "battle-for-the-belt", title: "Battle for the Belt" },
  "louisiana-monroe": { feature: "louisiana-monroe-warhawk-walk", rivalry: "battle-on-the-bayou", title: "Battle on the Bayou" },
  "old-dominion": { feature: "old-dominion-monarch-march" },
  louisiana: { feature: "louisiana-the-swamp", rivalry: "battle-on-the-bayou", title: "Battle on the Bayou" },
  "louisiana-tech": { feature: "louisiana-tech-spirit-of-88", experience: "louisiana-tech-fire-bell" },
  "georgia-state": { feature: "georgia-state-panther-walk", experience: "georgia-state-panther-pregame", rivalry: "georgia-grown-bowl", title: "Georgia Southern–Georgia State rivalry" },
  "james-madison": { feature: "james-madison-purple-streamers" },
  marshall: { feature: "marshall-for-the-75", experience: "marshall-thunder-walk" },
  "coastal-carolina": { feature: "coastal-carolina-chant-walk", experience: "coastal-carolina-teal-turf" },
  "georgia-southern": { feature: "georgia-southern-one-more-time", rivalry: "appstate-georgia-southern", title: "App State–Georgia Southern rivalry" },
  "appalachian-state": { feature: "appalachian-state-mountaineer-walk", experience: "appalachian-state-the-rock", rivalry: "appstate-georgia-southern", title: "App State–Georgia Southern rivalry" },
  "arkansas-state": { feature: "arkansas-state-red-wolf-walk", experience: "arkansas-state-tailgate-city" },
  "north-texas": { feature: "north-texas-mean-green-march" },
  utsa: { feature: "utsa-spirit-walk" },
  "florida-atlantic": { feature: "florida-atlantic-owl-walk" },
  usf: { feature: "south-florida-herd-of-thunder", rivalry: "i4-rivalry", title: "War on I-4" },
  charlotte: { feature: "charlotte-niner-walk" },
  "east-carolina": { feature: "east-carolina-no-quarter-flag", experience: "east-carolina-jolly-roger" },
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

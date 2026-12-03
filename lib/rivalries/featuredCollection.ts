/** Founder-selected curated showcase. This is not a national ranking. */
export const featuredRivalryIds = [
  "michigan-ohio-state",
  "iron-bowl",
  "army-navy",
  "red-river-rivalry",
  "holy-war",
  "lone-star-showdown",
  "deep-south-oldest-rivalry",
  "fsu-miami",
  "sunshine-showdown",
  "victory-bell-usc-ucla",
  "palmetto-bowl",
  "oregon-state-rivalry",
  "apple-cup",
  "paul-bunyan",
  "backyard-brawl",
  "bedlam",
  "golden-egg",
  "territorial-cup",
  "big-game",
  "cy-hawk",
  "heroes-game",
  "farmageddon",
  "missouri-kansas",
  "florida-georgia",
  "clean-old-fashioned-hate",
  "paul-bunyans-axe",
  "old-oaken-bucket",
  "commonwealth-cup",
  "appstate-georgia-southern",
  "fresno-boise-milk-can",
  "battle-i75",
  "fremont-cannon",
  "valley-trophy-fresno-san-jose",
  "georgia-grown-bowl",
  "battle-wagon-wheel",
  "battle-on-the-bayou",
  "notre-dame-usc",
  "boston-college-notre-dame",
  "colorado-nebraska",
  "sunflower-showdown"
] as const;
/** Non-power-conference matchups intentionally visible in the showcase. */
export const featuredG6RivalryIds = [
  "appstate-georgia-southern",
  "fresno-boise-milk-can",
  "battle-i75",
  "fremont-cannon",
  "valley-trophy-fresno-san-jose",
  "georgia-grown-bowl",
  "battle-wagon-wheel",
  "battle-on-the-bayou"
] as const;
export type RivalryNameNote = { readonly displayTitle?: string; readonly alternates: readonly string[]; readonly history?: string; readonly source?: string; readonly label?: string };
/** Alternate titles stay findable without asserting that retired names remain official. */
export const rivalryNameNotes: Readonly<Record<string, RivalryNameNote>> = {
  "red-river-rivalry": {
    "displayTitle": "Red River Rivalry",
    "alternates": [
      "Red River Shootout",
      "Red River Showdown",
      "Golden Hat",
      "Governor's Cup"
    ],
    "history": "Previously called the Red River Shootout; renamed the Red River Rivalry in 2005, Red River Showdown in 2014, and restored to Red River Rivalry in 2023.",
    "source": "https://texaslonghorns.com/news/2023/7/17/football-learfield-unveils-new-name-of-tradition-rich-cotton-bowl-meeting-between-oklahoma-and-texas",
    "label": "Also known as: Red River Shootout"
  },
  "oregon-state-rivalry": {
    "displayTitle": "Oregon–Oregon State",
    "alternates": [
      "Civil War",
      "Oregon Civil War",
      "Oregon State Civil War"
    ],
    "history": "Oregon and Oregon State jointly discontinued the 'Civil War' name for their athletic contests in June 2020. We preserve it here as a historical search term, not the current title.",
    "source": "https://goducks.com/news/2020/6/26/general-uo-osu-series-no-longer-to-reference-civil-war",
    "label": "Formerly called: Civil War"
  },
  "missouri-kansas": {
    "displayTitle": "Border Showdown",
    "alternates": [
      "Border War",
      "Kansas Missouri Border War",
      "Border Showdown Reunited"
    ],
    "history": "Kansas and Missouri formally changed the all-sports name from 'Border War' to 'Border Showdown' in October 2004. The earlier name remains recognizable and searchable; the rivalry also has a difficult border-history context.",
    "source": "https://mutigers.com/news/2004/10/04/mizzou-kansas-rivalry-to-take-on-new-name",
    "label": "Historically called: Border War"
  },
  "florida-georgia": {
    "displayTitle": "Florida–Georgia",
    "alternates": [
      "Georgia Florida",
      "World's Largest Outdoor Cocktail Party",
      "Worlds Largest Outdoor Cocktail Party",
      "Florida Georgia Cocktail Party",
      "Outdoor Cocktail Party"
    ],
    "history": "The Jacksonville matchup has long carried the unofficial nickname 'World's Largest Outdoor Cocktail Party.' The universities asked broadcasters to stop promoting that name in 2006; CTG preserves it as a historic fan term without presenting it as the official current name.",
    "source": "https://www.washingtonpost.com/archive/sports/2006/05/17/florida-and-georgia-no-more-outdoor-cocktail-party/62c0f90e-62f0-43d5-9ff7-0701b0585b63/",
    "label": "Longtime nickname: World's Largest Outdoor Cocktail Party"
  },
  "clean-old-fashioned-hate": {
    "displayTitle": "Clean, Old-Fashioned Hate",
    "alternates": [
      "Clean Old Fashioned Hate",
      "Clean Old-Fashioned Hate",
      "Georgia Tech Georgia",
      "UGA Tech"
    ],
    "history": "The traditional label 'Clean, Old-Fashioned Hate' is still used by both universities; it is not a retired nickname.",
    "source": "https://georgiadogs.com/news/2013/11/29/Statistically_Speaking"
  },
  "farmageddon": {
    "displayTitle": "Farmageddon",
    "alternates": [
      "Farmageddon rivalry",
      "Iowa State Kansas State Farmageddon"
    ],
    "history": "The Farmageddon nickname became prominent when Iowa State and Kansas State played at Arrowhead Stadium in 2009 and 2010. It celebrates both universities' agricultural roots.",
    "source": "https://www.kstatesports.com/news/2021/10/15/sports-extra-se-fresh-off-bye-k-state-remains-focused-on-journey-ahead"
  },
  "heroes-game": {
    "displayTitle": "Heroes Game",
    "alternates": [
      "Heroes Trophy",
      "Pioneer Heroes Game",
      "Iowa Nebraska Heroes Game"
    ],
    "history": "Established in 2011, the Heroes Game recognizes everyday citizens from both Iowa and Nebraska; the trophy carries honorees' names.",
    "source": "https://hawkeyesports.com/news/2011/07/29/iowa-nebraska-announce-the-heroes-game"
  },
  "fresno-boise-milk-can": {
    "displayTitle": "Battle for the Milk Can",
    "alternates": [
      "Milk Can",
      "Milk Can Game",
      "Boise Fresno",
      "Boise State Fresno State"
    ],
    "history": "The Milk Can emerged in the mid-2000s, with the trophy debuting in 2006. It celebrates the dairying communities in Idaho and California; unlike the regular-season game, conference championship games do not transfer the trophy.",
    "source": "https://broncosports.com/gameday/football-vs-fresno-state/football/372/"
  },
  "notre-dame-usc": {
    "displayTitle": "Notre Dame–USC",
    "alternates": [
      "Jeweled Shillelagh",
      "Shillelagh Trophy",
      "Irish Trojans",
      "USC Notre Dame"
    ],
    "history": "The teams first met in 1926. The Jeweled Shillelagh, introduced in 1952, carries a record of the rivalry in shamrock and Trojan-head medallions.",
    "source": "https://usctrojans.com/sports/2018/7/25/usc-history-traditions-jeweled-shillelagh-notre-dame-rivalry"
  },
  "golden-egg": {
    "displayTitle": "Egg Bowl",
    "alternates": [
      "Battle for the Golden Egg",
      "Golden Egg",
      "Golden Egg Trophy",
      "Egg Bowl"
    ],
    "history": "The Battle for the Golden Egg and the 'Egg Bowl' both remain familiar names for the Mississippi rivalry.",
    "source": "https://olemisssports.com/"
  },
  "bedlam": {
    "displayTitle": "Bedlam",
    "alternates": [
      "Bedlam Series",
      "Bedlam Football",
      "Bedlam Beyond Football"
    ],
    "history": "Football meetings paused after 2023, but the rivalry continues in other sports; a featured story should not imply an annual football game.",
    "source": "https://go.okstate.edu/about-osu/traditions/bedlam"
  },
  "appstate-georgia-southern": {
    "alternates": [
      "Deeper Than Hate",
      "App State Georgia Southern",
      "Mountaineers Eagles"
    ],
    "source": "https://appstatesports.com/"
  },
  "battle-i75": {
    "alternates": [
      "Battle for I-75",
      "Battle of I 75",
      "Toledo Bowling Green",
      "Battle of I-75 Trophy"
    ]
  },
  "fremont-cannon": {
    "alternates": [
      "Battle for Nevada",
      "Nevada UNLV",
      "Battle for the Fremont Cannon"
    ]
  },
  "georgia-grown-bowl": {
    "alternates": [
      "Georgia State Georgia Southern",
      "Commissioner's Cup",
      "Commissioners Cup"
    ]
  },
  "valley-trophy-fresno-san-jose": {
    "alternates": [
      "Valley Trophy",
      "Fresno San Jose",
      "Fresno State SJSU"
    ]
  },
  "paul-bunyans-axe": {
    "alternates": [
      "Axe Game",
      "Minnesota Wisconsin Axe",
      "Border Battle"
    ]
  },
  "old-oaken-bucket": {
    "alternates": [
      "Indiana Purdue Bucket",
      "Oaken Bucket Game"
    ]
  },
  "commonwealth-cup": {
    "alternates": [
      "Virginia Virginia Tech",
      "Hokies Cavaliers"
    ]
  },
  "boston-college-notre-dame": {
    "alternates": [
      "Holy War Boston College",
      "Holy War BC Notre Dame",
      "Leahy Memorial Bowl"
    ]
  },
  "colorado-nebraska": {
    "alternates": [
      "Colorado Nebraska Rivalry",
      "Buffaloes Cornhuskers"
    ]
  },
  "sunflower-showdown": {
    "alternates": [
      "Kansas K State",
      "Kansas State Kansas",
      "Sunflower Showdown football"
    ]
  }
};
export const extraRivalrySearchTerms: Readonly<Record<string, readonly string[]>> = {
  "holy-war": [
    "BYU Utah",
    "Utah BYU",
    "Cougars Utes",
    "Rival Right"
  ],
  "iron-bowl": [
    "Alabama Auburn",
    "Crimson Tide Tigers",
    "Foy Trophy",
    "Foy ODK"
  ],
  "michigan-ohio-state": [
    "Ohio State Michigan",
    "Wolverines Buckeyes",
    "The Game"
  ],
  "army-navy": [
    "Black Knights Midshipmen",
    "Service Academy Game"
  ],
  "paul-bunyan": [
    "Spartans Wolverines",
    "Paul Bunyan Governor of Michigan Trophy"
  ],
  "territorial-cup": [
    "Arizona Arizona State",
    "Wildcats Sun Devils"
  ],
  "cy-hawk": [
    "Iowa Iowa State",
    "Cy Hawk",
    "Cy-Hawk Series"
  ],
  "red-river-rivalry": [
    "Texas OU",
    "Longhorns Sooners"
  ],
  "golden-egg": [
    "Ole Miss Mississippi State",
    "Rebels Bulldogs"
  ],
  "sunshine-showdown": [
    "Florida Florida State",
    "Gators Seminoles"
  ],
  "victory-bell-usc-ucla": [
    "USC UCLA",
    "Trojans Bruins"
  ],
  "big-game": [
    "California Stanford",
    "Cal Stanford",
    "Stanford Axe",
    "The Axe"
  ],
  "deep-south-oldest-rivalry": [
    "Auburn Georgia",
    "Tigers Bulldogs"
  ],
  "lone-star-showdown": [
    "Texas A&M Texas",
    "Aggies Longhorns"
  ],
  "palmetto-bowl": [
    "South Carolina Clemson",
    "Gamecocks Tigers"
  ],
  "apple-cup": [
    "Washington Washington State",
    "Huskies Cougars"
  ],
  "backyard-brawl": [
    "Pitt WVU",
    "West Virginia Pittsburgh",
    "Panthers Mountaineers"
  ],
  "fsu-miami": [
    "Miami Florida State",
    "Seminoles Hurricanes"
  ],
  "battle-wagon-wheel": [
    "Akron Kent State",
    "Wagon Wheel"
  ],
  "battle-on-the-bayou": [
    "ULM Louisiana",
    "Ragin Cajuns Warhawks"
  ],
  "fremont-cannon": [
    "UNR UNLV",
    "Nevada Las Vegas Reno"
  ],
  "fresno-boise-milk-can": [
    "Bulldogs Broncos",
    "Pac-12 Milk Can"
  ],
  "missouri-kansas": [
    "Mizzou Jayhawks",
    "KU Mizzou",
    "Kansas Missouri"
  ]
};

import type { BasketballTeam } from "./sports";

// Reviewed 2026-12-17. Optional decks avoid repeating the name on school cards.
type TeamIdentity = { name: string; source: string; deck?: string };

export const teamNames: Record<string, Partial<Record<BasketballTeam, TeamIdentity>>> = {
  "liberty": {
    "women": {
      "name": "Lady Flames",
      "source": "https://libertyflames.com/news/2026/12/14/womens-basketball-wbb-game-day-king",
      "deck": "Women’s basketball began in the college’s fifth year."
    }
  },
  "louisiana-tech": {
    "women": {
      "name": "Lady Techsters",
      "source": "https://latechsports.com/news/2026/12/15/womens-basketball-preview-la-tech-vs-ul-lafayette"
    }
  },
  "missouri-state": {
    "women": {
      "name": "Lady Bears",
      "source": "https://missouristatebears.com/news/2026/12/14/womens-basketball-set-to-host-ut-arlington",
      "deck": "The team’s winter story began at McDonald Arena."
    }
  },
  "oklahoma-state": {
    "women": {
      "name": "Cowgirls",
      "source": "https://okstate.com/news/2026/12/13/cowgirl-basketball-cowgirls-return-home-for-nonconference-finale-against-north-texas"
    }
  },
  "penn-state": {
    "women": {
      "name": "Lady Lions",
      "source": "https://gopsusports.com/news/2026/09/16/the-big-ten-conference-announces-2026-27-womens-basketball-conference-schedule",
      "deck": "Pink Zone brings people together to honor breast cancer survivors."
    }
  },
  "texas-tech": {
    "women": {
      "name": "Lady Raiders",
      "source": "https://texastech.com/news/2026/9/17/womens-basketball-big-12-announces-2026-27-womens-basketball-schedule",
      "deck": "Education Day turns a basketball morning into a school outing."
    }
  },
  "georgia": {
    "women": {
      "name": "Lady Bulldogs",
      "source": "https://georgiadogs.com/news/2026/8/11/womens-basketball-georgia-womens-basketball-releases-2026-27-schedule",
      "deck": "Teresa Edwards’ retired jersey offers a way into the team’s history."
    }
  },
  "hawaii": {
    "women": {
      "name": "Rainbow Wahine",
      "source": "https://hawaiiathletics.com/news/2026/11/14/womens-basketball-rainbow-wahine-outlast-saint-marys-in-triple-overtime-for-mitchells-first-win.aspx"
    }
  },
  "umass": {
    "women": {
      "name": "Minutewomen",
      "source": "https://umassathletics.com/news/2026/12/16/womens-basketball-minutewomen-soar-past-river-hawks-79-53",
      "deck": "The team’s first NCAA trips gave Amherst more games to share."
    }
  },
  "nevada---las-vegas": {
    "men": {
      "name": "Runnin’ Rebels",
      "source": "https://unlvrebels.com/news/2026/12/10/mens-basketball-runnin-rebels-face-washington-state-in-jack-jones-classic-saturday",
      "deck": "The team first played at the Thomas & Mack in November 1983."
    },
    "women": {
      "name": "Lady Rebels",
      "source": "https://unlvrebels.com/news/2026/12/17/womens-basketball-lady-rebels-rally-past-washington-state-72-70-on-the-road",
      "deck": "The team’s first season came long before today’s school-day crowds."
    }
  },
  "southern-mississippi": {
    "women": {
      "name": "Lady Eagles",
      "source": "https://southernmiss.com/news/2026/8/6/womens-basketball-sun-belt-releases-2026-27-womens-basketball-conference-slate"
    }
  },
  "tennessee": {
    "women": {
      "name": "Lady Vols",
      "source": "https://utsports.com/news/2026/12/16/womens-basketball-wbb-preview-lady-vols-vs-24-25-baylor",
      "deck": "The plaza outside the arena honors the coach who shaped the program."
    }
  },
  "utah": {
    "men": {
      "name": "Runnin’ Utes",
      "source": "https://utahutes.com/news/2026/12/16/mens-basketball-runnin-utes-hold-off-portland-75-68",
      "deck": "The Huntsman Center holds decades of Salt Lake City basketball memories."
    }
  },
  "wyoming": {
    "women": {
      "name": "Cowgirls",
      "source": "https://gowyo.com/news/2026/9/15/womens-basketball-cowgirls-announce-full-2026-27-slate",
      "deck": "A crowd of 15,462 made one night in 2007 unforgettable in Laramie."
    }
  },
  "western-kentucky": {
    "women": {
      "name": "Lady Toppers",
      "source": "https://wkusports.com/news/2026/12/12/womens-basketball-lady-toppers-host-miami-oh-on-sunday"
    }
  }
};

export type ExperiencePhoto = {
  id: string;
  src: string;
  thumb: string;
  caption: string;
  alt: string;
  creator: string;
  license: string;
  width: number;
  height: number;
};

export type ExperienceChapter = {
  heading: string;
  text: string;
  photoIndex?: number;
};

export type ExperienceVisit = {
  when: string;
  where: string;
  audience: string;
  tip: string;
  officialUrl: string;
  officialLabel: string;
  note: string;
};

export type ExperienceSource = {
  label: string;
  url: string;
  supports?: string;
  accessed?: string;
};

export type EditorialExperience = {
  visit: ExperienceVisit;
  sources: ExperienceSource[];
  eyebrow: string;
  headline: string;
  standfirst: string;
  opening: string;
  chapters: ExperienceChapter[];
  photos: ExperiencePhoto[];
  closing: string;
};

const image = (
  id: string,
  group: "cougar-walk" | "cougartail",
  index: number,
  caption: string,
  alt: string,
  landscape: boolean
): ExperiencePhoto => ({
  id,
  src: `/experiences/byu/${group}/${String(index + 1).padStart(2, "0")}-${id}.webp`,
  thumb: `/experiences/byu/${group}/${String(index + 1).padStart(2, "0")}-${id}-thumb.webp`,
  caption,
  alt,
  creator: "Celebrate The Game",
  license: "Original CTG photograph; published with photographer permission",
  width: landscape ? 1600 : 1200,
  height: landscape ? 1200 : 1600,
});

export const byuExperiencePilots: Record<string, EditorialExperience> = {
  "cougar-walk": {
    eyebrow: "A BYU game-day tradition",
    headline: "Before kickoff, there's the Cougar Walk.",
    standfirst: "The crowd gathers, the band plays, and the players pass close enough to say hello.",
    opening:
      "Before the stadium fills, a crowd in blue gathers on the streets west of LaVell Edwards Stadium. Some fans have come to see the players. Others are there for the band, the flags, or simply the pleasure of being surrounded by people who care about the same school. This is the Cougar Walk, one of BYU's favorite ways to begin a football Saturday. Even from hundreds of miles away, you can see what makes it special.",
    photos: [
      image("8651", "cougar-walk", 0, "BYU football players pass through a crowd of supporters.", "BYU football players in blue sweatshirts greet fans along a crowded street in Provo.", true),
      image("8647", "cougar-walk", 1, "Fans and members of the spirit squad gather before the team arrives.", "Crowds in BYU blue surround a spirit squad beneath a bright sky, with the Wasatch Mountains in the background.", true),
      image("8644", "cougar-walk", 2, "The BYU marching band brings the music.", "Members of the BYU marching band play brass instruments in blue and white uniforms as they move through the crowd.", true),
      image("8642", "cougar-walk", 3, "Blue-and-white flags and the marching band fill the route.", "BYU performers carry large blue-and-white flags with the university Y symbol, with the band visible behind them.", true),
      image("8654", "cougar-walk", 4, "The players greet fans who have been waiting for them.", "BYU football players in royal-blue sweatshirts walk between fans, with several reaching out to greet supporters.", true),
    ],
    chapters: [
      { photoIndex: 1, heading: "The gathering", text: "Look past the blue jackets and hats and you see a familiar college-sports scene: families bundled up for the day, friends catching up, and people gathering for the simple joy of being there. The Wasatch Mountains provide a spectacular backdrop. Not everyone in the crowd knows each other, but everyone is waiting for the same moment." },
      { photoIndex: 2, heading: "Here comes the band", text: "Then the musicians enter the picture. Brass bells catch the light. Blue-and-white uniforms fill the street. It is hard to look at the marching band without thinking about the hours of practice behind these few minutes of pageantry. College traditions belong to the students who make them happen, not just the players who will soon take the field." },
      { photoIndex: 3, heading: "A wave of blue and white", text: "Large flags follow, their blue-and-white fabric rising above the crowd. Every university has its own colors and customs. At BYU, the unmistakable Y appears on the flags, uniforms, hats, and scarves. A tradition like this is partly a performance and partly a family reunion, even for people who have never met." },
      { photoIndex: 4, heading: "Then the team arrives", text: "The players finally come down the route, close enough for fans to reach out with a greeting. That closeness is the appeal: the people fans will cheer for in a few hours are right there in front of them. BYU introduced the Cougar Canyon gathering area in 2019 and routed the already-traditional Cougar Walk through it. The welcome itself is older than the newer festival surrounding it." },
    ],
    closing: "For an opposing fan, these photographs offer a particularly good introduction to BYU. You may be hoping the Cougars lose later that day. You can still understand why the people along the street cherish this moment. The game has not even started, and there is already something worth celebrating.",
    sources: [
      { label: "BYU Athletics — Cougar Canyon and the 2026 game-day schedule", url: "https://byucougars.com/sports/fan-events" },
      { label: "BYU Athletics — Cougar Canyon announcement (June 18, 2019)", url: "https://byucougars.com/news/2019/06/18/cougar-canyon-coming-to-edwards-stadium-in-2019" },
    ],
    visit: {
      when: "BYU football home-game days; approximately 2½ hours before kickoff under the 2026 event schedule",
      where: "Cougar Canyon on Canyon Road, directly west of LaVell Edwards Stadium",
      audience: "Fans, families and visitors",
      tip: "Cougar Canyon opens about 3½ hours before kickoff under the 2026 guide. Arrive early, stay clear of the team's route and check that game's announcements for changes.",
      officialUrl: "https://byucougars.com/sports/fan-events",
      officialLabel: "BYU Athletics fan events and Cougar Canyon information",
      note: "Times are based on BYU's 2026 guide, not a guarantee for future seasons."
    },
  },
  cougartail: {
    eyebrow: "A BYU game-day treat",
    headline: "A sweet tradition that's anything but small.",
    standfirst: "Part enormous maple bar, part game-day ritual, and a little more frosting than you expected.",
    opening:
      "First you notice the boxes: long, blue, and stacked in rows on a concession cart. You might think the packaging is doing a little exaggerating. Then somebody slides the pastry out, and the mystery is solved. At BYU, a maple bar has become a game-day attraction in its own right. It's called the CougarTail, and it is most definitely not designed to disappear in two bites.",
    photos: [
      image("8663", "cougartail", 0, "An enormous maple bar slides out of its CougarTail box above the stadium.", "A long, maple-frosted pastry emerges from a royal-blue CougarTail box held above the seats at a BYU football game.", false),
      image("8660", "cougartail", 1, "A cart full of packaged CougarTails awaits fans.", "Rows of large pastries in blue BYU CougarTail boxes stacked on a metal concession cart.", false),
      image("8665", "cougartail", 2, "The distinctive blue box stands out above the football field.", "A blue CougarTail box is held in front of the BYU stadium and the Wasatch Mountains.", false),
      image("8662", "cougartail", 3, "The box carries a fitting bit of game-day humor.", "Side of a blue CougarTail package bearing the words 'Tradition and Legacy, Covered in Frosting'.", false),
      image("8658", "cougartail", 4, "There's even a plush version for fans to take home.", "Smiling plush CougarTail toys with blue-and-white details arranged in a merchandise basket.", false),
    ],
    chapters: [
      { photoIndex: 1, heading: "Anticipation, by the cartload", text: "Look at those racks. Each oversized pastry sits in its own BYU-branded sleeve, ready to be carried into the stands. There is something wonderfully funny about seeing so many enormous maple bars neatly lined up for a football crowd. The photograph tells you almost everything you need to know about their appeal—except how anyone is supposed to eat one." },
      { photoIndex: 2, heading: "The blue box", text: "The box has become part of the experience. It stretches across the frame with the football field, crowd, and mountains in the background. From the photograph alone, a fan watching at home gets both the setting and the joke. Of course the pastry needs its own long package. It would be a shame to put something this ridiculous in an ordinary doughnut bag." },
      { photoIndex: 0, heading: "The big reveal", text: "And there it is: a maple-frosted bar emerging from the blue sleeve with the stadium below. BYU Magazine reports that CougarTails first went on sale at university sporting events in 2006. The treat is a simple idea, made memorable by its scale. Depending on your appetite, it might be a snack for one—or an occasion for sharing." },
      { photoIndex: 3, heading: "Covered in frosting", text: "The packaging has a sense of humor, too. Turn the box sideways and you see its cheerful boast: 'Tradition and Legacy, Covered in Frosting.' That line probably tells the story better than a lengthy food review could. A snack becomes a ritual when fans return to it, share it with friends and make it part of the memories they take home." },
      { photoIndex: 4, heading: "One that lasts longer", text: "Just when you think the tradition cannot get any more playful, there are plush CougarTails on the merchandise rack, complete with smiling faces. Here is a version you can take home without leaving frosting on your hands. It is the sort of detail that would make a child laugh and a visiting fan stop for a second look." },
    ],
    closing: "Some traditions are grand, full of music and spectacle. Others fit in a blue box—albeit a surprisingly long one. College sports has room for both. And while the Cougars have given this one a name of their own, any fan can appreciate the ingenuity of making a doughnut into a story.",
    sources: [
      { label: "BYU Magazine — Cougar Eats: A BYU Dining History (2022)", url: "https://magazine.byu.edu/article/cougar-eats-a-byu-dining-history/" },
      { label: "BYU Athletics — Farmington Fan Fest (May 21, 2026)", url: "https://byucougars.com/news/2026/05/21/cougar-nation-represents-at-farmington-fan-fest" },
    ],
    visit: {
      when: "At select BYU sporting events and special fan events; availability varies",
      where: "BYU event concessions, when offered",
      audience: "Fans with a sweet tooth, and anyone looking for a distinctive game-day treat",
      tip: "Check current event and concession information before expecting to purchase one. BYU Athletics documented CougarTails at a 2026 fan festival, but that does not guarantee availability at every game or venue.",
      officialUrl: "https://byucougars.com/sports/fan-events",
      officialLabel: "BYU Athletics fan event information",
      note: "BYU Magazine dates the first sporting-event sales to 2006. Historical length descriptions differ, so this article does not state a universal measurement."
    },
  },
};

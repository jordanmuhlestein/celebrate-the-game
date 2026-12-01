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
  photoIndex: number;
};

export type EditorialExperience = {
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
  creator: "CTG founder (credit pending final review)",
  license: "Original photograph — rights confirmation pending",
  width: landscape ? 2048 : 1536,
  height: landscape ? 1536 : 2048,
});

export const byuExperiencePilots: Record<string, EditorialExperience> = {
  "cougar-walk": {
    eyebrow: "A BYU game-day tradition",
    headline: "Before kickoff, there's the Cougar Walk.",
    standfirst: "The crowd gathers, the band plays, and the players pass close enough to say hello.",
    opening:
      "Before the stadium fills and the football begins, fans gather to welcome the Cougars. It is a shared moment among students, families, musicians and players—and a reminder that college football belongs to a whole community.",
    photos: [
      image("8651", "cougar-walk", 0, "BYU football players pass through a crowd of supporters.", "BYU football players in blue sweatshirts greet fans along a crowded street in Provo.", true),
      image("8647", "cougar-walk", 1, "Fans and members of the spirit squad gather before the team arrives.", "Crowds in BYU blue surround a spirit squad beneath a bright sky, with the Wasatch Mountains in the background.", true),
      image("8644", "cougar-walk", 2, "The BYU marching band brings the music.", "Members of the BYU marching band play brass instruments in blue and white uniforms as they move through the crowd.", true),
      image("8642", "cougar-walk", 3, "Blue-and-white flags and the marching band fill the route.", "BYU performers carry large blue-and-white flags with the university Y symbol, with the band visible behind them.", true),
      image("8654", "cougar-walk", 4, "The players greet fans who have been waiting for them.", "BYU football players in royal-blue sweatshirts walk between fans, with several reaching out to greet supporters.", true),
    ],
    chapters: [
      { photoIndex: 1, heading: "The gathering", text: "First comes the crowd: families wrapped against the weather, students in blue and people gathering for a moment they can all share. The mountains make a memorable backdrop." },
      { photoIndex: 2, heading: "Here comes the band", text: "The brass instruments shine, feathers rise above the uniforms and the music changes the atmosphere. This is the pageantry that makes a college game feel like more than a sporting event." },
      { photoIndex: 3, heading: "A wave of blue and white", text: "Flags pass along the route and the procession gathers momentum. Every school gives its traditions a different color and sound; this one is unmistakably BYU." },
      { photoIndex: 4, heading: "Then the team arrives", text: "The players make their way between the people who will soon cheer from the stands. For a moment, the people on the field and the people in the seats meet face to face." },
    ],
    closing: "Whether you are wearing BYU blue or visiting from another school, the Cougar Walk offers a warm look at the community behind a college football team.",
  },
  cougartail: {
    eyebrow: "A BYU game-day treat",
    headline: "A sweet tradition that's anything but small.",
    standfirst: "Part enormous maple bar, part game-day ritual, and a little more frosting than you expected.",
    opening:
      "At some stadiums, the signature snack fits neatly in one hand. The CougarTail has other ideas. This oversized maple bar arrives in its own long blue box, making its purchase feel like a small event of its own.",
    photos: [
      image("8663", "cougartail", 0, "An enormous maple bar slides out of its CougarTail box above the stadium.", "A long, maple-frosted pastry emerges from a royal-blue CougarTail box held above the seats at a BYU football game.", false),
      image("8660", "cougartail", 1, "A cart full of packaged CougarTails awaits fans.", "Rows of large pastries in blue BYU CougarTail boxes stacked on a metal concession cart.", false),
      image("8665", "cougartail", 2, "The distinctive blue box stands out above the football field.", "A blue CougarTail box is held in front of the BYU stadium and the Wasatch Mountains.", false),
      image("8662", "cougartail", 3, "The box carries a fitting bit of game-day humor.", "Side of a blue CougarTail package bearing the words 'Tradition and Legacy, Covered in Frosting'.", false),
      image("8658", "cougartail", 4, "There's even a plush version for fans to take home.", "Smiling plush CougarTail toys with blue-and-white details arranged in a merchandise basket.", false),
    ],
    chapters: [
      { photoIndex: 1, heading: "Anticipation, by the cartload", text: "There they are: row after row of unusually long pastries, each tucked into a special box. Even before one is opened, it is clear that this is not an ordinary stadium snack." },
      { photoIndex: 2, heading: "The blue box", text: "Part of the fun is carrying the oversized package back to your seat. With the stadium and mountains behind it, the box becomes a wonderfully recognizable game-day souvenir—at least until the pastry is gone." },
      { photoIndex: 0, heading: "The big reveal", text: "Slide the maple bar out, and the proportions finally make sense. It may be a treat to share, but the pleasure of the reveal is something the entire section can understand." },
      { photoIndex: 3, heading: "Covered in frosting", text: "Even the package celebrates the tradition. The words on the side—'Tradition and Legacy, Covered in Frosting'—get the tone exactly right." },
      { photoIndex: 4, heading: "One that lasts longer", text: "And then comes an unexpected twist: a smiling plush CougarTail. It's a souvenir that doesn't need a napkin." },
    ],
    closing: "It's difficult to imagine an oversized maple bar causing this much cheerful fuss anywhere else. That is exactly what makes the CougarTail worth discovering.",
  },
};

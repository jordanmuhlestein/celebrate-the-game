// Founder-authorized, authentic stadium photographs; public WebP derivatives only.
// Photo records and credits remain in experience_photos; this supplies descriptive alt text and story context.
export const stadiumPhotoDetails = {
  "/experiences/byu/lavell-edwards-stadium/go-cougs.webp": {
    "alt": "A packed football stadium glows royal blue beneath fireworks, with GO COUGS projected across the field.",
    "width": 1600,
    "height": 1200
  },
  "/experiences/byu/lavell-edwards-stadium/mountain-y.webp": {
    "alt": "The illuminated block Y on the mountainside rises above the stadium's blue-lit stands, with beams crossing the night sky.",
    "width": 1600,
    "height": 1200
  },
  "/experiences/byu/lavell-edwards-stadium/cougar-drone.webp": {
    "alt": "A cougar formed by points of light appears above the scoreboard, while smoke and blue lighting surround fans in the stands.",
    "width": 1600,
    "height": 1200
  },
  "/experiences/byu/lavell-edwards-stadium/football-drone.webp": {
    "alt": "A football player formed by blue and white lights raises both arms above packed stands as fireworks arc through the night sky.",
    "width": 1200,
    "height": 1600
  }
} as Partial<Record<string, { alt: string; width: number; height: number }>>;

export const stadiumPhotoChapters = [
  {
    "src": "/experiences/byu/lavell-edwards-stadium/mountain-y.webp",
    "heading": "A setting unlike any other",
    "text": "The mountains are part of the experience at LaVell Edwards Stadium. On a night like the one pictured here, the illuminated Y and blue lights connect the spectacle inside the stadium with the landscape outside it. Leave a little time to take in that view, even before the football begins."
  },
  {
    "src": "/experiences/byu/lavell-edwards-stadium/cougar-drone.webp",
    "heading": "When the lights go down",
    "text": "Night games can bring a different kind of energy to the stands. On this particular evening, fans watched a cougar-shaped light display above the stadium as blue lights and fireworks filled the scene. Special effects vary by game, but the shared excitement is something any visitor can appreciate."
  }
];

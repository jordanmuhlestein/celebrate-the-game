// Contributor-authorized photography. Published photo metadata and credits remain in experience_photos.
export const fresnoPhotoDetails = {
  "/experiences/fresno-state/tractor-close.webp": {
    "alt": "A full-size red tractor on the football field with Bulldogs players in red uniforms running beside it.",
    "width": 845,
    "height": 1600
  },
  "/experiences/fresno-state/tractor-band.webp": {
    "alt": "The red tractor passes rows of marching musicians and color guard performers on the field.",
    "width": 909,
    "height": 1600
  },
  "/experiences/fresno-state/tractor-entrance.webp": {
    "alt": "A red tractor and players in red uniforms cross the turf near the Bulldogs midfield logo.",
    "width": 908,
    "height": 1600
  },
  "/experiences/fresno-state/tractor-race.webp": {
    "alt": "Three children ride orange miniature tractors across the red-and-white checkered end zone.",
    "width": 895,
    "height": 1600
  },
  "/experiences/fresno-state/red-wave.webp": {
    "alt": "Red-clad fans in the foreground watch the Bulldogs enter the brightly lit football stadium.",
    "width": 735,
    "height": 1600
  },
  "/experiences/fresno-state/mariachi.webp": {
    "alt": "Mariachi musicians dressed in red perform with violins, guitars and trumpets in the end zone.",
    "width": 907,
    "height": 1600
  }
} as Partial<Record<string, { alt: string; width: number; height: number }>>;

export const fresnoPhotoChapters = {
  "fresno-state-red-tractor-entrance": [
    {
      "src": "/experiences/fresno-state/tractor-band.webp",
      "heading": "A welcome rooted in the Valley",
      "text": "The tractor and the marching band share the field in this view from the stands, bringing a distinctive touch of the Central Valley to the Bulldogs' entrance."
    },
    {
      "src": "/experiences/fresno-state/tractor-race.webp",
      "heading": "The next generation of Valley fans",
      "text": "On this game day, the tractor theme continued during a timeout, when young fans raced miniature tractors across the checkered end zone. It was a playful way for the youngest members of the Red Wave to join the fun. In-game activities can vary."
    }
  ],
  "fresno-state-red-wave": [
    {
      "src": "/experiences/fresno-state/mariachi.webp",
      "heading": "A little music between the plays",
      "text": "During a timeout on this game day, mariachi musicians brought their instruments and bright red attire to the checkered end zone. Their performance offered another way to appreciate the cultural richness of the Central Valley and the shared joy of gathering for a Bulldogs game. Entertainment can vary by game."
    }
  ]
} as Partial<Record<string, { src: string; heading: string; text: string }[]>>;

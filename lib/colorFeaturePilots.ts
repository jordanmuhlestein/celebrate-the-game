/**
 * The Colors We Wear ten-school pilot — athletic colors, not web brand palettes.
 * The primary ribbon honors the team's recognizable signature colors.
 * Additional swatches must have evidence in athletics uniforms, equipment,
 * or competition marks; they do not automatically become official school colors.
 * Exact digital values come from source guides, never sampled from photographs.
 * Changes here NEVER change the two-color cards, profile identity or directory.
 */
export type PilotSwatch = readonly [name: string, hex: string];
export type ColorFeaturePilot = {
  headline: string;
  introduction: string;
  context: string;
  primary: readonly PilotSwatch[];
  additional?: readonly PilotSwatch[];
  note: string;
  source: { title: string; href: string };
  supportingSources?: readonly { title: string; href: string }[];
  checkedOn: string;
};

export const COLOR_FEATURE_PILOTS: Record<string, ColorFeaturePilot> = {
  "air-force": {
    headline: "Before there was a senior class.",
    introduction: "In 1955, the Air Force Academy was so new that every football player was a freshman. Those first cadets were already choosing traditions that would carry forward, from the falcon mascot to silver and blue. Today's Falcons wear a distinctive family of blues and white, with silver still part of the picture. It all began before the school even had a sophomore class.",
    context: "Air Force Athletics uniform and identity colors",
    primary: [["Academy Blue", "#003594"], ["Academy White", "#FFFFFF"]],
    additional: [["Academy Silver", "#B2B4B2"], ["Academy Dark Blue", "#002554"]],
    note: "The Air Force Athletics style guide identifies Academy Blue and Academy White as primary, Academy Silver as secondary, and Academy Dark Blue as tertiary. The university-wide red and yellow design colors are not part of this athletics palette.",
    source: { title: "Air Force Athletics — Style Guide, color palette (p. 4)", href: "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/goairforcefalcons.com/documents/2024/3/21/AF_Athletics_Style_Guide.pdf#page=4" },
    checkedOn: "2026-12-10"
  },
  "brigham-young": {
    headline: "A school of many blues.",
    introduction: "Before anyone cheered from LaVell Edwards Stadium, an 1891 BYU commencement program paired white with purity and blue with truth. Generations of Cougars have since embraced different shades of blue. On recent football Saturdays, both navy and royal have taken their turn in the spotlight. They may look different in the stands, but both belong to a very BYU story.",
    context: "BYU athletics blue and white; royal is a documented uniform color",
    primary: [["Navy", "#002E5D"], ["White", "#FFFFFF"]],
    additional: [["Royal Blue", "#003DA5"]],
    note: "BYU Football officially lists blue and white as school colors. Navy and royal are distinct blues that have appeared on current football uniforms. The royal digital value is from BYU's published university-derived palette, not an independent athletics ink standard. General marketing grays are excluded.",
    source: { title: "BYU Athletics — Football Quick Facts", href: "https://byucougars.com/byu-football-quick-facts" },
    supportingSources: [
      { title: "BYU Marriott — Published royal and navy digital values", href: "https://marriott.byu.edu/brand/identity/color-palette/" },
      { title: "2026 football uniform combinations (KSL Sports)", href: "https://sports.ksl.com/ncaa/byu-football/byu-kansas-uniform-combo/578990" }
    ],
    checkedOn: "2026-12-10"
  },
  "alabama": {
    headline: "A little crimson goes a long way.",
    introduction: "Long before Saturdays at Bryant-Denny Stadium, crimson and white had already become part of Alabama's identity. Their story winds through student traditions and even a tartan that places Denny Chimes near its heart. The Crimson Tide's athletic marks stay true to that familiar pair, while gray and black play quieter supporting roles on officially approved equipment and graphics.",
    context: "Alabama athletics marks and official licensed color specifications",
    primary: [["Crimson", "#B30838"], ["White", "#FFFFFF"]],
    additional: [["Gray", "#CFD4D8"], ["Black", "#000000"]],
    note: "The 2025 Alabama licensed athletics-mark sheet lists crimson, gray, black and white. Only crimson and white are emphasized as the Crimson Tide's signature colors. These particular athletics RGB values differ from Alabama's broader institutional 'Crimson Flame' palette.",
    source: { title: "Alabama Athletics — Licensed Marks and Official Colors (2025)", href: "https://rolltide.com/documents/download/2018/6/28/alabama-logos.pdf#page=1" },
    checkedOn: "2026-12-10"
  },
  "clemson": {
    headline: "Orange has a way of showing up.",
    introduction: "On Senior Day in 1980, Clemson warmed up in white football pants and came back wearing solid orange. That surprise became part of a much bigger tradition, from Friday shirts to a stadium awash in color. Orange and purple remain the Tigers' unmistakable signature, with white making room for the colors to shine on jerseys, pants and the famous Tiger Paw.",
    context: "Clemson Athletics signature colors and competition marks",
    primary: [["Clemson Orange", "#F56600"], ["Regalia Purple", "#522D80"]],
    additional: [["White", "#FFFFFF"]],
    note: "The Clemson Athletics style guide identifies Clemson Orange and Regalia as primary athletic colors. White is used in athletic marks and uniforms. The university's separate colorful web palette (including campus-themed blues, reds and greens) does not belong in this athletics showcase.",
    source: { title: "Clemson Athletics — Athletics Style Guide", href: "https://clemsontigers.com/styleguide" },
    supportingSources: [{ title: "Clemson — Approved orange, purple and white digital values", href: "https://www.clemson.edu/brand/web/color.html" }],
    checkedOn: "2026-12-10"
  },
  "oregon": {
    headline: "First came lemon yellow.",
    introduction: "Oregon's earliest football teams were known by a color: lemon yellow. A period newspaper confirms the name, long before green joined the Ducks' now-famous pairing. Today's athletes still carry those colors into competition, even as Nike-designed uniforms explore different looks from season to season. The green and yellow are what make them Oregon, wherever they play.",
    context: "Oregon Ducks signature athletic colors",
    primary: [["Oregon Green", "#007030"], ["Oregon Yellow", "#FEE11A"]],
    note: "Oregon Athletics identifies green and yellow as school colors. Individual special-edition uniforms sometimes incorporate other tones, but changing Nike uniform colors are not automatically additional official school colors, so the pilot showcases only the documented pair.",
    source: { title: "University of Oregon Athletics — 2026 Team Information", href: "https://goducks.com/documents/download/2026/1/31/2026_Record_Book.pdf#page=2" },
    supportingSources: [{ title: "University of Oregon — Digital colors", href: "https://communications.uoregon.edu/uo-brand/visual-identity/colors" }],
    checkedOn: "2026-12-10"
  },
  "ohio-state": {
    headline: "A ribbon worth keeping.",
    introduction: "Ohio State's first graduating class needed ribbons for its diplomas. A student committee nearly chose orange and black before settling on scarlet and gray instead. Someone kept those swatches, and generations of Buckeyes have been glad they did. The familiar pair is still unmistakable on the field, joined by white road uniforms and occasional black alternates.",
    context: "Ohio State Athletics uniform and apparel guidelines",
    primary: [["Scarlet", "#BA0C2F"], ["Gray", "#A7B1B7"]],
    additional: [["White", "#FFFFFF"], ["Black", "#000000"]],
    note: "Ohio State Athletics permits scarlet, white, gray and anthracite uniforms; black uniforms require special approval. Black is shown as a documented competition alternate, not a new school color. The same guidelines distinguish team uniforms from everyday marketing design palettes.",
    source: { title: "Ohio State Athletics — Uniform & Apparel Guidelines (p. 2)", href: "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/ohiostatebuckeyes.com/documents/2023/7/26/Uniform-Apparel-Guidelines.pdf#page=5" },
    supportingSources: [{ title: "Ohio State Football — 2026 uniform combinations", href: "https://ohiostatebuckeyes.com/news/2026/5/15/ohio-state-football-honors-past-embraces-future-via-comprehensive-uniform-evolution-and-stadium-turf-modernization" }],
    checkedOn: "2026-12-10"
  },
  "notre-dame": {
    headline: "Five shades short of the Golden Dome.",
    introduction: "When Notre Dame wanted its football helmets to match the Golden Dome more closely, the equipment staff faced a wonderfully specific challenge: which shade of gold? They tried several, then brought a bit of campus history onto the field. Blue and gold remain the Fighting Irish's signature athletic colors, while white and Irish green have their own roles in the uniform tradition.",
    context: "Notre Dame Athletics primary and spirit color palettes",
    primary: [["Notre Dame Blue", "#0C2340"], ["Standard Dome Gold", "#C99700"]],
    additional: [["White", "#FFFFFF"], ["Irish Green", "#00843D"]],
    note: "Notre Dame Athletics identifies blue and Dome Gold as the primary athletic palette, with white as a supporting color and Irish green used in its spirit identity and selected competition uniforms. The institutional metallic gold value is not the athletics Dome Gold digital value.",
    source: { title: "Notre Dame — Athletics Branding: Colors", href: "https://onmessage.nd.edu/athletics-branding/colors/" },
    checkedOn: "2026-12-10"
  },
  "michigan": {
    headline: "Two ribbons, a century of school pride.",
    introduction: "In 1867, Michigan students chose maize and azure blue, though nobody settled on precisely which shades those words meant. Over time, a beloved song, old ribbons and the winged helmet made the pairing unmistakable. Maize and blue are still what Wolverines wear into competition. White appears on road uniforms, but you'll never confuse a Michigan athletic palette with a rainbow of university website colors.",
    context: "Michigan Athletics signature school colors and white away uniforms",
    primary: [["Michigan Maize", "#FFCB05"], ["Michigan Blue", "#00274C"]],
    additional: [["White", "#FFFFFF"]],
    note: "Michigan Athletics explicitly lists only maize and blue as school colors. White appears in road uniforms and serves as a neutral apparel color; it is not a third official school color. University marketing accents such as Tappan Red and Ross Orange are deliberately excluded.",
    source: { title: "Michigan Athletics — Athletic Department Colors", href: "https://mgoblue.com/sports/2017/6/16/michigan-athletics" },
    supportingSources: [{ title: "Michigan Alumni — Football uniform history", href: "https://alumni.umich.edu/michigan-alum/football-finery/" }],
    checkedOn: "2026-12-10"
  },
  "lsu": {
    headline: "From a ribbon shop to Tiger Stadium.",
    introduction: "LSU's purple and gold have traveled farther than the football field. Their history includes a hurried search for ribbons, eleven cadet musicians and even the lining of a graduate's hood. On a football Saturday, white jerseys let those familiar colors stand out all the more. Purple and gold remain the Tigers' unmistakable signature in the stands and on the field.",
    context: "LSU Athletics official purple and gold, with white competition uniforms",
    primary: [["LSU Purple", "#461D7C"], ["LSU Gold", "#FDD023"]],
    additional: [["White", "#FFFFFF"]],
    note: "LSU Athletics lists purple and gold as the official team colors. White is an established competition jersey color, not a third school color. Corporate Purple, Light Purple, Corporate Gold and Light Gold belong to the university's editorial/web tonal palette and are excluded.",
    source: { title: "LSU Athletics — Official Team Colors", href: "https://lsusports.net/media" },
    checkedOn: "2026-12-10"
  },
  "colorado": {
    headline: "Silver and gold have quite a history.",
    introduction: "Colorado's first student newspaper carried silver and gold across its masthead. The pairing helped shape school spirit long before the Buffaloes became a familiar sight on Saturdays. Today's black and gold lead on the field, with white and gray also appearing in approved athletics marks and uniform applications. Some traditions change shades without losing their sense of place.",
    context: "Colorado athletics uniform, approved marks and supporting colors",
    primary: [["Black", "#000000"], ["CU Gold", "#CFB87C"]],
    additional: [["CU Dark Gray", "#565A5C"], ["CU Light Gray", "#A2A4A3"], ["White", "#FFFFFF"]],
    note: "Colorado's approved sport-club uniform and athletics-logo guide specifies black, CU Gold, both grays and white. These support its black-and-gold athletic identity. Digital accessibility blues and gold variants used in general university web design are deliberately excluded.",
    source: { title: "CU Boulder — Sport Clubs Brand Guidelines, uniform colors", href: "https://www.colorado.edu/sportclubs/media/169#page=5" },
    supportingSources: [{ title: "Colorado Athletics — 2026 football game-day colors", href: "https://cubuffs.com/news/2026/4/14/colorado-unveils-home-football-game-themes-in-conjunction-with-mini-plans-going-on-sale" }],
    checkedOn: "2026-12-10"
  }
};

export function getColorFeaturePilot(slug: string): ColorFeaturePilot | null {
  return COLOR_FEATURE_PILOTS[slug] ?? null;
}

/**
 * Ten-school editorial pilot. These are *brand-guide* palettes for this feature,
 * not replacements for the existing two-color school identity/card system.
 * Secondary/supporting brand colors must not be presented as team uniform colors.
 * Only source-published digital HEX values become swatches. Spot-only metallic
 * inks are documented in notes rather than approximated on screen.
 */
export type PilotSwatch = readonly [name: string, hex: string];
export type ColorFeaturePilot = {
  headline: string;
  introduction: string;
  context: string;
  primary: readonly PilotSwatch[];
  additional?: readonly PilotSwatch[];
  additionalLabel?: string;
  note: string;
  source: { title: string; href: string };
  checkedOn: string;
};

export const COLOR_FEATURE_PILOTS: Record<string, ColorFeaturePilot> = {
  "air-force": {
    headline: "Before there was a senior class.",
    introduction: "In 1955, the Air Force Academy was so new that its football team was made up of freshmen. Those first cadets were already choosing the traditions that would carry forward, including a falcon mascot and silver and blue. Today's Academy brand guide shows how much that identity has grown, from its familiar blues to an entire family of official colors.",
    context: "U.S. Air Force Academy institutional brand palette",
    primary: [["Academy Blue","#003594"],["Class Royal","#002554"],["White","#FFFFFF"],["Academy Grey","#B2B4B2"]],
    additional: [["Class Red","#A6192E"],["Class Yellow","#FFC72C"]],
    note: "The current Academy brand guide designates four primary and two secondary colors. This institutional palette is distinct from the 1955 cadets' historical silver-and-blue selection and from athletics uniform specifications.",
    source: { title:"U.S. Air Force Academy — Brand Colors",href:"https://www.usafa.edu/brand/brand-colors/" },
    checkedOn: "2026-12-10"
  },
  "brigham-young": {
    headline: "A school of many blues.",
    introduction: "Before anyone cheered from LaVell Edwards Stadium, a BYU commencement program paired white with purity and blue with truth. That was 1891. Generations of Cougars have since embraced different shades of blue, and both royal and navy have their admirers. The university-derived palette documented by BYU Marriott gives those blues room to live alongside white and slate gray.",
    context: "BYU Marriott School palette derived from the university identity",
    primary: [["Navy","#002E5D"],["White","#FFFFFF"]],
    additional: [["Royal","#003DA5"],["Slate Gray","#7C878E"]],
    note: "This source explicitly identifies these four colors in BYU Marriott's university-derived palette. It also lists many optional accent tones; the guide cautions against presenting those accents as official school colors, so they are not shown here.",
    source: { title:"BYU Marriott — Color Palette",href:"https://marriott.byu.edu/brand/identity/color-palette/" },
    checkedOn: "2026-12-10"
  },
  "alabama": {
    headline: "A little crimson goes a long way.",
    introduction: "Alabama's crimson has been turning heads since well before anyone thought to print it on a football jersey. A cadet drill, a student newspaper, and even a tartan with a nod to Denny Chimes all help tell its story. The university's brand palette has its own surprises, too: familiar crimson and white share primary status with Capstone Gray.",
    context: "University of Alabama institutional brand palette",
    primary: [["Crimson Flame","#9E1B32"],["Capstone Gray","#828A8F"],["Victory White","#FFFFFF"]],
    additional: [["Legends Black","#000000"],["Pachyderm","#5F6A72"],["Chimes Gray","#C1C6C9"],["Ivory Tusk","#DAD7CB"],["Bama Burgundy","#772432"],["Roll Tide Red","#D0103A"],["Yellow Hammer","#F2D653"],["T-Town Teal","#005C84"]],
    note: "The university says secondary colors should be used sparingly and are not additional team colors. Its guide also names Denny Gold (Pantone 871 C) and Minerva Silver (Pantone 877 C) as metallic colors; no official screen HEX is supplied for these inks, so we do not invent one.",
    source: { title:"University of Alabama — Brand Colors",href:"https://brand.ua.edu/colors/" },
    checkedOn: "2026-12-10"
  },
  "clemson": {
    headline: "Orange has a way of showing up.",
    introduction: "On Senior Day in 1980, Clemson's football team warmed up in white pants and came back wearing solid orange. That surprise became part of a much bigger tradition, from Friday shirts to the crowd on game day. Clemson Orange still leads the university's visual identity, with Regalia purple and an unusually expressive family of officially named brand colors along for the ride.",
    context: "Clemson University institutional brand palette",
    primary: [["Clemson Orange","#F56600"],["Regalia","#522D80"],["Goal Line","#FFFFFF"],["Diploma","#2E1A47"],["College Avenue","#333333"]],
    additional: [["Parchment","#EFDBB2"],["Campus Brick","#B94700"],["Bowman","#546223"],["Blue Ridge","#005EB8"],["State Flag","#00205B"],["Stadium","#CBC4BC"],["Howard's Rock","#8C8279"],["Reflection","#C8C9C7"],["Innovation","#888B8D"],["Bengal Stripe","#000000"],["Class Ring","#F1C400"],["Clemson Bottoms","#B7BF10"],["Azalea","#AD1AAC"]],
    note: "This is Clemson's published institutional design palette, not a list of colors worn by Clemson teams. The guide specifies different Clemson Orange formulas for digital, fabric, and print; this ribbon uses the published digital value.",
    source: { title:"Clemson University — Brand Colors",href:"https://www.clemson.edu/brand/color/" },
    checkedOn: "2026-12-10"
  },
  "oregon": {
    headline: "First came lemon yellow.",
    introduction: "Oregon's earliest football players were known by a color: lemon yellow. A newspaper from the period confirms the name, long before green joined it in the Ducks' familiar pairing. Today, green and yellow still lead the way, while the university's official visual identity guide includes an entire landscape of supporting colors inspired by the Pacific Northwest.",
    context: "University of Oregon institutional brand palette",
    primary: [["UO Green","#007030"],["UO Yellow","#FEE11A"]],
    additional: [["Obsidian","#000000"],["Night","#3D4546"],["Dusk","#A2AAAD"],["Dawn","#E6E6E6"],["Evergreen","#004D30"],["Fern","#489D46"],["Moss","#8ABB40"],["Lichen","#E8F1D9"],["Pacific","#1B3B58"],["Crater Lake","#53C0D8"],["Fog","#E1F1F6"],["Duck Bill","#F5A604"],["Sunrise","#FFF7C6"],["Limestone","#F8F2E8"]],
    note: "The fourteen supporting colors are official UO design colors, not additional official athletic team colors. The university requires green and yellow to remain dominant when supporting colors appear.",
    source: { title:"University of Oregon — Colors",href:"https://communications.uoregon.edu/uo-brand/visual-identity/colors" },
    checkedOn: "2026-12-10"
  },
  "ohio-state": {
    headline: "A ribbon worth keeping.",
    introduction: "Ohio State's first graduating class needed ribbon for its diplomas. A student committee nearly settled on orange and black before choosing scarlet and gray instead. Someone kept those little swatches, and generations of Buckeyes have been glad they did. The university's modern digital palette makes the pairing official and adds white as a third primary brand color.",
    context: "Ohio State institutional digital primary palette",
    primary: [["Scarlet","#BA0C2F"],["Gray","#A7B1B7"],["White","#FFFFFF"]],
    note: "Ohio State identifies scarlet, gray and white as primary web colors. Darker shades and lighter tints in its design system are variations, not separate school identity colors.",
    source: { title:"Ohio State — Buckeye UX Primary Colors",href:"https://bux.osu.edu/color/primary-colors/" },
    checkedOn: "2026-12-10"
  },
  "notre-dame": {
    headline: "Five shades short of the Golden Dome.",
    introduction: "When Notre Dame wanted its football helmets to better match the Golden Dome, the equipment staff took on a surprisingly delicate problem. They tested shade after shade of gold and brought a little of the building's history onto the field. Blue and metallic gold remain the university's primary colors, supported by a thoughtfully chosen palette for campus communications.",
    context: "University of Notre Dame institutional brand palette",
    primary: [["ND Blue","#0C2340"],["ND Metallic Gold","#AE9142"]],
    additional: [["Medium Blue","#143865"],["Bright Blue","#1C4F8F"],["Dark Gold","#8C7535"],["Bright Gold","#D39F10"],["Dark Sky Blue","#C1CDDD"],["Medium Sky Blue","#E1E8F2"],["Light Sky Blue","#EDF2F9"],["Warm White","#EFE9D9"],["Light Warm White","#F8F4EC"],["Green","#0A843D"],["Light Green","#B3DAC5"]],
    note: "The university distinguishes its screen approximation of metallic gold from spot-ink reproduction. Notre Dame Athletics' Dome Gold is a separate football-related color application and should not be conflated with this institutional palette.",
    source: { title:"University of Notre Dame — Colors",href:"https://onmessage.nd.edu/university-branding/colors/" },
    checkedOn: "2026-12-10"
  },
  "michigan": {
    headline: "Two ribbons, a century of school pride.",
    introduction: "In 1867, Michigan students chose maize and azure blue, though nobody settled on precisely which shades those words meant. Over the years, a beloved song, old ribbons and eventually a winged helmet all helped make the colors unmistakable. Today's official maize and blue anchor a wider university design palette, without losing their place at the center of Michigan's identity.",
    context: "University of Michigan brand identity palette (February 2025)",
    primary: [["Michigan Maize","#FFCB05"],["Michigan Blue","#00274C"]],
    additional: [["Tappan Red","#9A3324"],["Ross Orange","#D86018"],["Wave Field Green","#A5A508"],["Rackham Roof Green","#75988D"],["Taubman Teal","#00B2A9"],["Arboretum Blue","#2F65A7"],["A2 Amethyst","#702082"],["Matthaei Violet","#575294"],["UMMA Tan","#CFC096"],["Burton Tower Beige","#9B9A6D"],["Angell Hall Ash","#989C97"],["Law Quad Stone","#80764B"],["Puma Black","#131516"]],
    note: "Supporting expressive and neutral brand colors are recommended design aids, not replacements for maize and blue. Diag M Metallic is also specified as Pantone 872, but the guide does not supply a digital HEX for an accurate screen swatch.",
    source: { title:"University of Michigan — Brand Identity Style Guide (February 2025, pp. 18–20)",href:"https://brand.umich.edu/wp-content/uploads/2025/02/250027-U-M-Style-Guide-February2025.pdf#page=18" },
    checkedOn: "2026-12-10"
  },
  "lsu": {
    headline: "From a ribbon shop to Tiger Stadium.",
    introduction: "LSU's purple and gold have traveled farther than the football field. Their history includes a hurried search for ribbons, eleven cadet musicians and even the lining of a graduate's hood. Those two colors remain the heart of the university's identity, with lighter and darker supporting tones available for the stories LSU tells beyond game day.",
    context: "LSU institutional primary and tonal palettes",
    primary: [["LSU Purple","#461D7C"],["LSU Gold","#FDD023"]],
    additional: [["Corporate Purple","#3C1053"],["Light Purple","#A39AAC"],["Corporate Gold","#D29F13"],["Light Gold","#F1EEDB"]],
    additionalLabel: "OFFICIAL TONAL COLORS",
    note: "LSU calls these four additional shades a tonal palette for editorial and web design. They are not interchangeable with the official LSU Purple and Gold. Black, gray and white are permitted logo treatments, not separate school colors.",
    source: { title:"LSU — Institutional Brand Guide, Color (p. 50)",href:"https://www.lsu.edu/communications/files/brand-guide.pdf#page=50" },
    checkedOn: "2026-12-10"
  },
  "colorado": {
    headline: "Silver and gold have quite a history.",
    introduction: "Colorado's first student newspaper carried silver and gold right across its masthead. The pair helped shape school life long before the Buffaloes became a familiar sight on Saturdays. Today, the university's identity puts black and CU Gold at center stage, with two grays and a supporting palette that reflects a broader side of Boulder.",
    context: "University of Colorado Boulder institutional brand palette",
    primary: [["Black","#000000"],["CU Gold","#CFB87C"],["CU Dark Gray","#565A5C"],["CU Light Gray","#A2A4A3"]],
    additional: [["Accessible CU Gold","#8D7334"],["CUB Sky Blue","#096FAE"],["CUB Light Gold","#F3F0E9"],["CUB Dark Blue","#0A3758"],["CUB Light Blue","#EEF5F8"]],
    note: "CU Boulder identifies four primary colors and five secondary design colors. Accessible CU Gold is reserved for text on white, not a general background, in official CU materials. Historic silver and gold describe an earlier identity chapter.",
    source: { title:"CU Boulder — Visual Identity",href:"https://www.colorado.edu/imc/cu-boulder-brand/visual-identity" },
    checkedOn: "2026-12-10"
  }
};

export function getColorFeaturePilot(slug: string): ColorFeaturePilot | null {
  return COLOR_FEATURE_PILOTS[slug] ?? null;
}

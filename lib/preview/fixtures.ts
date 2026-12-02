const conferences = [
  { ConferenceID: 1, ConferenceName: "Atlantic Coast Conference", ConferenceSlug: "acc", ConferenceAbbreviation: "ACC", ConferencePrimaryColor: "#0B2350", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1953 },
  { ConferenceID: 2, ConferenceName: "Big 12 Conference", ConferenceSlug: "big-12", ConferenceAbbreviation: "Big 12", ConferencePrimaryColor: "#A71930", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1994 },
  { ConferenceID: 3, ConferenceName: "Big Ten Conference", ConferenceSlug: "big-ten", ConferenceAbbreviation: "Big Ten", ConferencePrimaryColor: "#151D34", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1896 },
  { ConferenceID: 4, ConferenceName: "Southeastern Conference", ConferenceSlug: "sec", ConferenceAbbreviation: "SEC", ConferencePrimaryColor: "#223B5C", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1932 },
  { ConferenceID: 5, ConferenceName: "Pac-12 Conference", ConferenceSlug: "pac-12", ConferenceAbbreviation: "Pac-12", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1915 },
].map((conference) => ({
  ...conference,
  ConferenceDescription: "Sample conference for testing the directory and member-school layout.",
  Website: "/conferences",
}));

const snapshotSamples: Record<string, { Enrollment: number; UniversityType: string; Motto: string }> = {
  "brigham-young": { Enrollment: 34000, UniversityType: "Private", Motto: "Enter to Learn, Go Forth to Serve" },
  utah: { Enrollment: 35000, UniversityType: "Public", Motto: "Imagine. Then Do." },
  alabama: { Enrollment: 39000, UniversityType: "Public", Motto: "The Capstone" },
  auburn: { Enrollment: 32000, UniversityType: "Public", Motto: "For the Advancement of Science and Arts" },
  duke: { Enrollment: 17000, UniversityType: "Private", Motto: "Eruditio et Religio" },
};

const schools = [
  { slug: "clemson", name: "Clemson University", nickname: "Tigers", city: "Clemson", state: "SC", year: 1889, conference: 1, colors: ["Orange", "Purple", "#F56600", "#522D80"], alias: "Clemson" },
  { slug: "florida-state", name: "Florida State University", nickname: "Seminoles", city: "Tallahassee", state: "FL", year: 1851, conference: 1, colors: ["Garnet", "Gold", "#782F40", "#CEB888"], alias: "FSU" },
  { slug: "duke", name: "Duke University", nickname: "Blue Devils", city: "Durham", state: "NC", year: 1838, conference: 1, colors: ["Blue", "White", "#012169", "#FFFFFF"], alias: "Duke" },
  { slug: "boston-college", name: "Boston College", nickname: "Eagles", city: "Chestnut Hill", state: "MA", year: 1863, conference: 1, colors: ["Maroon", "Gold", "#8C2232", "#DBCCA6"], alias: "BC" },
  { slug: "brigham-young", name: "Brigham Young University", nickname: "Cougars", city: "Provo", state: "UT", year: 1875, conference: 2, colors: ["Blue", "White", "#002E5D", "#FFFFFF"], alias: "BYU" },
  { slug: "utah", name: "University of Utah", nickname: "Utes", city: "Salt Lake City", state: "UT", year: 1850, conference: 2, colors: ["Red", "White", "#BE0000", "#FFFFFF"], alias: "Utah" },
  { slug: "baylor", name: "Baylor University", nickname: "Bears", city: "Waco", state: "TX", year: 1845, conference: 2, colors: ["Green", "Gold", "#154734", "#FFB81C"], alias: "Baylor" },
  { slug: "minnesota", name: "University of Minnesota", nickname: "Golden Gophers", city: "Minneapolis", state: "MN", year: 1851, conference: 3, colors: ["Maroon", "Gold", "#6D001F", "#FFCC33"], alias: "Minnesota" },
  { slug:"alabama", name:"University of Alabama", nickname:"Crimson Tide", city:"Tuscaloosa", state:"AL", year:1831, conference:4, colors:["Crimson Flame","Victory White","#9E1B32","#FFFFFF"], alias:"alabama" },
  { slug:"auburn", name:"Auburn University", nickname:"Tigers", city:"Auburn", state:"AL", year:1856, conference:4, colors:["Auburn Orange","Auburn Blue","#E86100","#0B2341"], alias:"auburn" },
  { slug:"florida", name:"University of Florida", nickname:"Gators", city:"Gainesville", state:"FL", year:1853, conference:4, colors:["Core Orange","Core Blue","#FA4616","#0021A5"], alias:"florida" },
  { slug:"georgia", name:"University of Georgia", nickname:"Bulldogs", city:"Athens", state:"GA", year:1785, conference:4, colors:["Bulldog Red","Arch Black","#BA0C2F","#000000"], alias:"georgia" },
  { slug:"kentucky", name:"University of Kentucky", nickname:"Wildcats", city:"Lexington", state:"KY", year:1865, conference:4, colors:["Wildcat Blue","White","#0033A0","#FFFFFF"], alias:"kentucky" },
  { slug:"lsu", name:"Louisiana State University", nickname:"Tigers", city:"Baton Rouge", state:"LA", year:1860, conference:4, colors:["LSU Purple","LSU Gold","#461D7C","#FDD023"], alias:"lsu" },
  { slug:"ole-miss", name:"University of Mississippi", nickname:"Rebels", city:"Oxford", state:"MS", year:1848, conference:4, colors:["Lyceum Red","Oxford Blue","#CF142B","#142142"], alias:"ole-miss" },
  { slug:"mississippi-state", name:"Mississippi State University", nickname:"Bulldogs", city:"Starkville", state:"MS", year:1878, conference:4, colors:["Maroon","White","#5D1725","#FFFFFF"], alias:"mississippi-state" },
  { slug:"missouri", name:"University of Missouri", nickname:"Tigers", city:"Columbia", state:"MO", year:1839, conference:4, colors:["Tiger Paw Black","Mizzou Gold","#000000","#FDB719"], alias:"missouri" },
  { slug:"south-carolina", name:"University of South Carolina", nickname:"Gamecocks", city:"Columbia", state:"SC", year:1801, conference:4, colors:["Garnet","Black","#73000A","#000000"], alias:"south-carolina" },
  { slug:"tennessee", name:"University of Tennessee, Knoxville", nickname:"Volunteers", city:"Knoxville", state:"TN", year:1794, conference:4, colors:["Tennessee Orange","White","#FF8200","#FFFFFF"], alias:"tennessee" },
  { slug:"vanderbilt", name:"Vanderbilt University", nickname:"Commodores", city:"Nashville", state:"TN", year:1873, conference:4, colors:["Black","Flat Gold","#1C1C1C","#CFAE70"], alias:"vanderbilt" },
  { slug: "miami", name: "University of Miami", nickname: "Hurricanes", city: "Coral Gables", state: "FL", year: 1925, conference: 1, colors: ["Miami Orange", "Miami Green", "#F47321", "#005030"], alias: "miami" },
  { slug: "virginia", name: "University of Virginia", nickname: "Cavaliers", city: "Charlottesville", state: "VA", year: 1819, conference: 1, colors: ["UVA Blue", "UVA Orange", "#232D4B", "#E57200"], alias: "virginia" },
  { slug: "virginia-tech", name: "Virginia Tech", nickname: "Hokies", city: "Blacksburg", state: "VA", year: 1872, conference: 1, colors: ["Chicago Maroon", "Burnt Orange", "#861F41", "#E5751F"], alias: "virginia-tech" },
  { slug: "north-carolina", name: "University of North Carolina", nickname: "Tar Heels", city: "Chapel Hill", state: "NC", year: 1789, conference: 1, colors: ["Carolina Blue", "White", "#4B9CD3", "#FFFFFF"], alias: "north-carolina" },
  { slug: "north-carolina-state", name: "North Carolina State University", nickname: "Wolfpack", city: "Raleigh", state: "NC", year: 1887, conference: 1, colors: ["Wolfpack Red", "Wolfpack White", "#CC0000", "#FFFFFF"], alias: "north-carolina-state" },
  { slug: "cal", name: "University of California-Berkeley", nickname: "Golden Bears", city: "Berkeley", state: "CA", year: 1868, conference: 1, colors: ["Berkeley Blue", "California Gold", "#002676", "#FDB515"], alias: "cal" },
  { slug: "stanford", name: "Stanford University", nickname: "Cardinal", city: "Stanford", state: "CA", year: 1885, conference: 1, colors: ["Cardinal Red", "White", "#8C1515", "#FFFFFF"], alias: "stanford" },
  { slug: "washington", name: "University of Washington", nickname: "Huskies", city: "Seattle", state: "WA", year: 1861, conference: 3, colors: ["Husky Purple", "Husky Gold", "#32006E", "#E8E3D3"], alias: "washington" },
  { slug: "washington-state", name: "Washington State University", nickname: "Cougars", city: "Pullman", state: "WA", year: 1890, conference: 5, colors: ["Crimson", "Gray", "#A60F2D", "#4D4D4D"], alias: "washington-state" },
  { slug: "oregon", name: "University of Oregon", nickname: "Ducks", city: "Eugene", state: "OR", year: 1876, conference: 3, colors: ["UO Green", "UO Yellow", "#007030", "#FEE11A"], alias: "oregon" },
  { slug: "oregon-state", name: "Oregon State University", nickname: "Beavers", city: "Corvallis", state: "OR", year: 1868, conference: 5, colors: ["Beaver Orange", "Paddletail Black", "#D73F09", "#000000"], alias: "oregon-state" },
].map((school, index) => ({
  SchoolID: index + 1,
  ConferenceID: school.conference,
  SchoolSlug: school.slug,
  SchoolName: school.name,
  Nickname: school.nickname,
  City: school.city,
  State: school.state,
  FoundingYear: school.year,
  ...(snapshotSamples[school.slug] ?? {}), // Illustrative read-only visual fixture fields.
  SchoolColors: school.colors.slice(0, 2).join(" and "),
  PrimaryColor: school.colors[2],
  SecondaryColor: school.colors[3],
  SchoolWideTraditions: "Example tradition text for reviewing the school profile layout.",
  CampusLandmarks: "Example campus landmark for reviewing the school profile layout.",
  SchoolHistory: "Example history text for reviewing the school profile layout.",
  NotesForVisitingFans: "Example visitor information for reviewing the school profile layout.",
  conferences: conferences.find((conference) => conference.ConferenceID === school.conference),
  school_aliases: [{ alias: school.alias, alias_type: "common" }],
}));

const experiences = ["sample-campus-walk", "sample-game-day"].map((slug, index) => ({
  experience_id: index + 1,
  experience_slug: slug,
  experience_name: index === 0 ? "Sample Campus Walk" : "Sample Game Day",
  experience_type: "Campus",
  audience_type: "All fans",
  sport_scope: "All sports",
  school_id: 1,
  schools: schools[0],
  display_order: index,
  ctg_rating: 3,
  icon_emoji: "🎟️",
  short_description: "An example experience for the isolated preview.",
  full_description: "Sample content for checking the experience detail layout.",
  why_it_matters: "This fixture shows how an experience description appears on the site.",
  best_time_to_experience: "Before the game",
  visitor_tip: "Allow time to explore the campus.",
}));

const byuSchool = schools.find((school) => school.SchoolSlug === "brigham-young");
if (!byuSchool) throw new Error("BYU preview fixture school is required.");

const byuExperiences = [
  {
    experience_slug: "cougar-walk",
    experience_name: "Cougar Walk",
    experience_type: "Game day",
    short_description: "The crowd gathers, the band plays, and the players pass close enough to say hello.",
  },
  {
    experience_slug: "cougartail",
    experience_name: "CougarTail",
    experience_type: "Game day treat",
    short_description: "Part enormous maple bar, part game-day ritual, and a little more frosting than you expected.",
  },
].map((experience, index) => ({
  experience_id: index + 3,
  ...experience,
  audience_type: "All fans",
  sport_scope: "Football",
  school_id: byuSchool.SchoolID,
  schools: byuSchool,
  display_order: index + 2,
}));

export const fixtureTables = {
  conferences,
  schools,
  experiences: [...experiences, ...byuExperiences],
  experience_photos: [{
    photo_id: 1,
    experience_id: 1,
    sort_order: 0,
    photo_url: "/about-hero.png",
    caption: "Existing CTG artwork used as a preview stand-in.",
    creator: "Celebrate The Game",
    license: "CTG artwork",
  }],
  rivalries: [{
    RivalryID: 1,
    SchoolID: 1,
    RivalryName: "Sample rivalry",
    OpponentName: "Sample opponent",
    Description: "Example rivalry copy for reviewing the school profile.",
  }],
};

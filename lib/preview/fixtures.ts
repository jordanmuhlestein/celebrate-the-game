const conferences = [
  { ConferenceID: 1, ConferenceName: "Atlantic Coast Conference", ConferenceSlug: "acc", ConferenceAbbreviation: "ACC", ConferencePrimaryColor: "#0B2350", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1953 },
  { ConferenceID: 2, ConferenceName: "Big 12 Conference", ConferenceSlug: "big-12", ConferenceAbbreviation: "Big 12", ConferencePrimaryColor: "#A71930", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1994 },
  { ConferenceID: 3, ConferenceName: "Big Ten Conference", ConferenceSlug: "big-ten", ConferenceAbbreviation: "Big Ten", ConferencePrimaryColor: "#151D34", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1896 },
].map((conference) => ({
  ...conference,
  ConferenceDescription: "Sample conference for testing the directory and member-school layout.",
  Website: "/conferences",
}));

const schools = [
  { slug: "clemson", name: "Clemson University", nickname: "Tigers", city: "Clemson", state: "SC", year: 1889, conference: 1, colors: ["Orange", "Purple", "#F56600", "#522D80"], alias: "Clemson" },
  { slug: "florida-state", name: "Florida State University", nickname: "Seminoles", city: "Tallahassee", state: "FL", year: 1851, conference: 1, colors: ["Garnet", "Gold", "#782F40", "#CEB888"], alias: "FSU" },
  { slug: "duke", name: "Duke University", nickname: "Blue Devils", city: "Durham", state: "NC", year: 1838, conference: 1, colors: ["Blue", "White", "#012169", "#FFFFFF"], alias: "Duke" },
  { slug: "boston-college", name: "Boston College", nickname: "Eagles", city: "Chestnut Hill", state: "MA", year: 1863, conference: 1, colors: ["Maroon", "Gold", "#8C2232", "#DBCCA6"], alias: "BC" },
  { slug: "brigham-young", name: "Brigham Young University", nickname: "Cougars", city: "Provo", state: "UT", year: 1875, conference: 2, colors: ["Blue", "White", "#002E5D", "#FFFFFF"], alias: "BYU" },
  { slug: "utah", name: "University of Utah", nickname: "Utes", city: "Salt Lake City", state: "UT", year: 1850, conference: 2, colors: ["Red", "White", "#BE0000", "#FFFFFF"], alias: "Utah" },
  { slug: "baylor", name: "Baylor University", nickname: "Bears", city: "Waco", state: "TX", year: 1845, conference: 2, colors: ["Green", "Gold", "#154734", "#FFB81C"], alias: "Baylor" },
  { slug: "minnesota", name: "University of Minnesota", nickname: "Golden Gophers", city: "Minneapolis", state: "MN", year: 1851, conference: 3, colors: ["Maroon", "Gold", "#6D001F", "#FFCC33"], alias: "Minnesota" },
].map((school, index) => ({
  SchoolID: index + 1,
  ConferenceID: school.conference,
  SchoolSlug: school.slug,
  SchoolName: school.name,
  Nickname: school.nickname,
  City: school.city,
  State: school.state,
  FoundingYear: school.year,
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

export const fixtureTables = {
  conferences,
  schools,
  experiences,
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

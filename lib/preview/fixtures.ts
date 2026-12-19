import fbsCompletionReturning from "./fbs-completion-returning-experiences.json";
import fbsSouthwestReturning from "./fbs-southwest-returning-experiences.json";
import fbsNevadaReturning from "./fbs-nevada-returning-experiences.json";
import fbsAirForceWyomingReturning from "./fbs-air-force-wyoming-returning-experiences.json";
import fbsAcademiesReturning from "./fbs-academies-returning-experiences.json";
import cusaFinalReturning from "./cusa-final-returning-experiences.json";
import cusaFiuLibertyReturning from "./cusa-fiu-liberty-returning-experiences.json";
import cusaJaxKennesawReturning from "./cusa-jax-kennesaw-returning-experiences.json";
import cusaNewcomersReturning from "./cusa-newcomers-returning-experiences.json";
import cusaOpeningReturning from "./cusa-opening-returning-experiences.json";
import macFinalReturning from "./mac-final-returning-experiences.json";
import macMichiganReturning from "./mac-michigan-returning-experiences.json";
import macCardinalsBullsReturning from "./mac-cardinals-bulls-returning-experiences.json";
import macI75Returning from "./mac-i75-returning-experiences.json";
import macOpeningReturning from "./mac-opening-returning-experiences.json";
import sunBeltSouthReturning from "./sun-belt-south-returning-experiences.json";
import sunBeltUlmOduReturning from "./sun-belt-ulm-odu-returning-experiences.json";
import sunBeltLouisianaReturning from "./sun-belt-louisiana-returning-experiences.json";
import sunBeltFinalReturning from "./sun-belt-final-returning-experiences.json";
import sunBeltCoastalGeorgiaReturning from "./sun-belt-coastal-georgia-returning-experiences.json";
import sunBeltOpeningReturning from "./sun-belt-opening-returning-experiences.json";
import americanFinalReturning from "./american-final-returning-experiences.json";
import americanFloridaReturning from "./american-florida-returning-experiences.json";
import americanCarolinaReturning from "./american-carolina-returning-experiences.json";
import americanGulfReturning from "./american-gulf-returning-experiences.json";
import americanCentralReturning from "./american-central-returning-experiences.json";
import americanOpeningReturning from "./american-opening-returning-experiences.json";
import big12FinalReturning from "./big-12-final-returning-experiences.json";
import big12MiddleReturning from "./big-12-middle-returning-experiences.json";
import big12OpeningReturning from "./big-12-opening-returning-experiences.json";
import secFinalReturning from "./sec-final-returning-experiences.json";
import secMiddleReturning from "./sec-middle-returning-experiences.json";
import secOpeningReturning from "./sec-opening-returning-experiences.json";
import bigTenPacificReturning from "./big-ten-pacific-returning-experiences.json";
import bigTenEastReturning from "./big-ten-east-returning-experiences.json";
import bigTenWestReturning from "./big-ten-west-returning-experiences.json";
import bigTenMichiganReturning from "./big-ten-michigan-returning-experiences.json";
import bigTenIllinoisReturning from "./big-ten-illinois-returning-experiences.json";
import bigTenOpeningReturning from "./big-ten-opening-returning-experiences.json";
import pac12FinalReturning from "./pac-12-final-returning-experiences.json";
import pac12NorthwestReturning from "./pac-12-northwest-returning-experiences.json";
import pac12ReturningExperiences from "./pac-12-returning-experiences.json";
import accGroupTwoExperiences from "./acc-group-two-experiences.json";
import accGroupOneFootball from "./acc-group-one-football.json";
import returningExperiences from "./pilot-returning-experiences.json";
import footballExperienceStories from "./football-experiences.json";

const conferences = [
  { ConferenceID: 1, ConferenceName: "Atlantic Coast Conference", ConferenceSlug: "acc", ConferenceAbbreviation: "ACC", ConferencePrimaryColor: "#0B2350", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1953 },
  { ConferenceID: 2, ConferenceName: "Big 12 Conference", ConferenceSlug: "big-12", ConferenceAbbreviation: "Big 12", ConferencePrimaryColor: "#A71930", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1994 },
  { ConferenceID: 3, ConferenceName: "Big Ten Conference", ConferenceSlug: "big-ten", ConferenceAbbreviation: "Big Ten", ConferencePrimaryColor: "#151D34", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1896 },
  { ConferenceID: 4, ConferenceName: "Southeastern Conference", ConferenceSlug: "sec", ConferenceAbbreviation: "SEC", ConferencePrimaryColor: "#223B5C", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1932 },
  { ConferenceID: 5, ConferenceName: "Pac-12 Conference", ConferenceSlug: "pac-12", ConferenceAbbreviation: "Pac-12", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 1915 },
  { ConferenceID: 6, ConferenceName: "Mid-American Conference", ConferenceSlug: "mac", ConferenceAbbreviation: "MAC", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 0 },
  { ConferenceID: 7, ConferenceName: "Sun Belt Conference", ConferenceSlug: "sun-belt", ConferenceAbbreviation: "Sun Belt", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 0 },
  { ConferenceID: 8, ConferenceName: "American Athletic Conference", ConferenceSlug: "american", ConferenceAbbreviation: "American", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 0 },
  { ConferenceID: 9, ConferenceName: "Conference USA", ConferenceSlug: "conference-usa", ConferenceAbbreviation: "C-USA", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 0 },
  { ConferenceID: 10, ConferenceName: "Mountain West Conference", ConferenceSlug: "mountain-west", ConferenceAbbreviation: "MW", ConferencePrimaryColor: "#234448", ConferenceSecondaryColor: "#FFFFFF", FoundedYear: 0 },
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
  { slug: "louisville", name: "University of Louisville", nickname: "Cardinals", city: "Louisville", state: "KY", year: 0, conference: 1, colors: ["Cardinal Red","Black","#AD0000","#000000"], alias: "Louisville" },
  { slug: "marshall", name: "Marshall University", nickname: "Thundering Herd", city: "Huntington", state: "WV", year: 0, conference: 7, colors: ["Marshall Web Green","Black","#00AC3E","#131716"], alias: "Marshall" },
  { slug: "east-carolina", name: "East Carolina University", nickname: "Pirates", city: "Greenville", state: "NC", year: 0, conference: 8, colors: ["ECU Purple","ECU Gold","#592A8A","#FEC923"], alias: "ECU" },
  { slug: "louisiana", name: "University of Louisiana at Lafayette", nickname: "Ragin' Cajuns", city: "Lafayette", state: "LA", year: 0, conference: 7, colors: ["Vermilion Red","White","#CE181E","#FFFFFF"], alias: "Louisiana" },
  { slug: "louisiana-monroe", name: "University of Louisiana Monroe", nickname: "Warhawks", city: "Monroe", state: "LA", year: 0, conference: 7, colors: ["Warhawk Maroon","Heritage Gold","#840029","#FDB913"], alias: "ULM" },
  { slug: "fresno-state", name: "Fresno State University", nickname: "Bulldogs", city: "Fresno", state: "CA", year: 0, conference: 5, colors: ["Cardinal Red","Fresno State Blue","#C41230","#13284C"], alias: "Fresno State" },
  { slug: "san-jose-state-", name: "San José State University", nickname: "Spartans", city: "San José", state: "CA", year: 0, conference: 10, colors: ["SJSU Blue","SJSU Gold","#0055A2","#E5A823"], alias: "SJSU" },
  { slug: "penn-state", name: "Pennsylvania State University", nickname: "Nittany Lions", city: "University Park", state: "PA", year: 0, conference: 3, colors: ["Nittany Navy","White Out","#001E44","#FFFFFF"], alias: "Penn State" },
  { slug: "syracuse", name: "Syracuse University", nickname: "Orange", city: "Syracuse", state: "NY", year: 0, conference: 1, colors: ["Syracuse Orange","Syracuse Blue","#F76900","#000E54"], alias: "Syracuse" },
  { slug: "uab", name: "University of Alabama at Birmingham", nickname: "Blazers", city: "Birmingham", state: "AL", year: 0, conference: 8, colors: ["UAB Green","UAB Gold","#1A5632","#FDB913"], alias: "UAB" },
  { slug: "memphis", name: "University of Memphis", nickname: "Tigers", city: "Memphis", state: "TN", year: 0, conference: 8, colors: ["Memphis Blue","Memphis Gray","#00498F","#9C9EA1"], alias: "Memphis" },
  { slug: "georgia-state", name: "Georgia State University", nickname: "Panthers", city: "Atlanta", state: "GA", year: 0, conference: 7, colors: ["Georgia State Blue","White","#0039A6","#FFFFFF"], alias: "Georgia State" },
  { slug: "oklahoma-state", name: "Oklahoma State University", nickname: "Cowboys", city: "Stillwater", state: "OK", year: 0, conference: 2, colors: ["Orange","Black","#FE5C00","#000000"], alias: "Oklahoma State" },
  { slug: "cincinnati", name: "University of Cincinnati", nickname: "Bearcats", city: "Cincinnati", state: "OH", year: 0, conference: 2, colors: ["UC Red","UC Black","#E00122","#000000"], alias: "Cincinnati" },
  { slug: "arkansas", name: "University of Arkansas", nickname: "Razorbacks", city: "Fayetteville", state: "AR", year: 0, conference: 4, colors: ["Razorback Red","Apple Blossom","#9D2235","#FFFFFF"], alias: "Arkansas" },
  { slug: "ohio-state", name: "Ohio State University", nickname: "Buckeyes", city: "Columbus", state: "OH", year: 1870, conference: 3, colors: ["Scarlet", "Gray", "#BA0C2F", "#A7B1B7"], alias: "Ohio State" },
  { slug: "iowa", name: "University of Iowa", nickname: "Hawkeyes", city: "Iowa City", state: "IA", year: 1855, conference: 3, colors: ["Gold", "Black", "#FFCD00", "#000000"], alias: "Iowa" },
  { slug: "iowa-state", name: "Iowa State University", nickname: "Cyclones", city: "Ames", state: "IA", year: 1858, conference: 2, colors: ["Cardinal", "Gold", "#C8102E", "#F1BE48"], alias: "Iowa State" },
  { slug: "arizona", name: "University of Arizona", nickname: "Wildcats", city: "Tucson", state: "AZ", year: 1885, conference: 2, colors: ["Arizona Red", "Arizona Blue", "#AB0520", "#0C234B"], alias: "Arizona" },
  { slug: "arizona-state", name: "Arizona State University", nickname: "Sun Devils", city: "Tempe", state: "AZ", year: 1885, conference: 2, colors: ["Maroon", "Gold", "#8C1D40", "#FFC627"], alias: "ASU" },
  { slug: "wisconsin", name: "University of Wisconsin–Madison", nickname: "Badgers", city: "Madison", state: "WI", year: 1848, conference: 3, colors: ["Badger Red", "White", "#C5050C", "#FFFFFF"], alias: "Wisconsin" },
  { slug: "kansas", name: "University of Kansas", nickname: "Jayhawks", city: "Lawrence", state: "KS", year: 1865, conference: 2, colors: ["Crimson", "Kansas Blue", "#E8000D", "#0051BA"], alias: "Kansas" },
  { slug: "kansas-state", name: "Kansas State University", nickname: "Wildcats", city: "Manhattan", state: "KS", year: 1863, conference: 2, colors: ["Royal Purple", "White", "#512888", "#FFFFFF"], alias: "K-State" },
  { slug: "texas", name: "University of Texas at Austin", nickname: "Longhorns", city: "Austin", state: "TX", year: 1883, conference: 4, colors: ["Burnt Orange", "White", "#BF5700", "#FFFFFF"], alias: "Texas" },
  { slug: "oklahoma", name: "University of Oklahoma", nickname: "Sooners", city: "Norman", state: "OK", year: 1890, conference: 4, colors: ["Oklahoma Crimson", "White", "#841617", "#FFFFFF"], alias: "OU" },
  { slug: "pittsburgh", name: "University of Pittsburgh", nickname: "Panthers", city: "Pittsburgh", state: "PA", year: 1787, conference: 1, colors: ["Pitt Royal", "Pitt Gold", "#003594", "#FFB81C"], alias: "Pitt" },
  { slug: "west-virginia", name: "West Virginia University", nickname: "Mountaineers", city: "Morgantown", state: "WV", year: 1867, conference: 2, colors: ["Gold", "Blue", "#EEAA00", "#002855"], alias: "WVU" },
  { slug: "texas-am", name: "Texas A&M University", nickname: "Aggies", city: "College Station", state: "TX", year: 1876, conference: 4, colors: ["Aggie Maroon", "White", "#500000", "#FFFFFF"], alias: "Texas A&M" },
  { slug: "northwestern", name: "Northwestern University", nickname: "Wildcats", city: "Evanston", state: "IL", year: 1851, conference: 3, colors: ["Northwestern Purple", "White", "#4E2A84", "#FFFFFF"], alias: "Northwestern" },
  { slug: "illinois", name: "University of Illinois Urbana-Champaign", nickname: "Fighting Illini", city: "Champaign", state: "IL", year: 1867, conference: 3, colors: ["Illini Orange", "Illini Blue", "#FF5F05", "#13294B"], alias: "Illinois" },
  { slug: "clemson", name: "Clemson University", nickname: "Tigers", city: "Clemson", state: "SC", year: 1889, conference: 1, colors: ["Orange", "Purple", "#F56600", "#522D80"], alias: "Clemson" },
  { slug: "florida-state", name: "Florida State University", nickname: "Seminoles", city: "Tallahassee", state: "FL", year: 1851, conference: 1, colors: ["Garnet", "Gold", "#782F40", "#CEB888"], alias: "FSU" },
  { slug: "duke", name: "Duke University", nickname: "Blue Devils", city: "Durham", state: "NC", year: 1838, conference: 1, colors: ["Blue", "White", "#012169", "#FFFFFF"], alias: "Duke" },
  { slug: "boston-college", name: "Boston College", nickname: "Eagles", city: "Chestnut Hill", state: "MA", year: 1863, conference: 1, colors: ["Maroon", "Gold", "#8C2232", "#DBCCA6"], alias: "BC" },
  { slug: "brigham-young", name: "Brigham Young University", nickname: "Cougars", city: "Provo", state: "UT", year: 1875, conference: 2, colors: ["Blue", "White", "#002E5D", "#FFFFFF"], alias: "BYU" },
  { slug: "utah", name: "University of Utah", nickname: "Utes", city: "Salt Lake City", state: "UT", year: 1850, conference: 2, colors: ["Red", "White", "#BE0000", "#FFFFFF"], alias: "Utah" },
  { slug: "baylor", name: "Baylor University", nickname: "Bears", city: "Waco", state: "TX", year: 1845, conference: 2, colors: ["Green", "Gold", "#154734", "#FFB81C"], alias: "Baylor" },
  { slug: "minnesota", name: "University of Minnesota", nickname: "Golden Gophers", city: "Minneapolis", state: "MN", year: 1851, conference: 3, colors: ["Maroon", "Gold", "#6D001F", "#FFCC33"], alias: "Minnesota" },
  { slug:"alabama", name:"University of Alabama", nickname:"Crimson Tide", city:"Tuscaloosa", state:"AL", year:1831, conference: 4, colors:["Crimson Flame","Victory White","#9E1B32","#FFFFFF"], alias:"alabama" },
  { slug:"auburn", name:"Auburn University", nickname:"Tigers", city:"Auburn", state:"AL", year:1856, conference: 4, colors:["Auburn Orange","Auburn Blue","#E86100","#0B2341"], alias:"auburn" },
  { slug:"florida", name:"University of Florida", nickname:"Gators", city:"Gainesville", state:"FL", year:1853, conference: 4, colors:["Core Orange","Core Blue","#FA4616","#0021A5"], alias:"florida" },
  { slug:"georgia", name:"University of Georgia", nickname:"Bulldogs", city:"Athens", state:"GA", year:1785, conference: 4, colors:["Bulldog Red","Arch Black","#BA0C2F","#000000"], alias:"georgia" },
  { slug:"kentucky", name:"University of Kentucky", nickname:"Wildcats", city:"Lexington", state:"KY", year:1865, conference: 4, colors:["Wildcat Blue","White","#0033A0","#FFFFFF"], alias:"kentucky" },
  { slug:"lsu", name:"Louisiana State University", nickname:"Tigers", city:"Baton Rouge", state:"LA", year:1860, conference: 4, colors:["LSU Purple","LSU Gold","#461D7C","#FDD023"], alias:"lsu" },
  { slug:"ole-miss", name:"University of Mississippi", nickname:"Rebels", city:"Oxford", state:"MS", year:1848, conference: 4, colors:["Lyceum Red","Oxford Blue","#CF142B","#142142"], alias:"ole-miss" },
  { slug:"mississippi-state", name:"Mississippi State University", nickname:"Bulldogs", city:"Starkville", state:"MS", year:1878, conference: 4, colors:["Maroon","White","#5D1725","#FFFFFF"], alias:"mississippi-state" },
  { slug:"missouri", name:"University of Missouri", nickname:"Tigers", city:"Columbia", state:"MO", year:1839, conference: 4, colors:["Tiger Paw Black","Mizzou Gold","#000000","#FDB719"], alias:"missouri" },
  { slug:"south-carolina", name:"University of South Carolina", nickname:"Gamecocks", city:"Columbia", state:"SC", year:1801, conference: 4, colors:["Garnet","Black","#73000A","#000000"], alias:"south-carolina" },
  { slug: "uconn", name: "University of Connecticut", nickname: "Huskies", city: "Storrs", state: "CT", year: null, conference: null, colors: ["Navy", "White", "#000E2F", "#FFFFFF"], alias: "UConn" },
  { slug:"tennessee", name:"University of Tennessee, Knoxville", nickname:"Volunteers", city:"Knoxville", state:"TN", year:1794, conference: 4, colors:["Tennessee Orange","White","#FF8200","#FFFFFF"], alias:"tennessee" },
  { slug:"vanderbilt", name:"Vanderbilt University", nickname:"Commodores", city:"Nashville", state:"TN", year:1873, conference: 4, colors:["Black","Flat Gold","#1C1C1C","#CFAE70"], alias:"vanderbilt" },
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
  { slug: "bowling-green", name: "Bowling Green State University", nickname: "Falcons", city: "Bowling Green", state: "OH", year: 1910, conference: 6, colors: ["Orange", "Brown", "#FD5000", "#4F2C1D"], alias: "bowling-green" },
  { slug: "toledo", name: "University of Toledo", nickname: "Rockets", city: "Toledo", state: "OH", year: 1872, conference: 6, colors: ["Midnight Blue", "Gold", "#003E7E", "#FFD200"], alias: "toledo" },
  { slug: "akron", name: "University of Akron", nickname: "Zips", city: "Akron", state: "OH", year: 1870, conference: 6, colors: ["Buchtel Blue", "Prezi Gold", "#070C72", "#9D9362"], alias: "akron" },
  { slug: "kent-state", name: "Kent State University", nickname: "Golden Flashes", city: "Kent", state: "OH", year: 1910, conference: 6, colors: ["Blue", "Gold", "#003976", "#EFAB00"], alias: "kent-state" },
  { slug: "miami-(ohio)", name: "Miami University (Ohio)", nickname: "RedHawks", city: "Oxford", state: "OH", year: 1809, conference: 6, colors: ["Miami Red", "White", "#C41230", "#FFFFFF"], alias: "miami-(ohio)" },
  { slug: "ohio", name: "Ohio University", nickname: "Bobcats", city: "Athens", state: "OH", year: 1804, conference: 6, colors: ["Cutler Green", "White", "#00694E", "#FFFFFF"], alias: "ohio" },
  { slug: "central-michigan", name: "Central Michigan University", nickname: "Chippewas", city: "Mount Pleasant", state: "MI", year: 1892, conference: 6, colors: ["Maroon", "Gold", "#6A0032", "#FFC82E"], alias: "central-michigan" },
  { slug: "western-michigan", name: "Western Michigan University", nickname: "Broncos", city: "Kalamazoo", state: "MI", year: 1903, conference: 6, colors: ["Gold", "Brown", "#F1C500", "#532E1F"], alias: "western-michigan" },
  { slug: "ball-state", name: "Ball State University", nickname: "Cardinals", city: "Muncie", state: "IN", year: 1918, conference: 6, colors: ["Cardinal Red", "White", "#BA0C2F", "#FFFFFF"], alias: "ball-state" },
  { slug: "northern-illinois", name: "Northern Illinois University", nickname: "Huskies", city: "DeKalb", state: "IL", year: 1895, conference: 10, colors: ["NIU Red", "Black", "#C8102E", "#000000"], alias: "northern-illinois" },
  { slug: "appalachian-state", name: "Appalachian State University", nickname: "Mountaineers", city: "Boone", state: "NC", year: 1899, conference: 7, colors: ["Black", "Gold", "#010101", "#FFCC00"], alias: "appalachian-state" },
  { slug: "georgia-southern", name: "Georgia Southern University", nickname: "Eagles", city: "Statesboro", state: "GA", year: 1906, conference: 7, colors: ["Navy", "White", "#001344", "#FFFFFF"], alias: "georgia-southern" },
  { slug: "south-alabama", name: "University of South Alabama", nickname: "Jaguars", city: "Mobile", state: "AL", year: 1963, conference: 7, colors: ["Red", "Blue", "#BF0D3E", "#00205B"], alias: "south-alabama" },
  { slug: "tulsa", name: "The University of Tulsa", nickname: "Golden Hurricane", city: "Tulsa", state: "OK", year: 1894, conference: 8, colors: ["Blue", "Flat Gold", "#003595", "#D0B787"], alias: "Tulsa" },
  { slug: "troy", name: "Troy University", nickname: "Trojans", city: "Troy", state: "AL", year: 1887, conference: 7, colors: ["TROY Cardinal", "Black", "#910039", "#000000"], alias: "troy" },
  { slug: "florida-atlantic", name: "Florida Atlantic University", nickname: "Owls", city: "Boca Raton", state: "FL", year: 1961, conference: 8, colors: ["Blue", "Red", "#003366", "#CC0000"], alias: "florida-atlantic" },
  { slug: "florida-international", name: "Florida International University", nickname: "Panthers", city: "Miami", state: "FL", year: 1965, conference: 9, colors: ["Blue", "Gold", "#081E3F", "#D1A644"], alias: "florida-international" },
  { slug: "southern-mississippi", name: "University of Southern Mississippi", nickname: "Golden Eagles", city: "Hattiesburg", state: "MS", year: 1910, conference: 7, colors: ["Black", "Gold", "#000000", "#FFAB00"], alias: "southern-mississippi" },
  { slug: "tulane", name: "Tulane University", nickname: "Green Wave", city: "New Orleans", state: "LA", year: 1834, conference: 8, colors: ["Green", "Blue", "#006747", "#418FDE"], alias: "tulane" },
  { slug: "houston", name: "University of Houston", nickname: "Cougars", city: "Houston", state: "TX", year: 1927, conference: 2, colors: ["Red", "White", "#C8102E", "#FFFFFF"], alias: "houston" },
  { slug: "rice", name: "Rice University", nickname: "Owls", city: "Houston", state: "TX", year: 1912, conference: 8, colors: ["Blue", "Gray", "#00205B", "#7C7E7F"], alias: "rice" },
  { slug: "army", name: "United States Military Academy", nickname: "Black Knights", city: "West Point", state: "NY", year: 1802, conference: 8, colors: ["Black", "Gold", null, null], alias: "army" },
  { slug: "navy", name: "United States Naval Academy", nickname: "Midshipmen", city: "Annapolis", state: "MD", year: 1845, conference: 8, colors: ["Navy Blue", "Vegas Gold", "#00225B", "#B5A67C"], alias: "navy" },
  { slug: "indiana", name: "Indiana University", nickname: "Hoosiers", city: "Bloomington", state: "IN", year: 1820, conference: 3, colors: ["Crimson", "White", "#990000", "#FFFFFF"], alias: "indiana" },
  { slug: "purdue", name: "Purdue University", nickname: "Boilermakers", city: "West Lafayette", state: "IN", year: 1869, conference: 3, colors: ["Gold", "Black", "#CFB991", "#000000"], alias: "purdue" },
  { slug: "michigan", name: "University of Michigan", nickname: "Wolverines", city: "Ann Arbor", state: "MI", year: 1817, conference: 3, colors: ["Maize", "Blue", "#FFCB05", "#00274C"], alias: "michigan" },
  { slug: "michigan-state", name: "Michigan State University", nickname: "Spartans", city: "East Lansing", state: "MI", year: 1855, conference: 3, colors: ["Spartan Green", "White", "#18453B", "#FFFFFF"], alias: "michigan-state" },
  { slug: "usc", name: "University of Southern California", nickname: "Trojans", city: "Los Angeles", state: "CA", year: 1880, conference: 3, colors: ["Cardinal", "Gold", "#990000", "#FFCC00"], alias: "usc" },
  { slug: "ucla", name: "University of California, Los Angeles", nickname: "Bruins", city: "Los Angeles", state: "CA", year: 1919, conference: 3, colors: ["UCLA Blue", "UCLA Gold", "#2774AE", "#FFD100"], alias: "ucla" },
  { slug: "smu", name: "Southern Methodist University", nickname: "Mustangs", city: "Dallas", state: "TX", year: 1911, conference: 1, colors: ["SMU Blue", "SMU Red", "#354CA1", "#CC0035"], alias: "smu" },
  { slug: "tcu", name: "Texas Christian University", nickname: "Horned Frogs", city: "Fort Worth", state: "TX", year: 1873, conference: 2, colors: ["Horned Frog Purple", "White", "#4D1979", "#FFFFFF"], alias: "tcu" },
  { slug: "ucf", name: "University of Central Florida", nickname: "Knights", city: "Orlando", state: "FL", year: 1963, conference: 2, colors: ["Black", "Bold Gold", "#000000", "#EDB80D"], alias: "ucf" },
  { slug: "usf", name: "University of South Florida", nickname: "Bulls", city: "Tampa", state: "FL", year: 1956, conference: 8, colors: ["USF Green", "USF Gold", "#006747", "#CFC493"], alias: "usf" },
  { slug: "texas-state", name: "Texas State University", nickname: "Bobcats", city: "San Marcos", state: "TX", year: 1899, conference: 5, colors: ["Maroon", "Gold", "#501214", "#AC9155"], alias: "texas-state" },
  { slug: "utsa", name: "University of Texas at San Antonio", nickname: "Roadrunners", city: "San Antonio", state: "TX", year: 1969, conference: 8, colors: ["Orange", "Midnight", "#F15A22", "#032044"], alias: "utsa" },
  { slug: "utep", name: "University of Texas at El Paso", nickname: "Miners", city: "El Paso", state: "TX", year: 1914, conference: 10, colors: ["Orange", "Blue", "#FF8200", "#041E42"], alias: "utep" },
  { slug: "new-mexico-state", name: "New Mexico State University", nickname: "Aggies", city: "Las Cruces", state: "NM", year: 1888, conference: 9, colors: ["Aggie Crimson", "White Sands", "#8C0B42", "#FFFFFF"], alias: "new-mexico-state" },
  { slug: "nevada-reno", name: "University of Nevada, Reno", nickname: "Wolf Pack", city: "Reno", state: "NV", year: 1874, conference: 10, colors: ["Nevada Silver", "Nevada Blue", "#D8E1E9", "#143460"], alias: "nevada-reno" },
  { slug: "nevada---las-vegas", name: "University of Nevada, Las Vegas", nickname: "Rebels", city: "Las Vegas", state: "NV", year: 1957, conference: 10, colors: ["UNLV Scarlet", "Gray", "#B10202", "#666666"], alias: "nevada---las-vegas" },
  { slug: "middle-tennessee-state", name: "Middle Tennessee State University", nickname: "Blue Raiders", city: "Murfreesboro", state: "TN", year: 1911, conference: 9, colors: ["True Blue", "Midnight Murphy", "#007BC3", "#343636"], alias: "middle-tennessee-state" },
  { slug: "western-kentucky", name: "Western Kentucky University", nickname: "Hilltoppers", city: "Bowling Green", state: "KY", year: 1906, conference: 9, colors: ["WKU Red", "White", "#B01E24", "#FFFFFF"], alias: "western-kentucky" },
  ...(process.env.CTG_VISITOR_JOURNEY_QA === "1" ? [{
    slug: "sample-university", name: "Sample University", nickname: "Owls", city: "Sample City", state: "UT",
    year: 0, conference: 0, colors: ["Teal", "White", "#234448", "#FFFFFF"], alias: "Sample University",
  }] : []),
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

// The fictional school exercises the no-published-rivalry state without relying on editorial coverage gaps.
const sampleUniversity = schools.find((school) => school.SchoolSlug === "sample-university") ?? schools[0];

const experiences = ["sample-campus-walk", "sample-game-day"].map((slug, index) => ({
  experience_id: index + 1,
  experience_slug: slug,
  experience_name: index === 0 ? "Sample Campus Walk" : "Sample Game Day",
  experience_type: "Campus",
  audience_type: "All fans",
  sport_scope: "All sports",
  school_id: index === 0 ? schools[0].SchoolID : sampleUniversity.SchoolID,
  schools: index === 0 ? schools[0] : sampleUniversity,
  display_order: index,
  ctg_rating: 3,
  icon_emoji: "🎟️",
  short_description: "An example experience for the isolated preview.",
  full_description: "Sample content for checking the experience detail layout.",
  // Synthetic fixture only: exercise the source disclosure without claiming a historical citation.
  source_url: index === 0 ? "https://example.com/" : null,
  source_name: index === 0 ? "Synthetic preview link (not a research citation)" : null,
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
  {
    experience_slug: "lavell-edwards-stadium",
    experience_name: "LaVell Edwards Stadium",
    experience_type: "Stadium Experience",
    short_description: "The home of BYU football, beneath the Wasatch Mountains.",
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

const schoolFootballExperiences = footballExperienceStories.map((story, index) => {
  const school = schools.find((entry) => entry.SchoolSlug === (story.slug.startsWith("duke-") ? "duke" : "north-carolina"));
  if (!school) throw new Error(`Missing preview school for ${story.slug}`);
  const mascot = !story.slug.endsWith("old-well");
  return {
    experience_id: 20 + index, experience_slug: story.slug, experience_name: story.title,
    short_description: story.intro, full_description: story.body,
    experience_type: mascot ? "Mascot tradition" : "Campus landmark",
    sport_scope: mascot ? "Football" : "All sports",
    school_id: school.SchoolID, schools: school, display_order: index + 10,
  };
});

const additionalSchoolNames: Readonly<Record<string, string>> = {
  "utah-state": "Utah State University",
  "boise-state": "Boise State University",
  "wyoming": "University of Wyoming",
  "san-diego-state": "San Diego State University",
  "colorado-state": "Colorado State University",
  "georgia-institute-of-technology": "Georgia Institute of Technology",
  "temple": "Temple University",
  "charlotte": "University of North Carolina at Charlotte",
  "north-texas": "University of North Texas",
  "wake-forest": "Wake Forest University",
  "texas-tech": "Texas Tech University",
  "colorado": "University of Colorado Boulder",
  "rutgers": "Rutgers University",
  "maryland": "University of Maryland",
  "nebraska": "University of Nebraska–Lincoln",
  "jacksonville-state": "Jacksonville State University",
  "kennesaw-state": "Kennesaw State University",
  "liberty": "Liberty University",
  "louisiana-tech": "Louisiana Tech University",
  "missouri-state": "Missouri State University",
  "sam-houston-state": "Sam Houston State University",
  "delaware": "University of Delaware",
  "notre-dame": "University of Notre Dame",
  "eastern-michigan": "Eastern Michigan University",
  "sacramento-state": "Sacramento State University",
  "buffalo": "University at Buffalo",
  "umass": "University of Massachusetts Amherst",
  "air-force": "United States Air Force Academy",
  "north-dakota-state": "North Dakota State University",
  "hawaii": "University of Hawai‘i at Mānoa",
  "new-mexico": "University of New Mexico",
  "arkansas-state": "Arkansas State University",
  "coastal-carolina": "Coastal Carolina University",
  "james-madison": "James Madison University",
  "old-dominion": "Old Dominion University",
};

// Every canonical school must be testable in the isolated, offline QA app.
// For school profiles not previously represented by visual fixtures, use only
// the existing canonical school name. Do not invent city, nickname, colors,
// conference membership, traditions or other university facts for a screenshot.
const additionalSchoolFixtures = Object.entries(additionalSchoolNames)
  .filter(([slug]) => !schools.some((school) => school.SchoolSlug === slug))
  .map(([slug, name], index) => ({
    SchoolID: 1000 + index,
    SchoolSlug: slug,
    SchoolName: name,
    ConferenceID: null,
    conferences: null,
    Nickname: null,
    City: null,
    State: null,
    FoundingYear: null,
    SchoolColors: null,
    PrimaryColor: null,
    SecondaryColor: null,
    SchoolWideTraditions: null,
    CampusLandmarks: null,
    SchoolHistory: null,
    NotesForVisitingFans: null,
    school_aliases: [],
  }));

const existingPilotExperiences = [...returningExperiences, ...accGroupOneFootball, ...accGroupTwoExperiences, ...pac12ReturningExperiences, ...pac12NorthwestReturning, ...pac12FinalReturning, ...bigTenOpeningReturning, ...bigTenIllinoisReturning, ...bigTenMichiganReturning, ...bigTenWestReturning, ...bigTenEastReturning, ...bigTenPacificReturning, ...secOpeningReturning, ...secMiddleReturning, ...secFinalReturning, ...big12OpeningReturning, ...big12MiddleReturning, ...big12FinalReturning, ...americanOpeningReturning, ...americanCentralReturning, ...americanGulfReturning, ...americanCarolinaReturning, ...americanFloridaReturning, ...americanFinalReturning, ...sunBeltOpeningReturning, ...sunBeltCoastalGeorgiaReturning, ...sunBeltFinalReturning, ...sunBeltLouisianaReturning, ...sunBeltUlmOduReturning, ...sunBeltSouthReturning, ...macOpeningReturning, ...macI75Returning, ...macCardinalsBullsReturning, ...macMichiganReturning, ...macFinalReturning, ...cusaOpeningReturning, ...cusaNewcomersReturning, ...cusaJaxKennesawReturning, ...cusaFiuLibertyReturning, ...cusaFinalReturning, ...fbsAcademiesReturning, ...fbsAirForceWyomingReturning, ...fbsNevadaReturning, ...fbsSouthwestReturning, ...fbsCompletionReturning]
  .filter((story) => !byuExperiences.some((experience) => experience.experience_slug === story.slug))
  .map((story, index) => {
    const school = [...schools, ...additionalSchoolFixtures].find((entry) => entry.SchoolSlug === story.school);
    if (!school) throw new Error(`Missing preview school for ${story.slug}`);
    return {
      experience_id: 50 + index, experience_slug: story.slug, experience_name: story.title,
      short_description: story.intro, full_description: story.body, official_url: story.official,
      experience_type: "Campus tradition", sport_scope: story.football ? "Football" : "All sports",
      school_id: school.SchoolID, schools: school, display_order: index + 15,
    };
  });

const fresnoSchool = schools.find((school) => school.SchoolSlug === "fresno-state");
if (!fresnoSchool) throw new Error("Fresno State preview fixture school is required.");
const fresnoPhotoExperiences = [
  { experience_id: 5000, experience_slug: "fresno-state-red-tractor-entrance", experience_name: "The Red Tractor: Fresno State's Valley Welcome", short_description: "A red tractor leads the Bulldogs onto the field." },
  { experience_id: 5001, experience_slug: "fresno-state-red-wave", experience_name: "The Red Wave: Fresno State Fans Make Their Own Identity", short_description: "Fans in red gather to cheer for the Bulldogs." },
].map((story) => ({ ...story, school_id: fresnoSchool.SchoolID, schools: fresnoSchool, display_order: 4, experience_type: "Game day tradition", sport_scope: "Football" }));

export const fixtureTables = {
  conferences,
  schools: [...schools, ...additionalSchoolFixtures],
  experiences: [...experiences, ...byuExperiences, ...schoolFootballExperiences, ...existingPilotExperiences.filter((story) => !fresnoPhotoExperiences.some((entry) => entry.experience_slug === story.experience_slug)), ...fresnoPhotoExperiences],
  experience_photos: [{
    photo_id: 1,
    experience_id: 1,
    sort_order: 0,
    photo_url: "/about-hero.png",
    caption: "Existing CTG artwork used as a preview stand-in.",
    creator: "Celebrate The Game",
    license: "CTG artwork",
    featured_flag: false,
  }, ...[
  {
    "photo_id": 101,
    "experience_id": 5,
    "sort_order": 1,
    "photo_url": "/about-hero.png",
    "caption": "Existing stadium photograph A (fixture stand-in).",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": false
  },
  {
    "photo_id": 102,
    "experience_id": 5,
    "sort_order": 2,
    "photo_url": "/about-hero.png",
    "caption": "Existing stadium photograph B (fixture stand-in).",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": false
  },
  {
    "photo_id": 103,
    "experience_id": 5,
    "sort_order": 0,
    "photo_url": "/experiences/byu/lavell-edwards-stadium/go-cougs.webp",
    "caption": "GO COUGS glows across the field as blue lights fill LaVell Edwards Stadium on Dec. 18, 2026.",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": true
  },
  {
    "photo_id": 104,
    "experience_id": 5,
    "sort_order": 3,
    "photo_url": "/experiences/byu/lavell-edwards-stadium/mountain-y.webp",
    "caption": "Blue beams illuminate the Y on the Wasatch Mountains above the stadium on Dec. 18, 2026.",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": false
  },
  {
    "photo_id": 105,
    "experience_id": 5,
    "sort_order": 4,
    "photo_url": "/experiences/byu/lavell-edwards-stadium/cougar-drone.webp",
    "caption": "A cougar-shaped aerial light display appears above the stands on Dec. 18, 2026.",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": false
  },
  {
    "photo_id": 106,
    "experience_id": 5,
    "sort_order": 5,
    "photo_url": "/experiences/byu/lavell-edwards-stadium/football-drone.webp",
    "caption": "An aerial football player formation and fireworks brighten the sky on Dec. 18, 2026.",
    "creator": "Jordan Muhlestein",
    "license": "Personal Photo",
    "featured_flag": false
  }
], ...[
  {
    "photo_id": 201,
    "experience_id": 5000,
    "sort_order": 0,
    "photo_url": "/experiences/fresno-state/tractor-close.webp",
    "caption": "A bright-red tractor rolls onto the field as Fresno State football players run past.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": true
  },
  {
    "photo_id": 202,
    "experience_id": 5000,
    "sort_order": 1,
    "photo_url": "/experiences/fresno-state/tractor-band.webp",
    "caption": "Fresno State's red tractor crosses the field with the marching band nearby.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": false
  },
  {
    "photo_id": 203,
    "experience_id": 5000,
    "sort_order": 2,
    "photo_url": "/experiences/fresno-state/tractor-entrance.webp",
    "caption": "Bulldogs players take the field behind the tractor at Valley Children's Stadium.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": false
  },
  {
    "photo_id": 204,
    "experience_id": 5000,
    "sort_order": 3,
    "photo_url": "/experiences/fresno-state/tractor-race.webp",
    "caption": "Young fans race miniature tractors in the checkered end zone during a timeout.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": false
  },
  {
    "photo_id": 205,
    "experience_id": 5001,
    "sort_order": 0,
    "photo_url": "/experiences/fresno-state/red-wave.webp",
    "caption": "Fans in red watch the Bulldogs take the field at Valley Children's Stadium.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": true
  },
  {
    "photo_id": 206,
    "experience_id": 5001,
    "sort_order": 1,
    "photo_url": "/experiences/fresno-state/mariachi.webp",
    "caption": "Mariachi musicians perform in the checkered end zone during a timeout.",
    "creator": "Kimmy Sorensen",
    "license": "Used with permission",
    "featured_flag": false
  }
]],
  rivalries: [{
    RivalryID: 1,
    SchoolID: 1,
    RivalryName: "Sample rivalry",
    OpponentName: "Sample opponent",
    Description: "Example rivalry copy for reviewing the school profile.",
  }],
};

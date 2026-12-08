/**
 * Development/fixture pledge school catalog snapshot, extracted from the public
 * SchoolSlug and SchoolName columns of CTG's published school directory.
 * Snapshot date: 2026-12-07. Exactly 138 unique school slugs.
 *
 * Keep canonical slugs EXACTLY as published, including unusual punctuation.
 * This is NOT a second source of truth for live production writes. Before
 * enabling a production pledge backend, validate selections against the
 * authoritative live schools table in the same server request.
 *
 * Safe for CI/preview: names and public slugs only, no credentials or PII.
 */
export type PledgeSchoolOption = { slug: string; name: string };

export const pledgeSchoolCatalog: readonly PledgeSchoolOption[] = [
  {
    "slug": "air-force",
    "name": "Air Force Academy"
  },
  {
    "slug": "appalachian-state",
    "name": "Appalachian State University"
  },
  {
    "slug": "arizona-state",
    "name": "Arizona State University"
  },
  {
    "slug": "arkansas-state",
    "name": "Arkansas State University"
  },
  {
    "slug": "auburn",
    "name": "Auburn University"
  },
  {
    "slug": "ball-state",
    "name": "Ball State University"
  },
  {
    "slug": "baylor",
    "name": "Baylor University"
  },
  {
    "slug": "boise-state",
    "name": "Boise State University"
  },
  {
    "slug": "boston-college",
    "name": "Boston College"
  },
  {
    "slug": "bowling-green",
    "name": "Bowling Green State University"
  },
  {
    "slug": "brigham-young",
    "name": "Brigham Young University"
  },
  {
    "slug": "central-michigan",
    "name": "Central Michigan University"
  },
  {
    "slug": "clemson",
    "name": "Clemson University"
  },
  {
    "slug": "coastal-carolina",
    "name": "Coastal Carolina University"
  },
  {
    "slug": "colorado-state",
    "name": "Colorado State University"
  },
  {
    "slug": "duke",
    "name": "Duke University"
  },
  {
    "slug": "east-carolina",
    "name": "East Carolina University"
  },
  {
    "slug": "eastern-michigan",
    "name": "Eastern Michigan University"
  },
  {
    "slug": "florida-atlantic",
    "name": "Florida Atlantic University"
  },
  {
    "slug": "florida-international",
    "name": "Florida International University"
  },
  {
    "slug": "florida-state",
    "name": "Florida State University"
  },
  {
    "slug": "fresno-state",
    "name": "Fresno State (California State University-Fresno)"
  },
  {
    "slug": "georgia-institute-of-technology",
    "name": "Georgia Institute of Technology"
  },
  {
    "slug": "georgia-southern",
    "name": "Georgia Southern University"
  },
  {
    "slug": "georgia-state",
    "name": "Georgia State University"
  },
  {
    "slug": "indiana",
    "name": "Indiana University"
  },
  {
    "slug": "iowa-state",
    "name": "Iowa State University"
  },
  {
    "slug": "jacksonville-state",
    "name": "Jacksonville State University"
  },
  {
    "slug": "james-madison",
    "name": "James Madison University"
  },
  {
    "slug": "kansas-state",
    "name": "Kansas State University"
  },
  {
    "slug": "kennesaw-state",
    "name": "Kennesaw State University"
  },
  {
    "slug": "kent-state",
    "name": "Kent State University"
  },
  {
    "slug": "liberty",
    "name": "Liberty University"
  },
  {
    "slug": "lsu",
    "name": "Louisiana State University"
  },
  {
    "slug": "louisiana-tech",
    "name": "Louisiana Tech University"
  },
  {
    "slug": "marshall",
    "name": "Marshall University"
  },
  {
    "slug": "miami-(ohio)",
    "name": "Miami University (Ohio)"
  },
  {
    "slug": "michigan-state",
    "name": "Michigan State University"
  },
  {
    "slug": "middle-tennessee-state",
    "name": "Middle Tennessee State University"
  },
  {
    "slug": "mississippi-state",
    "name": "Mississippi State University"
  },
  {
    "slug": "missouri-state",
    "name": "Missouri State University"
  },
  {
    "slug": "new-mexico-state",
    "name": "New Mexico State University"
  },
  {
    "slug": "north-carolina-state",
    "name": "North Carolina State University"
  },
  {
    "slug": "north-dakota-state",
    "name": "North Dakota State University"
  },
  {
    "slug": "northern-illinois",
    "name": "Northern Illinois University"
  },
  {
    "slug": "northwestern",
    "name": "Northwestern University"
  },
  {
    "slug": "ohio-state",
    "name": "Ohio State University"
  },
  {
    "slug": "ohio",
    "name": "Ohio University"
  },
  {
    "slug": "oklahoma-state",
    "name": "Oklahoma State University"
  },
  {
    "slug": "old-dominion",
    "name": "Old Dominion University"
  },
  {
    "slug": "oregon-state",
    "name": "Oregon State University"
  },
  {
    "slug": "penn-state",
    "name": "Penn State University"
  },
  {
    "slug": "purdue",
    "name": "Purdue University"
  },
  {
    "slug": "rice",
    "name": "Rice University"
  },
  {
    "slug": "rutgers",
    "name": "Rutgers University"
  },
  {
    "slug": "sacramento-state",
    "name": "Sacramento State University"
  },
  {
    "slug": "sam-houston-state",
    "name": "Sam Houston State University"
  },
  {
    "slug": "san-diego-state",
    "name": "San Diego State University"
  },
  {
    "slug": "san-jose-state-",
    "name": "San Jose State University"
  },
  {
    "slug": "smu",
    "name": "Southern Methodist University"
  },
  {
    "slug": "stanford",
    "name": "Stanford University"
  },
  {
    "slug": "syracuse",
    "name": "Syracuse University"
  },
  {
    "slug": "temple",
    "name": "Temple University"
  },
  {
    "slug": "texas-am",
    "name": "Texas A&M University"
  },
  {
    "slug": "tcu",
    "name": "Texas Christian University"
  },
  {
    "slug": "texas-state",
    "name": "Texas State University"
  },
  {
    "slug": "texas-tech",
    "name": "Texas Tech University"
  },
  {
    "slug": "troy",
    "name": "Troy University"
  },
  {
    "slug": "tulane",
    "name": "Tulane University"
  },
  {
    "slug": "army",
    "name": "United States Military Academy (Army)"
  },
  {
    "slug": "navy",
    "name": "United States Naval Academy (Navy)"
  },
  {
    "slug": "buffalo",
    "name": "University at Buffalo"
  },
  {
    "slug": "akron",
    "name": "University of Akron"
  },
  {
    "slug": "alabama",
    "name": "University of Alabama"
  },
  {
    "slug": "uab",
    "name": "University of Alabama at Birmingham"
  },
  {
    "slug": "arizona",
    "name": "University of Arizona"
  },
  {
    "slug": "arkansas",
    "name": "University of Arkansas"
  },
  {
    "slug": "cal",
    "name": "University of California-Berkeley"
  },
  {
    "slug": "ucla",
    "name": "University of California-Los Angeles"
  },
  {
    "slug": "ucf",
    "name": "University of Central Florida"
  },
  {
    "slug": "cincinnati",
    "name": "University of Cincinnati"
  },
  {
    "slug": "colorado",
    "name": "University of Colorado"
  },
  {
    "slug": "uconn",
    "name": "University of Connecticut"
  },
  {
    "slug": "delaware",
    "name": "University of Delaware"
  },
  {
    "slug": "florida",
    "name": "University of Florida"
  },
  {
    "slug": "georgia",
    "name": "University of Georgia"
  },
  {
    "slug": "hawaii",
    "name": "University of Hawaii at Manoa"
  },
  {
    "slug": "houston",
    "name": "University of Houston"
  },
  {
    "slug": "illinois",
    "name": "University of Illinois"
  },
  {
    "slug": "iowa",
    "name": "University of Iowa"
  },
  {
    "slug": "kansas",
    "name": "University of Kansas"
  },
  {
    "slug": "kentucky",
    "name": "University of Kentucky"
  },
  {
    "slug": "louisiana",
    "name": "University of Louisiana at Lafayette"
  },
  {
    "slug": "louisiana-monroe",
    "name": "University of Louisiana at Monroe"
  },
  {
    "slug": "louisville",
    "name": "University of Louisville"
  },
  {
    "slug": "maryland",
    "name": "University of Maryland"
  },
  {
    "slug": "umass",
    "name": "University of Massachusetts Amherst"
  },
  {
    "slug": "memphis",
    "name": "University of Memphis"
  },
  {
    "slug": "miami",
    "name": "University of Miami"
  },
  {
    "slug": "michigan",
    "name": "University of Michigan"
  },
  {
    "slug": "minnesota",
    "name": "University of Minnesota"
  },
  {
    "slug": "ole-miss",
    "name": "University of Mississippi (Ole Miss)"
  },
  {
    "slug": "missouri",
    "name": "University of Missouri"
  },
  {
    "slug": "nebraska",
    "name": "University of Nebraska"
  },
  {
    "slug": "nevada---las-vegas",
    "name": "University of Nevada - Las Vegas"
  },
  {
    "slug": "nevada-reno",
    "name": "University of Nevada - Reno"
  },
  {
    "slug": "new-mexico",
    "name": "University of New Mexico"
  },
  {
    "slug": "north-carolina",
    "name": "University of North Carolina"
  },
  {
    "slug": "charlotte",
    "name": "University of North Carolina at Charlotte"
  },
  {
    "slug": "north-texas",
    "name": "University of North Texas"
  },
  {
    "slug": "notre-dame",
    "name": "University of Notre Dame"
  },
  {
    "slug": "oklahoma",
    "name": "University of Oklahoma"
  },
  {
    "slug": "oregon",
    "name": "University of Oregon"
  },
  {
    "slug": "pittsburgh",
    "name": "University of Pittsburgh"
  },
  {
    "slug": "south-alabama",
    "name": "University of South Alabama"
  },
  {
    "slug": "south-carolina",
    "name": "University of South Carolina"
  },
  {
    "slug": "usf",
    "name": "University of South Florida"
  },
  {
    "slug": "usc",
    "name": "University of Southern California"
  },
  {
    "slug": "southern-mississippi",
    "name": "University of Southern Mississippi"
  },
  {
    "slug": "tennessee",
    "name": "University of Tennessee"
  },
  {
    "slug": "texas",
    "name": "University of Texas at Austin"
  },
  {
    "slug": "utep",
    "name": "University of Texas at El Paso"
  },
  {
    "slug": "utsa",
    "name": "University of Texas at San Antonio"
  },
  {
    "slug": "toledo",
    "name": "University of Toledo"
  },
  {
    "slug": "tulsa",
    "name": "University of Tulsa"
  },
  {
    "slug": "utah",
    "name": "University of Utah"
  },
  {
    "slug": "virginia",
    "name": "University of Virginia"
  },
  {
    "slug": "washington",
    "name": "University of Washington"
  },
  {
    "slug": "wisconsin",
    "name": "University of Wisconsin-Madison"
  },
  {
    "slug": "wyoming",
    "name": "University of Wyoming"
  },
  {
    "slug": "utah-state",
    "name": "Utah State University"
  },
  {
    "slug": "vanderbilt",
    "name": "Vanderbilt University"
  },
  {
    "slug": "virginia-tech",
    "name": "Virginia Tech"
  },
  {
    "slug": "wake-forest",
    "name": "Wake Forest University"
  },
  {
    "slug": "washington-state",
    "name": "Washington State University"
  },
  {
    "slug": "west-virginia",
    "name": "West Virginia University"
  },
  {
    "slug": "western-kentucky",
    "name": "Western Kentucky University"
  },
  {
    "slug": "western-michigan",
    "name": "Western Michigan University"
  }
];

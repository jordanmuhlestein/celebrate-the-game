/**
 * SIAA archival milestones, NOT an event-sourced full-member register.
 *
 * Surviving SIAA records cannot support a definitive all-member roster for
 * every year. The represented schools are associated with a cited event only.
 * Do not feed these into getHistorySnapshot() or label them "full members".
 *
 * Sources:
 * - SEC institutional history: https://www.secsports.com/history
 * - Roger Saylor, "Southern Intercollegiate Athletic Association," 1993:
 *   https://digital.la84.org/digital/api/collection/p17103coll10/id/8041/download
 * - James Quirk, "Won-Loss History of the SIAA: 1895-1922," 2015:
 *   https://digital.la84.org/digital/collection/p17103coll10/id/18262/
 */
export type SiaaSchool = { id: string; name: string; href?: string };
export type SiaaMilestone = {
  year: number;
  title: string;
  description: string;
  schoolsLabel?: string;
  schools?: SiaaSchool[];
  sources: { label: string; url: string }[];
};
const sec = { label:"SEC: historical conference beginnings", url:"https://www.secsports.com/history" };
const saylor = {label:"Roger Saylor: SIAA historical overview (pp. 13–14)",url:"https://digital.la84.org/digital/api/collection/p17103coll10/id/8041/download"};
const quirk = {label:"James Quirk: Why early membership records remain uncertain",url:"https://digital.la84.org/digital/collection/p17103coll10/id/18262/"};
const socon = {label:"Southern Conference: historical membership account",url:"https://soconsports.com/sports/2008/6/30/177772.aspx"};
const school=(id:string,name:string,href?:string):SiaaSchool=>({id,name,...(href?{href}:{})});

export const siaaMilestones: SiaaMilestone[] = [
  {
    year:1894,
    title:"Seven schools gather in Atlanta",
    description:"Faculty representatives of seven universities organize the Southern Intercollegiate Athletic Association. William L. Dudley of Vanderbilt called the meeting. The SEC's history dates the gathering December 22; historian Roger Saylor records December 21, so CTG identifies the year without treating the day as settled.",
    schoolsLabel:"Seven founding institutions",
    schools:[school("alabama","Alabama"),school("auburn","Auburn"),school("georgia","Georgia"),school("georgia-institute-of-technology","Georgia Tech"),school("north-carolina","North Carolina"),school("sewanee","Sewanee"),school("vanderbilt","Vanderbilt")],
    sources:[sec,saylor]
  },
  {
    year:1895,
    title:"A growing neighborhood of colleges",
    description:"The association expands rapidly. The SEC's retrospective lists nineteen member institutions by 1895, while Saylor's reconstruction describes a smaller initial expansion. Exact admission dates remain disputed, so the schools shown here are examples, not a complete 1895 roster.",
    schoolsLabel:"Schools named in early expansion accounts",
    schools:[school("lsu","LSU"),school("ole-miss","Ole Miss"),school("mississippi-state","Mississippi State"),school("tennessee","Tennessee"),school("texas","Texas"),school("tulane","Tulane")],
    sources:[sec,saylor,quirk]
  },
  {
    year:1896,
    title:"The first conference track championship",
    description:"The SIAA's faculty-led rules and championships reach beyond football. Vanderbilt hosts the association's first track championship on May 15, an early example of Southern institutions organizing competition together.",
    schoolsLabel:"Host institution",
    schools:[school("vanderbilt","Vanderbilt")],
    sources:[sec]
  },
  {
    year:1915,
    title:"The freshman-eligibility question",
    description:"Larger and smaller institutions disagree about a rule restricting first-year students from intercollegiate competition. Some larger schools organize a Southern Intercollegiate Conference grouping, but initially remain SIAA members; this was not yet the full separation that followed later.",
    sources:[saylor]
  },
  {
    year:1921,
    title:"Fourteen SIAA schools establish the Southern Conference",
    description:"Representatives from fourteen of the SIAA's thirty member institutions meet in Atlanta on February 25, 1921, to establish a new Southern league. Their shared goal is more practical competition between universities with similar athletic ambitions. The Southern Conference's official history lists all fourteen as SIAA members, and the original association continues after this separation.",
    schoolsLabel:"All fourteen founding institutions, from the SIAA",
    schools:[school("alabama","Alabama"),school("auburn","Auburn"),school("clemson","Clemson"),school("georgia","Georgia"),school("georgia-institute-of-technology","Georgia Tech"),school("kentucky","Kentucky"),school("maryland","Maryland"),school("mississippi-state","Mississippi State"),school("north-carolina","North Carolina"),school("north-carolina-state","NC State"),school("tennessee","Tennessee"),school("virginia","Virginia"),school("virginia-tech","Virginia Tech"),school("washington-and-lee","Washington and Lee")],
    sources:[socon,saylor]
  },
  {
    year:1922,
    title:"Six more schools embrace the new league",
    description:"Florida, LSU, Ole Miss, South Carolina, Tulane and Vanderbilt join the Southern Conference. According to Saylor's account, most overlapping SIAA affiliations end after the 1922 season, not at the moment those institutions first associate with the Southern Conference.",
    schoolsLabel:"Six SIAA schools joining the Southern Conference",
    schools:[school("florida","Florida"),school("lsu","LSU"),school("ole-miss","Ole Miss"),school("south-carolina","South Carolina"),school("tulane","Tulane"),school("vanderbilt","Vanderbilt")],
    sources:[sec,saylor]
  },
  {
    year:1923,
    title:"The SIAA continues—not as an empty conference",
    description:"With most large universities now competing in the Southern Conference, the SIAA survives as a smaller-college association. Schools such as Mercer, Centre, Louisville, Wofford and Mississippi College help carry its traditions into another era. This is a sample of documented institutions, not the entire 1923 roster.",
    schoolsLabel:"Examples of schools in the later SIAA",
    schools:[school("mercer","Mercer"),school("centre","Centre College","https://www.centre.edu/"),school("louisville","Louisville"),school("wofford","Wofford"),school("mississippi-college","Mississippi College","https://www.mc.edu/")],
    sources:[saylor,quirk]
  },
  {
    year:1925,
    title:"State-supported schools find a place",
    description:"Saylor reports that Louisiana Tech and Southwestern Louisiana (today Louisiana) were admitted after previously unsuccessful applications. Western Kentucky's acceptance followed for 1926. The association continued to change well after the celebrated early split.",
    schoolsLabel:"Institutions discussed in this expansion",
    schools:[school("louisiana-tech","Louisiana Tech"),school("louisiana","Louisiana"),school("western-kentucky","Western Kentucky")],
    sources:[saylor]
  },
  {
    year:1932,
    title:"The early Dixie Conference takes shape",
    description:"Nine schools are identified in a formation-era Dixie Conference grouping, including Birmingham-Southern, Centre, Chattanooga, Howard (today Samford), Mercer, Millsaps, Mississippi College, Rhodes and Spring Hill. Not all immediately resign from the SIAA, and some later return. This is a branching story, not a simple single-day roster subtraction.",
    schoolsLabel:"Examples of institutions associated with the Dixie formation",
    schools:[school("chattanooga","Chattanooga"),school("samford","Howard (now Samford)"),school("mercer","Mercer"),school("millsaps","Millsaps College","https://www.millsaps.edu/"),school("centre","Centre College","https://www.centre.edu/")],
    sources:[saylor]
  },
  {
    year:1936,
    title:"The Citadel and Furman move to the SoCon",
    description:"The Citadel and Furman conclude their SIAA years and join the Southern Conference, adding another connection between the two Southern athletic histories. Saylor also identifies Emory & Henry as a new SIAA member in Virginia during this period.",
    schoolsLabel:"Institutions named in this transition",
    schools:[school("citadel","The Citadel"),school("furman","Furman"),school("emory-and-henry","Emory & Henry","https://www.ehc.edu/")],
    sources:[saylor]
  },
  {
    year:1942,
    title:"The final wartime chapter",
    description:"The SIAA continued into the World War II years but was not reconstituted after the war. By 1948, former members had spread among several regional conferences. The exact final meeting and school-by-school closing roster cannot be established from these surviving summaries.",
    sources:[saylor,quirk]
  }
];

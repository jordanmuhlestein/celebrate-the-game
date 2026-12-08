/**
 * Separate archival histories for two distinct athletic associations named
 * "Dixie Conference" (circa 1930 and 1948). Their historic names are retained
 * solely for factual reference.
 *
 * Source reviews:
 *   Saylor (1993), Southern Intercollegiate Athletic Association, p.14:
 *   https://digital.la84.org/digital/api/collection/p17103coll10/id/8041/download
 *   Millsaps College catalog (1933–34), Athletics (p.47):
 *   https://divinityarchive.com/bitstream/handle/11258/4229/millsapscollegec1934mill.pdf
 *   1948 contemporary newspaper extracts, archived by NoleFan:
 *   https://www.nolefan.org/summary/fsu_dixie.html
 *   FSU Athletics, official conference records:
 *   https://seminoles.com/documents/download/2023/6/25/Record-Book-With-covers.pdf
 *   Samford Athletics, 2008 Southern Conference announcement:
 *   https://samfordsports.com/news/2008/6/30/070108aaa_338
 *
 * These are events and selected institutions, NOT full reconstructed member
 * counts after the founding year. Do not use the full roster delta API.
 */
export type DixieInstitution = { id: string; name: string; href?: string };
export type DixieSource = { label: string; url: string };
export type DixieEvent = {
  year: number;
  title: string;
  note: string;
  schoolsLabel?: string;
  schools?: DixieInstitution[];
  sources: DixieSource[];
};
export type DixieHistory = {
  slug: "dixie-1930" | "dixie-1948";
  title: string;
  years: string;
  subtitle: string;
  foundingNote: string;
  events: DixieEvent[];
};
const s=(id:string,name:string,href?:string):DixieInstitution=>({id,name,...(href?{href}:{})});
const saylor={label:"Roger Saylor: SIAA historical reconstruction, p. 14",url:"https://digital.la84.org/digital/api/collection/p17103coll10/id/8041/download"};
const samford={label:"Samford Athletics: institutional Dixie Conference history",url:"https://samfordsports.com/news/2008/6/30/070108aaa_338"};
const samfordFootball={label:"Samford Athletics: 1936 Dixie football championship",url:"https://samfordsports.com/news/2022/11/17/samford-football-set-to-host-mercer-on-senior-day"};
const millsaps={label:"Millsaps College 1933–34 catalog: Athletics",url:"https://divinityarchive.com/bitstream/handle/11258/4229/millsapscollegec1934mill.pdf?isAllowed=y&sequence=1"};
const contemporary={label:"1948–50 newspaper reports preserved in the Florida State archive",url:"https://www.nolefan.org/summary/fsu_dixie.html"};
const fsuRecords={label:"Florida State Athletics: Dixie Conference tournament record",url:"https://seminoles.com/documents/download/2023/6/25/Record-Book-With-covers.pdf"};
const fsuGolf={label:"Florida State Athletics: Dixie Conference golf history",url:"https://seminoles.com/news/2024/3/26/mens-golf-mens-golf-wins-valspar-collegiate-invitational"};
const fsuTennis={label:"Florida State Athletics: Dixie Conference tennis history",url:"https://seminoles.com/documents/download/2023/6/26/20a41060-2009-10-mens-tennis-media-guide.pdf"};
const mercerRecords={label:"Mercer Athletics: 2023–24 basketball media guide, 1953–54 season",url:"https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/mercer.sidearmsports.com/documents/2023/11/21/Men_s_Basketball_2023-24_Media_Guide.pdf"};
const samfordRecords={label:"Samford Athletics: 2025–26 basketball fact book, 1952–53 season",url:"https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/samford.sidearmsports.com/documents/2025/9/29/mbb_fact_book.pdf"};

export const dixieHistories: Record<"dixie-1930"|"dixie-1948",DixieHistory>={
  "dixie-1930":{
    slug:"dixie-1930",
    title:"Dixie Conference (1930 era)",
    years:"1930–early 1940s",
    subtitle:"Southern smaller colleges build a more manageable athletic neighborhood",
    foundingNote:"Samford's institutional history dates the first Dixie Conference to 1930. Roger Saylor's historical review identifies nine schools associated with its 1932 formation-era group. An annual full membership register has not been independently established. This was distinct from the new Dixie Conference founded in 1948.",
    events:[
      {
        year:1930,
        title:"A new conference takes shape",
        note:"A group of Southern smaller colleges organizes a new scheduling and championship association. Samford, then Howard College, remembers itself as an original member. Exact charter-versus-first-competition dates are not consistent across retrospective accounts.",
        schoolsLabel:"An original institution named by its own athletics department — not the full founding roster",
        schools:[s("samford","Howard College (now Samford)")],
        sources:[samford,saylor]
      },
      {
        year:1932,
        title:"Nine schools in the early Dixie circle",
        note:"Historian Roger Saylor identifies nine institutions associated with the formation-era Dixie Conference, including schools in Alabama, Kentucky, Mississippi and Tennessee. Some schools also remained members of the SIAA; this was not a clean single-day transfer.",
        schoolsLabel:"Nine schools named in Saylor's formation-era account",
        schools:[s("birmingham-southern","Birmingham-Southern","https://bscsports.net/"),s("centre","Centre College","https://centrecolonels.com/"),s("chattanooga","Chattanooga"),s("samford","Howard College (now Samford)"),s("mercer","Mercer"),s("millsaps","Millsaps College","https://gomajors.com/"),s("mississippi-college","Mississippi College","https://www.gochoctaws.com/"),s("rhodes","Southwestern (now Rhodes)","https://rhodeslynx.com/"),s("spring-hill","Spring Hill College","https://shcbadgers.com/")],
        sources:[saylor,samford]
      },
      {
        year:1933,
        title:"One school, two conferences",
        note:"Millsaps College's own 1933–34 catalog names both the SIAA and Dixie Conference as its athletic affiliations. Membership did not always require an immediate break from the earlier association.",
        schoolsLabel:"Documented dual affiliation",
        schools:[s("millsaps","Millsaps College","https://gomajors.com/")],
        sources:[millsaps]
      },
      {
        year:1934,
        title:"Loyola joins the story",
        note:"Saylor reports that Loyola University New Orleans joined the early Dixie Conference two years after the nine-school formation-era grouping. This is an admission milestone, not a reconstructed full 1934 roster.",
        schoolsLabel:"Institution identified in the archival account",
        schools:[s("loyola-new-orleans","Loyola University New Orleans","https://loyolawolfpack.com/")],
        sources:[saylor]
      },
      {
        year:1936,
        title:"A championship for Howard College",
        note:"Howard College (now Samford) celebrates a Dixie Conference football championship. It is one of the school's remembered athletic achievements of the decade.",
        schoolsLabel:"Football champion",
        schools:[s("samford","Howard College (now Samford)")],
        sources:[samfordFootball]
      },
      {
        year:1942,
        title:"The wartime era closes a chapter",
        note:"World War II interrupts collegiate athletics across the region, and this first Dixie Conference fades from competition. Its name is taken up by a separately organized association in 1948; the surviving sources do not establish a precise final full roster.",
        sources:[saylor,contemporary]
      }
    ]
  },
  "dixie-1948":{
    slug:"dixie-1948",
    title:"Dixie Conference (1948–1954)",
    years:"1948–1954",
    subtitle:"Florida State and eight neighbors experiment with scholarship-free collegiate competition",
    foundingNote:"A separate conference adopted the historic Dixie name in May 1948. Contemporary reports identify nine founding institutions and a strict non-scholarship amateur code. The organization ceased operating in 1954. It should not be treated as uninterrupted continuity from the earlier 1930-era conference.",
    events:[
      {
        year:1948,
        title:"Nine schools organize a new Dixie Conference",
        note:"At a meeting in Birmingham, nine institutions establish a new athletic association that prohibits athletic financial aid. Florida State, newly returned to coeducation, is among its founders. This is a documented nine-school charter list, not an estimate.",
        schoolsLabel:"Nine founding institutions named in the May 1948 report",
        schools:[s("florida-state","Florida State"),s("samford","Howard College (now Samford)"),s("lambuth","Lambuth College","https://www.memphis.edu/"),s("mercer","Mercer"),s("millsaps","Millsaps College","https://gomajors.com/"),s("mississippi-college","Mississippi College","https://www.gochoctaws.com/"),s("oglethorpe","Oglethorpe","https://gopetrels.com/"),s("stetson","Stetson","https://gohatters.com/"),s("tampa","University of Tampa","https://www.tampaspartans.com/")],
        sources:[contemporary,fsuRecords]
      },
      {
        year:1949,
        title:"A young conference begins to find its rhythm",
        note:"Florida State's basketball and tennis records document the new league's early seasons. Contemporary summaries disagree about some 1949 membership changes; this card does not assert a complete school-by-school roster for that year.",
        schoolsLabel:"An institution documented in conference competition",
        schools:[s("florida-state","Florida State")],
        sources:[fsuRecords,fsuTennis,contemporary]
      },
      {
        year:1950,
        title:"Championships—and a decision to move on",
        note:"Florida State's golf team wins the Dixie Conference tournament on May 20. In December, the school announces that it will leave after the academic year and begin assisting athletes financially, changing its relationship with the new amateurism league.",
        schoolsLabel:"School at the center of the transition",
        schools:[s("florida-state","Florida State")],
        sources:[fsuGolf,contemporary]
      },
      {
        year:1951,
        title:"Florida State begins its independent era",
        note:"The Seminoles conclude Dixie Conference participation after the 1950–51 season, then chart a new independent course. The university's own basketball and tennis records verify its Dixie-era competition through 1951.",
        schoolsLabel:"Departing institution",
        schools:[s("florida-state","Florida State")],
        sources:[fsuRecords,fsuTennis,contemporary]
      },
      {
        year:1953,
        title:"Another championship for Howard College",
        note:"Howard College, now Samford, wins the 1952–53 Dixie Conference men's basketball tournament. Its own record book preserves the season and championship.",
        schoolsLabel:"Documented basketball champion",
        schools:[s("samford","Howard College (now Samford)")],
        sources:[samfordRecords]
      },
      {
        year:1954,
        title:"Mercer celebrates a Dixie basketball title",
        note:"The Bears win the 1953–54 Dixie Conference basketball tournament. Mercer's official season-by-season record preserves its six conference victories and the championship.",
        schoolsLabel:"Documented basketball champion",
        schools:[s("mercer","Mercer")],
        sources:[mercerRecords]
      },
      {
        year:1954,
        title:"The second Dixie Conference closes",
        note:"After the departure of Florida State and changes among its smaller-college members, the association disbands in December 1954. Its surviving historical record is a reminder that a conference can have a brief life and still leave enduring stories.",
        sources:[samford,contemporary]
      }
    ]
  }
};

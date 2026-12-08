/**
 * Effective conference membership histories. School IDs use CTG SchoolSlug where available.
 * Historical affiliations are NOT assumed to be football affiliations.
 * Every change carries a primary institutional/conference source. Announcement dates are not
 * automatically counted as effective membership dates.
 * A timeline is visible only after its source-backed roster has been reviewed.
 */
export type HistoryMember = { id: string; name: string; href?: string; football?: "independent" | "none" | "only" };
export type HistoryMove = { id: string; name: string; to?: string; from?: string };
export type HistoryEvent = {
  year: number; date?: string; title: string; note: string;
  added?: HistoryMember[]; removed?: HistoryMove[];
  source: { label: string; url: string };
};
export type ConferenceHistory = {
  slug: string; title: string; subtitle: string; foundingNote?: string;
  events: HistoryEvent[];
};
const m = (id: string, name: string, football?: HistoryMember["football"]): HistoryMember => ({ id, name, ...(football ? {football} : {}) });
const src = (label: string, url: string) => ({ label, url });
const bigTen = src("Big Ten: About the Conference", "https://bigten.org/sports/2026/7/21/about-big-ten-conference.aspx");
const bigTenExpansion = src("Big Ten: Expansion history", "https://bigten.org/news/2025/8/29/2025-8-29-blog-big-ten-expansion-timeline-and-history-37958.aspx");
const acc = src("ACC: Membership chronology", "https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx");
const sec = src("SEC: Official history", "https://www.secsports.com/history");
const big12 = src("Big 12: Conference history", "https://big12sports.com/news/2019/7/31/big-12-conference.aspx");
const mw = src("Mountain West: Official chronology", "https://themw.com/sports/2026/5/28/chronology.aspx");
const cusa = src("Conference USA: Membership timeline", "https://conferenceusa.com/sports/2023/6/20/membership_timeline.aspx");

export const conferenceHistories: Record<string, ConferenceHistory> = {
  "big-ten": {
    slug: "big-ten", title: "Big Ten", subtitle: "From a Chicago meeting to a coast-to-coast conference",
    foundingNote: "The 1895 organizational meeting preceded the 1896 formal establishment. The early conference was known as the Western Conference; 'Big Ten' became its formal name much later.",
    events: [
      { year:1896, date:"February 8, 1896", title:"Seven universities establish the conference",
        note:"Faculty representatives built a new framework for intercollegiate athletics. Their earlier organizing meeting had taken place in 1895.",
        added:[m("illinois","Illinois"),m("chicago","Chicago"),m("michigan","Michigan"),m("minnesota","Minnesota"),m("northwestern","Northwestern"),m("purdue","Purdue"),m("wisconsin","Wisconsin")], source:bigTen },
      { year:1899,title:"Indiana and Iowa arrive",note:"The seven become nine.",added:[m("indiana","Indiana"),m("iowa","Iowa")],source:bigTen },
      { year:1908,title:"Michigan steps away",note:"Michigan temporarily withdraws amid debates over athletic regulations.",removed:[{id:"michigan",name:"Michigan"}],source:bigTen },
      { year:1912,title:"Ohio State joins",note:"Ohio State enters while Michigan is still outside the league.",added:[m("ohio-state","Ohio State")],source:bigTen },
      { year:1917,title:"Michigan returns",note:"Ten schools again share the conference; the 'Big Ten' nickname takes hold.",added:[m("michigan","Michigan")],source:bigTen },
      { year:1946,title:"Chicago's membership era ends",note:"Chicago had already withdrawn from major intercollegiate football; its formal conference withdrawal followed.",removed:[{id:"chicago",name:"Chicago"}],source:bigTenExpansion },
      { year:1953,title:"Michigan State's Big Ten competition begins",note:"Michigan State's admission was approved in 1949. The NCAA football alignment record dates conference competition to 1953.",added:[m("michigan-state","Michigan State")],source:src("NCAA FBS/FCS Conference Alignment History","https://s3.amazonaws.com/fs.ncaa.org/Docs/stats/football_records/Standings.pdf") },
      { year:1993,title:"Penn State's first Big Ten athletic seasons",note:"The league approved Penn State years earlier; Big Ten athletic competition began in 1993.",added:[m("penn-state","Penn State")],source:src("NCAA FBS/FCS Conference Alignment History","https://s3.amazonaws.com/fs.ncaa.org/Docs/stats/football_records/Standings.pdf") },
      { year:2011,date:"July 1, 2011",title:"Nebraska joins",note:"A longtime Big Eight and Big 12 member begins its Big Ten chapter.",added:[m("nebraska","Nebraska")],source:bigTen },
      { year:2014,date:"July 1, 2014",title:"Maryland and Rutgers arrive",note:"The conference reaches the East Coast.",added:[m("maryland","Maryland"),m("rutgers","Rutgers")],source:bigTen },
      { year:2024,title:"Four Pacific schools join",note:"Oregon, UCLA, USC and Washington carry West Coast traditions into an 18-school Big Ten.",added:[m("oregon","Oregon"),m("ucla","UCLA"),m("usc","USC"),m("washington","Washington")],source:bigTenExpansion },
    ],
  },
  acc:{
    slug:"acc",title:"ACC",subtitle:"Seven neighbors in 1953; eighteen campuses across the country today",
    foundingNote:"ACC dates are membership-effective dates from the conference's published chronology. Georgia Tech was admitted in 1978; conference competition followed.",
    events:[
      {year:1953,date:"May 8, 1953",title:"Seven schools found the ACC",note:"Seven Southern Conference institutions form a new league around shared Atlantic Coast ties.",added:[m("clemson","Clemson"),m("duke","Duke"),m("maryland","Maryland"),m("north-carolina","North Carolina"),m("north-carolina-state","NC State"),m("south-carolina","South Carolina"),m("wake-forest","Wake Forest")],source:acc},
      {year:1953,date:"December 4, 1953",title:"Virginia makes eight",note:"Virginia is admitted later in the founding year.",added:[m("virginia","Virginia")],source:acc},
      {year:1971,date:"June 30, 1971",title:"South Carolina departs",note:"The Gamecocks begin an independent chapter before joining the SEC in 1991. Their 1971 departure should not be labeled a direct SEC transfer.",removed:[{id:"south-carolina",name:"South Carolina"}],source:acc},
      {year:1978,date:"April 3, 1978",title:"Georgia Tech is admitted",note:"The Yellow Jackets join after their years as an independent following an earlier SEC chapter.",added:[m("georgia-institute-of-technology","Georgia Tech")],source:acc},
      {year:1991,date:"July 1, 1991",title:"Florida State joins",note:"The Seminoles become the ACC's ninth institution.",added:[m("florida-state","Florida State")],source:acc},
      {year:2004,date:"July 1, 2004",title:"Miami and Virginia Tech arrive",note:"Two former Big East football rivals enter the ACC.",added:[m("miami","Miami"),m("virginia-tech","Virginia Tech")],source:acc},
      {year:2005,date:"July 1, 2005",title:"Boston College joins",note:"Boston College becomes the 12th member.",added:[m("boston-college","Boston College")],source:acc},
      {year:2013,date:"July 1, 2013",title:"Pitt, Syracuse and Notre Dame arrive",note:"Notre Dame is a full member for ACC-sponsored sports other than football, which remains independent.",added:[m("pittsburgh","Pitt"),m("syracuse","Syracuse"),m("notre-dame","Notre Dame","independent")],source:acc},
      {year:2014,date:"June 30, 2014",title:"Maryland departs",note:"Maryland leaves for the Big Ten.",removed:[{id:"maryland",name:"Maryland",to:"big-ten"}],source:acc},
      {year:2014,date:"July 1, 2014",title:"Louisville joins",note:"Louisville replaces Maryland in the 15-school lineup.",added:[m("louisville","Louisville")],source:acc},
      {year:2024,date:"July 1, 2024",title:"SMU arrives",note:"The Mustangs join from the American.",added:[m("smu","SMU")],source:acc},
      {year:2024,date:"August 2, 2024",title:"Cal and Stanford join",note:"The league spans both coasts with 18 members.",added:[m("cal","California"),m("stanford","Stanford")],source:acc}
    ]
  },
  sec:{
    slug:"sec",title:"SEC",subtitle:"From thirteen founding institutions to sixteen today",
    foundingNote:"Organized in December 1932; championships and league competition began in 1933. The SEC's official history distinguishes invitation dates from effective membership.",
    events:[
      {year:1932,date:"December 1932",title:"Thirteen schools organize the SEC",note:"A group of Southern Conference members forms a new association in Knoxville; the first championship year follows in 1933.",added:[m("alabama","Alabama"),m("auburn","Auburn"),m("florida","Florida"),m("georgia","Georgia"),m("georgia-institute-of-technology","Georgia Tech"),m("kentucky","Kentucky"),m("lsu","LSU"),m("ole-miss","Ole Miss"),m("mississippi-state","Mississippi State"),m("sewanee","Sewanee"),m("tennessee","Tennessee"),m("tulane","Tulane"),m("vanderbilt","Vanderbilt")],source:sec},
      {year:1940,date:"December 13, 1940",title:"Sewanee withdraws",note:"The original charter member ends its SEC chapter.",removed:[{id:"sewanee",name:"Sewanee"}],source:sec},
      {year:1964,date:"June 1, 1964",title:"Georgia Tech leaves",note:"Georgia Tech begins its independent era before joining the ACC in 1978.",removed:[{id:"georgia-institute-of-technology",name:"Georgia Tech"}],source:sec},
      {year:1966,date:"June 1, 1966",title:"Tulane departs",note:"The Green Wave's departure leaves a ten-member conference.",removed:[{id:"tulane",name:"Tulane"}],source:sec},
      {year:1991,date:"July 1, 1991",title:"Arkansas and South Carolina join",note:"Both begin conference membership in 1991; SEC football divisional play begins in 1992.",added:[m("arkansas","Arkansas"),m("south-carolina","South Carolina")],source:sec},
      {year:2012,date:"July 1, 2012",title:"Missouri and Texas A&M arrive",note:"The membership grows to fourteen.",added:[m("missouri","Missouri"),m("texas-am","Texas A&M")],source:sec},
      {year:2024,title:"Oklahoma and Texas join",note:"Two former Big 12 schools enter the SEC, bringing the full roster to sixteen.",added:[m("oklahoma","Oklahoma"),m("texas","Texas")],source:src("SEC: A new era of growth","https://storage.googleapis.com/secsports-prod/upload/2025/02/06/bae6ccd5-db5f-4159-8e3a-a9ec59012766.pdf")}
    ]
  },
  "mountain-west":{
    slug:"mountain-west",title:"Mountain West",subtitle:"An eight-school beginning, a changing western neighborhood",
    foundingNote:"The eight founders announced the new league in 1998; it began operations July 1, 1999. Sport-specific affiliates are distinct from full membership.",
    events:[
      {year:1999,date:"July 1, 1999",title:"Eight founders begin the Mountain West",note:"A new conference opens competition with eight western schools.",added:[m("air-force","Air Force"),m("brigham-young","BYU"),m("colorado-state","Colorado State"),m("new-mexico","New Mexico"),m("san-diego-state","San Diego State"),m("nevada---las-vegas","UNLV"),m("utah","Utah"),m("wyoming","Wyoming")],source:mw},
      {year:2005,title:"TCU joins",note:"The Horned Frogs join from Conference USA.",added:[m("tcu","TCU")],source:mw},
      {year:2011,title:"Boise State replaces two departing Utah schools",note:"Boise State joins; BYU goes independent in football and joins the WCC in other sports, while Utah joins the Pac-12.",added:[m("boise-state","Boise State")],removed:[{id:"brigham-young",name:"BYU"},{id:"utah",name:"Utah",to:"pac-12"}],source:mw},
      {year:2012,title:"Nevada, Fresno State and Hawai‘i join",note:"Nevada and Fresno State enter as full members; Hawai‘i joins for football only. TCU leaves for the Big 12.",added:[m("nevada-reno","Nevada"),m("fresno-state","Fresno State")],removed:[{id:"tcu",name:"TCU",to:"big-12"}],source:mw},
      {year:2013,title:"San José State and Utah State join",note:"The western membership changes again.",added:[m("san-jose-state-","San José State"),m("utah-state","Utah State")],source:mw},
      {year:2025,date:"July 8, 2025",title:"Grand Canyon joins",note:"A non-football university becomes a full member.",added:[m("grand-canyon","Grand Canyon","none")],source:mw},
      {year:2026,date:"July 1, 2026",title:"A new Mountain West roster",note:"UTEP, Hawai‘i and UC Davis enter as full members. Boise State, Colorado State, Fresno State, San Diego State and Utah State leave for the Pac-12. Hawai‘i previously played Mountain West football as an affiliate.",added:[m("utep","UTEP"),m("hawaii","Hawai‘i"),m("uc-davis","UC Davis","none")],removed:[{id:"boise-state",name:"Boise State",to:"pac-12"},{id:"colorado-state",name:"Colorado State",to:"pac-12"},{id:"fresno-state",name:"Fresno State",to:"pac-12"},{id:"san-diego-state",name:"San Diego State",to:"pac-12"},{id:"utah-state",name:"Utah State",to:"pac-12"}],source:mw}
    ]
  }
};

export function getHistorySnapshot(history: ConferenceHistory, index: number): HistoryMember[] {
  const members = new Map<string, HistoryMember>();
  history.events.slice(0,index+1).forEach(event => {
    event.removed?.forEach(member => members.delete(member.id));
    event.added?.forEach(member => members.set(member.id,member));
  });
  return [...members.values()].sort((a,b)=>a.name.localeCompare(b.name));
}
export function getHistoryForConference(slug: string): ConferenceHistory | undefined {
  return conferenceHistories[slug];
}

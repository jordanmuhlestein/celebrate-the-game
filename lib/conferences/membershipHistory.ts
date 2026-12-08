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
export const archivedInstitutionUrls: Record<string,string> = {
  "chicago": "https://athletics.uchicago.edu/",
  "sewanee": "https://sewaneetigers.com/",
  "jacksonville": "https://judolphins.com/",
  "new-orleans": "https://unoprivateers.com/",
  "vcu": "https://vcuathletics.com/",
  "little-rock": "https://lrtrojans.com/",
  "lamar": "https://lamarcardinals.com/",
  "utrgv": "https://goutrgv.com/",
  "denver": "https://denverpioneers.com/",
  "ut-arlington": "https://utamavs.com/",
  "wichita-state": "https://goshockers.com/",
  "butler": "https://butlersports.com/",
  "wayne-state": "https://wsuathletics.com/",
  "western-reserve": "https://case.edu/its/archives/Sports/conferences.htm",
  "depaul": "https://depaulbluedemons.com/",
  "marquette": "https://gomarquette.com/",
  "saint-louis": "https://slubillikens.com/",
  "gonzaga": "https://gozags.com/",
  "southwestern-texas": "https://www.southwesternpirates.com/",
  "phillips": "https://www.okhistory.org/publications/enc/entry.php?entry=PH005",
  "idaho": "https://govandals.com/",
  "montana": "https://gogriz.com/",
  "grand-canyon": "https://gculopes.com/",
  "uc-davis": "https://ucdavisaggies.com/"
};
const m = (id: string, name: string, football?: HistoryMember["football"]): HistoryMember => ({ id, name, ...(archivedInstitutionUrls[id] ? { href: archivedInstitutionUrls[id] } : {}), ...(football ? {football} : {}) });
const src = (label: string, url: string) => ({ label, url });
const bigTen = src("Big Ten: About the Conference", "https://bigten.org/sports/2026/7/21/about-big-ten-conference.aspx");
const bigTenExpansion = src("Big Ten: Expansion history", "https://bigten.org/news/2025/8/29/2025-8-29-blog-big-ten-expansion-timeline-and-history-37958.aspx");
const acc = src("ACC: Membership chronology", "https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx");
const sec = src("SEC: Official history", "https://www.secsports.com/news/2023/04/sec-history");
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
      { year:1949,title:"Michigan State joins the Big Ten",note:"The conference admits Michigan State in 1949. The school begins Big Ten football competition in 1953; those are separate milestones.",added:[m("michigan-state","Michigan State")],source:bigTenExpansion },
      { year:1987,title:"Big Ten becomes the formal conference name",note:"The familiar nickname is formally adopted after decades of public use.",source:bigTenExpansion },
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
      {year:1953,date:"June 14, 1953",title:"A new conference finds its name",note:"The seven founding institutions formally adopt the name Atlantic Coast Conference at a meeting in Raleigh.",source:acc},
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
      {year:1933,title:"The SEC begins competition",note:"The league crowns its first champions following the December 1932 organizational meeting.",source:sec},
      {year:1940,date:"December 13, 1940",title:"Sewanee withdraws",note:"The original charter member ends its SEC chapter.",removed:[{id:"sewanee",name:"Sewanee"}],source:sec},
      {year:1964,date:"June 1, 1964",title:"Georgia Tech leaves",note:"Georgia Tech begins its independent era before joining the ACC in 1978.",removed:[{id:"georgia-institute-of-technology",name:"Georgia Tech"}],source:sec},
      {year:1966,date:"June 1, 1966",title:"Tulane departs",note:"The Green Wave's departure leaves a ten-member conference.",removed:[{id:"tulane",name:"Tulane"}],source:sec},
      {year:1991,date:"July 1, 1991",title:"Arkansas and South Carolina join",note:"Both begin conference membership in 1991; SEC football divisional play begins in 1992.",added:[m("arkansas","Arkansas"),m("south-carolina","South Carolina")],source:sec},
      {year:2012,date:"July 1, 2012",title:"Missouri and Texas A&M arrive",note:"The membership grows to fourteen.",added:[m("missouri","Missouri"),m("texas-am","Texas A&M")],source:sec},
      {year:2024,title:"Oklahoma and Texas join",note:"Two former Big 12 schools enter the SEC, bringing the full roster to sixteen.",added:[m("oklahoma","Oklahoma"),m("texas","Texas")],source:src("SEC: A new era of growth","https://www.secsports.com/news/2024/06/sec-network-welcomes-texas-oklahoma-with-on-site-programming")}
    ]
  },
  "sun-belt":{
    slug:"sun-belt",title:"Sun Belt",subtitle:"A basketball-first conference that grew into a 14-member football neighborhood",
    foundingNote:"Founded in 1976, the Sun Belt did not sponsor FBS football until 2001. This chronology follows all-sports membership; football-only affiliates were not silently counted as full members. Records for 1991–2006 are preserved in the conference's contemporaneous official membership histories.",
    events:[
      {year:1976,title:"Six original institutions begin the Sun Belt",note:"Jacksonville, Georgia State, Charlotte, South Florida, South Alabama and New Orleans establish an ambitious basketball-first association; its first full basketball campaign follows in 1976–77.",added:[m("jacksonville","Jacksonville"),m("georgia-state","Georgia State"),m("charlotte","Charlotte"),m("usf","South Florida"),m("south-alabama","South Alabama"),m("new-orleans","New Orleans")],source:src("Sun Belt: 2004 official membership retrospective","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1979,title:"UAB and VCU join",note:"The Blazers and Rams enter the Sun Belt during its early basketball years.",added:[m("uab","UAB"),m("vcu","VCU")],source:src("Sun Belt: 2004 official membership retrospective","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1980,title:"New Orleans steps away",note:"The Privateers begin a period outside the league and will return in 1991.",removed:[{id:"new-orleans",name:"New Orleans"}],source:src("Sun Belt: Official early membership record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1981,title:"Georgia State's first chapter ends",note:"The Panthers depart; they will return in 2013.",removed:[{id:"georgia-state",name:"Georgia State"}],source:src("Sun Belt: Official early membership record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1982,title:"Old Dominion and Western Kentucky arrive",note:"Two basketball traditions join the Sun Belt.",added:[m("old-dominion","Old Dominion"),m("western-kentucky","Western Kentucky")],source:src("Sun Belt: Official early membership record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1991,title:"The Sun Belt redraws its map",note:"Arkansas State, Little Rock, Louisiana, Louisiana Tech, Lamar, UCF, UT Pan American and returning New Orleans arrive. Charlotte, Old Dominion, South Florida, UAB and VCU depart.",added:[m("arkansas-state","Arkansas State"),m("little-rock","Little Rock"),m("louisiana","Louisiana"),m("louisiana-tech","Louisiana Tech"),m("lamar","Lamar"),m("ucf","UCF"),m("utrgv","UT Pan American"),m("new-orleans","New Orleans")],removed:[{id:"charlotte",name:"Charlotte"},{id:"old-dominion",name:"Old Dominion"},{id:"usf",name:"South Florida"},{id:"uab",name:"UAB"},{id:"vcu",name:"VCU"}],source:src("Sun Belt: Official early membership record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1992,title:"UCF departs",note:"UCF's short Sun Belt membership concludes.",removed:[{id:"ucf",name:"UCF"}],source:src("Sun Belt: Official former-member record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1998,title:"FIU joins; three early members leave",note:"Florida International arrives while Jacksonville, Lamar and UT Pan American conclude their affiliations.",added:[m("florida-international","FIU")],removed:[{id:"jacksonville",name:"Jacksonville"},{id:"lamar",name:"Lamar"},{id:"utrgv",name:"UT Pan American"}],source:src("Sun Belt: Official former-member record","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:1999,title:"Denver joins",note:"The Pioneers' non-football sports enter the Sun Belt.",added:[m("denver","Denver","none")],source:src("Denver Athletics: Sun Belt membership chronology","https://denverpioneers.com/news/2010/11/11/Denver_Joining_the_WAC_in_2012_13")},
      {year:2000,title:"Middle Tennessee, North Texas and New Mexico State join",note:"Three schools expand the conference's geographic reach.",added:[m("middle-tennessee-state","Middle Tennessee"),m("north-texas","North Texas"),m("new-mexico-state","New Mexico State")],source:src("Sun Belt: Official 2004 membership roster","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:2001,title:"The Sun Belt begins FBS football; Louisiana Tech departs",note:"The conference enters the FBS football landscape; Louisiana Tech's first full membership ends.",removed:[{id:"louisiana-tech",name:"Louisiana Tech"}],source:src("Sun Belt: Official conference history","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:2005,title:"Troy joins; New Mexico State leaves",note:"The Trojans become full members after playing Sun Belt football; the Aggies depart.",added:[m("troy","Troy")],removed:[{id:"new-mexico-state",name:"New Mexico State"}],source:src("Sun Belt: Official historical membership roster","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:2006,title:"FAU and ULM join in all sports",note:"Florida Atlantic and Louisiana–Monroe become full members after earlier sport-specific affiliations.",added:[m("florida-atlantic","Florida Atlantic"),m("louisiana-monroe","ULM")],source:src("Sun Belt: ULM joins all sports in 2006","https://sunbeltsports.org/news/2004/7/16/GEN_10199.aspx")},
      {year:2010,title:"New Orleans withdraws",note:"The Privateers leave amid institutional budget challenges, returning to independent competition before joining the Southland.",removed:[{id:"new-orleans",name:"New Orleans"}],source:src("New Orleans Athletics: Conference withdrawal","https://privateersports.com/news/2010/6/28/82212.aspx")},
      {year:2012,title:"Denver heads to the WAC",note:"The Pioneers' conference affiliation changes after more than a decade in the Sun Belt.",removed:[{id:"denver",name:"Denver"}],source:src("Denver Athletics: WAC transition effective 2012","https://denverpioneers.com/news/2010/11/11/Denver_Joining_the_WAC_in_2012_13")},
      {year:2013,date:"July 1, 2013",title:"Three join; four head to Conference USA",note:"Georgia State returns, joined by Texas State and UT Arlington. FIU, Florida Atlantic, Middle Tennessee and North Texas move to Conference USA.",added:[m("georgia-state","Georgia State"),m("texas-state","Texas State"),m("ut-arlington","UT Arlington","none")],removed:[{id:"florida-international",name:"FIU",to:"cusa"},{id:"florida-atlantic",name:"Florida Atlantic",to:"cusa"},{id:"middle-tennessee-state",name:"Middle Tennessee",to:"cusa"},{id:"north-texas",name:"North Texas",to:"cusa"}],source:src("Sun Belt: Georgia State, Texas State and UT Arlington arrive","https://sunbeltsports.org/news/2013/7/1/GEN_10840.aspx")},
      {year:2014,date:"July 1, 2014",title:"App State and Georgia Southern join",note:"The Mountaineers and Eagles arrive; Western Kentucky heads to Conference USA. Idaho and New Mexico State also begin a separate football-only chapter.",added:[m("appalachian-state","Appalachian State"),m("georgia-southern","Georgia Southern")],removed:[{id:"western-kentucky",name:"Western Kentucky",to:"cusa"}],source:src("Sun Belt: 2014 expansion plan","https://sunbeltsports.org/news/2013/3/27/GEN_172.aspx")},
      {year:2016,date:"July 1, 2016",title:"Coastal Carolina arrives",note:"Coastal Carolina becomes a full member; its football team begins Sun Belt competition in 2017.",added:[m("coastal-carolina","Coastal Carolina")],source:src("Sun Belt: Coastal Carolina officially joins","https://sunbeltsports.org/news/2016/6/30/bb_0630163323.aspx?path=general")},
      {year:2022,date:"July 1, 2022",title:"Four schools arrive; two non-football members leave",note:"James Madison, Marshall, Old Dominion and Southern Miss join, helping the conference renew regional rivalries. Little Rock and UT Arlington depart.",added:[m("james-madison","James Madison"),m("marshall","Marshall"),m("old-dominion","Old Dominion"),m("southern-mississippi","Southern Miss")],removed:[{id:"little-rock",name:"Little Rock"},{id:"ut-arlington",name:"UT Arlington"}],source:src("Sun Belt: Four new members welcomed","https://sunbeltsports.org/news/2022/6/30/general-welcome-to-the-new-sun-belt-conference.aspx")},
      {year:2026,date:"July 1, 2026",title:"Louisiana Tech returns; Texas State heads west",note:"The Bulldogs return after 25 years away, and Texas State joins the Pac-12. The current league has fourteen full member institutions.",added:[m("louisiana-tech","Louisiana Tech")],removed:[{id:"texas-state",name:"Texas State",to:"pac-12"}],source:src("Sun Belt: Louisiana Tech officially welcomed","https://sunbeltsports.org/news/2026/7/1/general-sun-belt-officially-welcomes-louisiana-tech.aspx")}
    ]
  },
  aac:{
    slug:"aac",title:"American Conference",subtitle:"A new American chapter beginning in 2013, with roots in the original Big East",
    foundingNote:"The American began its present conference identity in 2013 after the Big East restructuring. The founding Big East's 1979-to-2013 basketball history is related but is not collapsed into a fictional uninterrupted American membership roster. Army and Navy are football-only members and appear as contextual affiliates, not full members.",
    events:[
      {year:2013,date:"July 1, 2013",title:"Ten schools begin the American era",note:"The Big East realignment produces the American Athletic Conference. Ten universities make up its inaugural full membership.",added:[m("ucf","UCF"),m("cincinnati","Cincinnati"),m("uconn","UConn"),m("houston","Houston"),m("louisville","Louisville"),m("memphis","Memphis"),m("rutgers","Rutgers"),m("smu","SMU"),m("usf","South Florida"),m("temple","Temple")],source:src("American: Inaugural member list","https://theamerican.org/news/2013/8/21/WVB_0821135009.aspx")},
      {year:2014,date:"July 1, 2014",title:"Three enter, two depart",note:"East Carolina, Tulane and Tulsa arrive. Louisville moves to the ACC, while Rutgers joins the Big Ten.",added:[m("east-carolina","East Carolina"),m("tulane","Tulane"),m("tulsa","Tulsa")],removed:[{id:"louisville",name:"Louisville",to:"acc"},{id:"rutgers",name:"Rutgers",to:"big-ten"}],source:src("American: Rutgers departure and 2014 arrivals","https://theamerican.org/news/2014/2/12/GEN_0212143137.aspx")},
      {year:2015,title:"Navy joins in football only",note:"The Naval Academy becomes a football-only affiliate; it is not added to the full-member school total.",source:src("American: Official conference profile","https://theamerican.org/sports/2013/6/22/ABOUT_0622134018.aspx?path=about")},
      {year:2017,date:"July 1, 2017",title:"Wichita State joins the American",note:"The Shockers become a full conference member for basketball and other sponsored sports, without football.",added:[m("wichita-state","Wichita State","none")],source:src("American: Wichita State membership","https://theamerican.org/news/2017/4/7/gen_0407172824.aspx")},
      {year:2020,date:"July 1, 2020",title:"UConn departs",note:"UConn returns to the reconstituted Big East in most sports; its football program competes independently.",removed:[{id:"uconn",name:"UConn"}],source:src("American: UConn departure agreement","https://theamerican.org/news/2019/7/26/general-american-athletic-conference-and-university-of-connecticut-reach-agreement-on-uconns-departure-from-the-american.aspx")},
      {year:2023,date:"July 1, 2023",title:"Six new schools join; three depart",note:"Charlotte, Florida Atlantic, North Texas, Rice, UAB and UTSA arrive. UCF, Cincinnati and Houston move to the Big 12.",added:[m("charlotte","Charlotte"),m("florida-atlantic","Florida Atlantic"),m("north-texas","North Texas"),m("rice","Rice"),m("uab","UAB"),m("utsa","UTSA")],removed:[{id:"ucf",name:"UCF",to:"big-12"},{id:"cincinnati",name:"Cincinnati",to:"big-12"},{id:"houston",name:"Houston",to:"big-12"}],source:src("American: Six new members welcomed","https://theamerican.org/news/2023/6/30/general-american-athletic-conference-welcomes-six-new-members.aspx")},
      {year:2024,date:"July 1, 2024",title:"SMU heads to the ACC; Army football arrives",note:"SMU becomes an ACC member. Army joins the American for football only, joining Navy in a distinctive affiliation without full conference membership.",removed:[{id:"smu",name:"SMU",to:"acc"}],source:src("American: Army officially joins for football","https://theamerican.org/news/2024/6/28/football-welcoming-army-to-the-american.aspx")},
      {year:2025,title:"The league adopts the American Conference name",note:"A refreshed visual identity shortens the public-facing name from American Athletic Conference to American Conference; membership remains unchanged.",source:src("American Conference: 2025 brand refresh","https://theamerican.org/news/2025/7/20/about-american-conference-launches-modernized-brand-identity-ahead-of-football-media-days.aspx")}
    ]
  },
  mac:{
    slug:"mac",title:"Mid-American Conference",subtitle:"From five original schools in Ohio to a Great Lakes tradition",
    foundingNote:"Founded in 1946, the MAC has distinct dates for the admission and first competition of some schools. The early chronology follows MAC institutional histories, not just modern football standings. Football-only affiliates are excluded from full membership counts.",
    events:[
      {year:1946,title:"Five schools establish the MAC",note:"Ohio, Butler, Cincinnati, Wayne University and Western Reserve begin a Midwestern conference.",added:[m("ohio","Ohio"),m("butler","Butler"),m("cincinnati","Cincinnati"),m("wayne-state","Wayne University (Wayne State)"),m("western-reserve","Western Reserve")],source:src("MAC: Official conference history","https://getsomemaction.com/sports/2014/5/29/MACHistory.aspx?path=general")},
      {year:1947,title:"Miami and Western Michigan join",note:"Wayne University withdraws as Miami and Western Michigan enter the conference.",added:[m("miami-(ohio)","Miami (Ohio)"),m("western-michigan","Western Michigan")],removed:[{id:"wayne-state",name:"Wayne University (Wayne State)"}],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1950,title:"Toledo joins; Butler departs",note:"The Rockets enter the MAC as the Bulldogs conclude their membership.",added:[m("toledo","Toledo")],removed:[{id:"butler",name:"Butler"}],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1951,title:"Kent State joins",note:"Kent State becomes a conference member.",added:[m("kent-state","Kent State")],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1952,title:"Bowling Green and Marshall arrive",note:"The Falcons and Thundering Herd become part of the MAC.",added:[m("bowling-green","Bowling Green"),m("marshall","Marshall")],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1953,title:"Cincinnati departs",note:"The Bearcats' first MAC chapter concludes.",removed:[{id:"cincinnati",name:"Cincinnati"}],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1955,title:"Western Reserve withdraws",note:"The conference's early Cleveland-area member concludes its membership.",removed:[{id:"western-reserve",name:"Western Reserve"}],source:src("Case Western Reserve University archives","https://case.edu/its/archives/Sports/conferences.htm")},
      {year:1969,title:"Marshall leaves the MAC",note:"Marshall's first MAC membership ends.",removed:[{id:"marshall",name:"Marshall"}],source:src("MAC: Institutional membership chronology","https://getsomemaction.com/hof.aspx?hof=60")},
      {year:1971,title:"Two Michigan schools arrive",note:"Central Michigan and Eastern Michigan join Western Michigan in the MAC.",added:[m("central-michigan","Central Michigan"),m("eastern-michigan","Eastern Michigan")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1973,title:"Ball State joins",note:"Ball State becomes part of the Mid-American Conference.",added:[m("ball-state","Ball State")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1975,title:"Northern Illinois joins",note:"The Huskies begin their first MAC chapter.",added:[m("northern-illinois","Northern Illinois")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1986,title:"Northern Illinois leaves",note:"The Huskies spend a period outside the conference before later returning.",removed:[{id:"northern-illinois",name:"Northern Illinois"}],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1992,title:"Akron joins",note:"The Zips become the MAC's newest full member.",added:[m("akron","Akron")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1997,title:"Northern Illinois and Marshall return",note:"Both schools begin new chapters with the MAC.",added:[m("northern-illinois","Northern Illinois"),m("marshall","Marshall")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:1998,title:"Buffalo joins",note:"The Bulls become a full conference member.",added:[m("buffalo","Buffalo")],source:src("MAC: Member schools and admission years","https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general")},
      {year:2005,title:"Marshall heads to Conference USA",note:"The Thundering Herd begin a new era in Conference USA.",removed:[{id:"marshall",name:"Marshall",to:"cusa"}],source:src("MAC: Official history","https://getsomemaction.com/sports/2014/5/29/MACHistory.aspx?path=general")},
      {year:2025,date:"July 1, 2025",title:"UMass returns to the MAC as a full member",note:"The Minutemen previously played MAC football as an affiliate from 2012 to 2015, but this is their first full membership.",added:[m("umass","UMass")],source:src("UMass Athletics: Conference membership announcement","https://umassathletics.com/sports/2025/6/25/massachusetts-officially-joins-the-mac")},
      {year:2026,date:"July 1, 2026",title:"Northern Illinois begins a new chapter",note:"The Huskies depart as a full MAC member and join the Horizon League for most sports, while moving football to the Mountain West.",removed:[{id:"northern-illinois",name:"Northern Illinois",to:"horizon"}],source:src("Northern Illinois: Conference transition","https://niuhuskies.com/news/2026/7/1/baseball-niu-athletics-enters-new-era.aspx")}
    ]
  },
  cusa:{
    slug:"cusa",title:"Conference USA",subtitle:"A 1995 coalition of cities and schools that keeps finding new neighbors",
    foundingNote:"Conference USA was established in April 1995. Some founding institutions began competition in later seasons; football-only affiliates are separate from the full-member list. The league's own membership timeline is the principal source.",
    events:[
      {year:1995,date:"April 24, 1995",title:"Twelve institutions establish Conference USA",note:"A new multi-sport conference is announced in Chicago.",added:[m("charlotte","Charlotte"),m("cincinnati","Cincinnati"),m("depaul","DePaul","none"),m("houston","Houston"),m("louisville","Louisville"),m("marquette","Marquette","none"),m("memphis","Memphis"),m("saint-louis","Saint Louis","none"),m("southern-mississippi","Southern Miss"),m("tulane","Tulane"),m("uab","UAB"),m("usf","South Florida")],source:cusa},
      {year:1996,title:"Houston begins Conference USA competition",note:"Houston was a charter member when the league was announced in 1995; its first year of athletic competition in CUSA follows in 1996.",source:cusa},
      {year:2001,title:"East Carolina and TCU begin full conference competition",note:"Both had previously been affiliated in specific sports; this card marks full multi-sport competition.",added:[m("east-carolina","East Carolina"),m("tcu","TCU")],source:cusa},
      {year:2005,title:"Six new members arrive",note:"Marshall, Rice, SMU, Tulsa, UCF and UTEP enter. Eight earlier members move elsewhere, reshaping the league.",added:[m("marshall","Marshall"),m("rice","Rice"),m("smu","SMU"),m("tulsa","Tulsa"),m("ucf","UCF"),m("utep","UTEP")],removed:[{id:"charlotte",name:"Charlotte"},{id:"cincinnati",name:"Cincinnati"},{id:"depaul",name:"DePaul"},{id:"louisville",name:"Louisville"},{id:"marquette",name:"Marquette"},{id:"saint-louis",name:"Saint Louis"},{id:"usf",name:"South Florida"},{id:"tcu",name:"TCU",to:"mountain-west"}],source:cusa},
      {year:2013,title:"Eight new schools join",note:"Charlotte returns, along with FIU, Florida Atlantic, Louisiana Tech, Middle Tennessee, North Texas, Old Dominion and UTSA. Houston, Memphis, SMU and UCF leave for the American.",added:[m("charlotte","Charlotte"),m("florida-international","FIU"),m("florida-atlantic","Florida Atlantic"),m("louisiana-tech","Louisiana Tech"),m("middle-tennessee-state","Middle Tennessee"),m("north-texas","North Texas"),m("old-dominion","Old Dominion"),m("utsa","UTSA")],removed:[{id:"houston",name:"Houston",to:"aac"},{id:"memphis",name:"Memphis",to:"aac"},{id:"smu",name:"SMU",to:"aac"},{id:"ucf",name:"UCF",to:"aac"}],source:cusa},
      {year:2014,title:"Western Kentucky joins",note:"WKU arrives as East Carolina, Tulane and Tulsa join the American.",added:[m("western-kentucky","Western Kentucky")],removed:[{id:"east-carolina",name:"East Carolina",to:"aac"},{id:"tulane",name:"Tulane",to:"aac"},{id:"tulsa",name:"Tulsa",to:"aac"}],source:cusa},
      {year:2022,title:"Three schools move to the Sun Belt",note:"Marshall, Old Dominion and Southern Miss depart, renewing connections across the Southeast.",removed:[{id:"marshall",name:"Marshall",to:"sun-belt"},{id:"old-dominion",name:"Old Dominion",to:"sun-belt"},{id:"southern-mississippi",name:"Southern Miss",to:"sun-belt"}],source:src("Sun Belt: Four members officially welcomed","https://sunbeltsports.org/news/2022/6/30/general-welcome-to-the-new-sun-belt-conference.aspx")},
      {year:2023,date:"July 1, 2023",title:"A new nine-school Conference USA",note:"Jacksonville State, Liberty, New Mexico State and Sam Houston arrive; six members enter the American.",added:[m("jacksonville-state","Jacksonville State"),m("liberty","Liberty"),m("new-mexico-state","New Mexico State"),m("sam-houston-state","Sam Houston")],removed:[{id:"uab",name:"UAB",to:"aac"},{id:"charlotte",name:"Charlotte",to:"aac"},{id:"florida-atlantic",name:"Florida Atlantic",to:"aac"},{id:"north-texas",name:"North Texas",to:"aac"},{id:"rice",name:"Rice",to:"aac"},{id:"utsa",name:"UTSA",to:"aac"}],source:src("CUSA: Four new members officially welcomed","https://admin.conferenceusa.com/news/2023/6/30/general-conference-usa-officially-welcomes-four-new-members.aspx")},
      {year:2024,date:"July 1, 2024",title:"Kennesaw State joins",note:"The Owls become the tenth full member.",added:[m("kennesaw-state","Kennesaw State")],source:cusa},
      {year:2025,date:"July 1, 2025",title:"Delaware and Missouri State join",note:"The two arrivals take the membership to twelve.",added:[m("delaware","Delaware"),m("missouri-state","Missouri State")],source:src("CUSA: Delaware and Missouri State welcomed","https://admin.conferenceusa.com/news/2025/6/30/general-conference-usa-officially-welcomes-delaware-missouri-state.aspx")},
      {year:2026,date:"July 1, 2026",title:"Louisiana Tech and UTEP begin new chapters",note:"Louisiana Tech heads to the Sun Belt and UTEP to the Mountain West, leaving CUSA with ten full members.",removed:[{id:"louisiana-tech",name:"Louisiana Tech",to:"sun-belt"},{id:"utep",name:"UTEP",to:"mountain-west"}],source:src("Mountain West: Official 2026 chronology","https://themw.com/sports/2026/5/28/chronology.aspx")}
    ]
  },
  "big-12":{
    slug:"big-12",title:"Big 12",subtitle:"A partnership between Big Eight and Southwest Conference schools grows into a new national map",
    foundingNote:"The Big 12 was established in 1994 and began conference competition in 1996. Its founding was not a legal continuation of either the Big Eight or the Southwest Conference.",
    events:[
      {year:1994,date:"February 25, 1994",title:"Twelve schools found the Big 12",note:"Eight former Big Eight institutions and four former Southwest Conference schools create the new Big 12 charter; official competition begins in the 1996–97 academic year.",added:[m("baylor","Baylor"),m("colorado","Colorado"),m("iowa-state","Iowa State"),m("kansas","Kansas"),m("kansas-state","Kansas State"),m("missouri","Missouri"),m("nebraska","Nebraska"),m("oklahoma","Oklahoma"),m("oklahoma-state","Oklahoma State"),m("texas","Texas"),m("texas-am","Texas A&M"),m("texas-tech","Texas Tech")],source:src("Big 12: 25th anniversary membership history","https://big12sports.com/news/2020/7/10/big-12-conference-commemorates-25th-anniversary.aspx")},
      {year:1996,title:"Big 12 competition begins",note:"The league's first athletic year is 1996–97, following the 1994 charter agreement.",source:src("Big 12: 25th anniversary history","https://big12sports.com/news/2020/7/10/big-12-conference-commemorates-25th-anniversary.aspx")},
      {year:2011,title:"Colorado and Nebraska depart",note:"Colorado moves to the Pac-12 and Nebraska to the Big Ten.",removed:[{id:"colorado",name:"Colorado",to:"pac-12"},{id:"nebraska",name:"Nebraska",to:"big-ten"}],source:big12},
      {year:2012,title:"A change of four schools",note:"Missouri and Texas A&M head to the SEC. TCU and West Virginia join the Big 12.",removed:[{id:"missouri",name:"Missouri",to:"sec"},{id:"texas-am",name:"Texas A&M",to:"sec"}],added:[m("tcu","TCU"),m("west-virginia","West Virginia")],source:big12},
      {year:2023,title:"Four new schools join",note:"BYU, Cincinnati, Houston and UCF enter the Big 12, expanding its reach.",added:[m("brigham-young","BYU"),m("cincinnati","Cincinnati"),m("houston","Houston"),m("ucf","UCF")],source:src("Big 12: Expansion for 2023-24","https://big12sports.com/news/2023/5/31/big-12-announces-football-early-season-and-special-date-tv-selections.aspx")},
      {year:2024,date:"August 2, 2024",title:"A new sixteen-school Big 12",note:"Texas and Oklahoma leave for the SEC; Arizona, Arizona State, Colorado and Utah join from the Pac-12. Colorado returns to a conference it helped found.",removed:[{id:"texas",name:"Texas",to:"sec"},{id:"oklahoma",name:"Oklahoma",to:"sec"}],added:[m("arizona","Arizona"),m("arizona-state","Arizona State"),m("colorado","Colorado"),m("utah","Utah")],source:src("Big 12: Four schools officially welcomed","https://big12sports.com/news/2024/8/2/big-12-officially-welcomes-arizona-arizona-state-colorado-and-utah-into-conference.aspx")}
    ]
  },
  "pac-12":{
    slug:"pac-12",title:"Pac-12",subtitle:"From the AAWU to a new nine-member Western chapter",
    foundingNote:"The Pacific Coast Conference (1915–1959) is a historical predecessor, not an uninterrupted legal continuation. The AAWU formed after the PCC dissolved in 1959; its separate founding is shown here. See the historical PCC timeline for the earlier era.",
    events:[
      {year:1959,title:"Five universities form the AAWU",note:"After the Pacific Coast Conference dissolves, Cal, Stanford, USC, UCLA and Washington form the Athletic Association of Western Universities.",added:[m("cal","California"),m("stanford","Stanford"),m("usc","USC"),m("ucla","UCLA"),m("washington","Washington")],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1962,title:"Washington State joins",note:"Washington State rejoins several familiar Pacific Coast rivals in a new conference.",added:[m("washington-state","Washington State")],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1964,title:"Oregon and Oregon State arrive",note:"Eight schools now share the league, known as the Pac-8 from 1968.",added:[m("oregon","Oregon"),m("oregon-state","Oregon State")],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1968,title:"The league adopts the Pac-8 name",note:"The Athletic Association of Western Universities is renamed the Pacific-8 Conference, reflecting its eight full members.",source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1978,date:"July 1, 1978",title:"Arizona and Arizona State join",note:"The conference grows to ten and becomes the Pac-10.",added:[m("arizona","Arizona"),m("arizona-state","Arizona State")],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:2011,date:"July 1, 2011",title:"Colorado and Utah make twelve",note:"The expanded conference begins competing as the Pac-12.",added:[m("colorado","Colorado"),m("utah","Utah")],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:2024,title:"Two schools remain",note:"Ten members depart: Arizona, Arizona State, Colorado and Utah for the Big 12; Cal and Stanford for the ACC; Oregon, UCLA, USC and Washington for the Big Ten. Oregon State and Washington State sustain the conference through the transition.",removed:[{id:"arizona",name:"Arizona",to:"big-12"},{id:"arizona-state",name:"Arizona State",to:"big-12"},{id:"colorado",name:"Colorado",to:"big-12"},{id:"utah",name:"Utah",to:"big-12"},{id:"cal",name:"California",to:"acc"},{id:"stanford",name:"Stanford",to:"acc"},{id:"oregon",name:"Oregon",to:"big-ten"},{id:"ucla",name:"UCLA",to:"big-ten"},{id:"usc",name:"USC",to:"big-ten"},{id:"washington",name:"Washington",to:"big-ten"}],source:src("Pac-12: Official league history","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:2026,date:"July 1, 2026",title:"Seven new full members join",note:"Boise State, Colorado State, Fresno State, Gonzaga, San Diego State, Texas State and Utah State join. Gonzaga is a full member without a football program.",added:[m("boise-state","Boise State"),m("colorado-state","Colorado State"),m("fresno-state","Fresno State"),m("gonzaga","Gonzaga","none"),m("san-diego-state","San Diego State"),m("texas-state","Texas State"),m("utah-state","Utah State")],source:src("Pac-12: New conference officially launches","https://pac-12.com/news/2026/6/30/general-the-new-pac-12-conference-officially-launches-with-the-addition-of-seven-full-time-members.aspx")}
    ]
  },
  swc:{
    slug:"swc",title:"Southwest Conference",subtitle:"A Texas-centered home for memorable teams and rivalries, 1914–1996",
    foundingNote:"The Southwest Conference adopted its constitution on December 8, 1914. The league's formal admission dates sometimes preceded first sport competition; Houston's early-1970s invitation preceded its 1976 football competition. The conference ceased operation in 1996.",
    events:[
      {year:1914,date:"December 8, 1914",title:"Eight institutions adopt a constitution",note:"The Southwest Intercollegiate Athletic Conference begins with eight charter institutions. Rice's early membership was provisional.",added:[m("arkansas","Arkansas"),m("baylor","Baylor"),m("oklahoma","Oklahoma"),m("oklahoma-state","Oklahoma A&M (Oklahoma State)"),m("rice","Rice"),m("southwestern-texas","Southwestern (Texas)"),m("texas","Texas"),m("texas-am","Texas A&M")],source:src("Texas State Historical Association: Southwest Conference","https://www.tshaonline.org/handbook/entries/southwest-conference")},
      {year:1917,title:"Southwestern leaves",note:"Southwestern's early founding-era membership ends following 1916 competition. Rice also briefly interrupted its membership in 1916–17, returning to conference play later.",removed:[{id:"southwestern-texas",name:"Southwestern (Texas)"},{id:"rice",name:"Rice"}],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1918,title:"SMU joins and Rice returns",note:"SMU is admitted, and Rice's short absence concludes.",added:[m("smu","SMU"),m("rice","Rice")],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1920,title:"Oklahoma departs; Phillips appears",note:"The Sooners leave the conference, while Phillips University of Enid appears for a brief membership.",removed:[{id:"oklahoma",name:"Oklahoma"}],added:[m("phillips","Phillips University")],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1921,title:"Phillips leaves",note:"The short-lived Phillips University chapter ends.",removed:[{id:"phillips",name:"Phillips University"}],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1923,title:"TCU joins",note:"The Horned Frogs enter a conference that will become their long-term home.",added:[m("tcu","TCU")],source:src("Texas State Historical Association: Southwest Conference","https://www.tshaonline.org/handbook/entries/southwest-conference")},
      {year:1926,title:"Oklahoma A&M leaves",note:"The future Oklahoma State leaves the conference after its earlier SWC period.",removed:[{id:"oklahoma-state",name:"Oklahoma A&M (Oklahoma State)"}],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1958,title:"Texas Tech begins SWC competition",note:"Texas Tech was admitted in 1956; full conference competition followed. This card follows the historical competition record rather than the earlier invitation.",added:[m("texas-tech","Texas Tech")],source:src("Texas Almanac: Southwest Conference champions","https://www.texasalmanac.com/articles/a-look-back-at-the-southwest-conference")},
      {year:1972,title:"Houston enters the Southwest Conference",note:"Houston joined in 1972; its football team began conference competition in 1976.",added:[m("houston","Houston")],source:src("Texas Tech Southwest Conference archives","https://txarchives.org/ttusw/finding_aids/00023.xml")},
      {year:1991,title:"Arkansas leaves for the SEC",note:"The Razorbacks head to the Southeastern Conference, beginning a new chapter.",removed:[{id:"arkansas",name:"Arkansas",to:"sec"}],source:src("Texas State Historical Association: Southwest Conference","https://www.tshaonline.org/handbook/entries/southwest-conference")},
      {year:1996,title:"The Southwest Conference concludes",note:"Baylor, Texas, Texas A&M and Texas Tech enter the new Big 12; Houston joins Conference USA; Rice, SMU and TCU join the Western Athletic Conference.",removed:[{id:"baylor",name:"Baylor",to:"big-12"},{id:"texas",name:"Texas",to:"big-12"},{id:"texas-am",name:"Texas A&M",to:"big-12"},{id:"texas-tech",name:"Texas Tech",to:"big-12"},{id:"houston",name:"Houston",to:"cusa"},{id:"rice",name:"Rice",to:"wac"},{id:"smu",name:"SMU",to:"wac"},{id:"tcu",name:"TCU",to:"wac"}],source:src("Texas State Historical Association: Southwest Conference","https://www.tshaonline.org/handbook/entries/southwest-conference")}
    ]
  },
  pcc:{
    slug:"pcc",title:"Pacific Coast Conference",subtitle:"The original Pacific Coast neighborhood, 1915–1959",
    foundingNote:"The PCC was dissolved in 1959. The AAWU, founded separately that year, is represented in the modern Pac-12 history; this predecessor should not be treated as a single continuous institution.",
    events:[
      {year:1915,date:"December 2, 1915",title:"Four schools found the Pacific Coast Conference",note:"At Portland's Imperial Hotel, four universities begin a shared athletic association. Conference play starts in 1916.",added:[m("cal","California"),m("washington","Washington"),m("oregon","Oregon"),m("oregon-state","Oregon State")],source:src("Pac-12 historical record: The Pacific Coast Conference","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1917,title:"Washington State joins",note:"The Cougars add another campus to the early western league.",added:[m("washington-state","Washington State")],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1918,title:"Stanford joins",note:"The conference stretches south into the Bay Area.",added:[m("stanford","Stanford")],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1922,title:"USC and Idaho arrive",note:"Membership grows to eight.",added:[m("usc","USC"),m("idaho","Idaho")],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1924,title:"Montana joins",note:"The Grizzlies become the ninth conference member.",added:[m("montana","Montana")],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1928,title:"UCLA makes ten",note:"The Bruins round out the PCC's ten-team era.",added:[m("ucla","UCLA")],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1950,title:"Montana departs",note:"Nine institutions remain in the PCC.",removed:[{id:"montana",name:"Montana"}],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")},
      {year:1959,title:"The Pacific Coast Conference dissolves",note:"The PCC concludes. A separately established five-school association, the AAWU, begins a new chapter with a link to today's Pac-12.",removed:[{id:"cal",name:"California"},{id:"washington",name:"Washington"},{id:"oregon",name:"Oregon"},{id:"oregon-state",name:"Oregon State"},{id:"washington-state",name:"Washington State"},{id:"stanford",name:"Stanford"},{id:"usc",name:"USC"},{id:"ucla",name:"UCLA"},{id:"idaho",name:"Idaho"}],source:src("Pac-12 historical record","https://pac-12.com/sports/2024/6/16/history.aspx")}
    ]
  },
  "mountain-west":{
    slug:"mountain-west",title:"Mountain West",subtitle:"An eight-school beginning, a changing western neighborhood",
    foundingNote:"The eight founders announced the new league in 1998; it began operations July 1, 1999. Sport-specific affiliates are distinct from full membership.",
    events:[
      {year:1998,date:"May 26, 1998",title:"Eight founders announce the Mountain West",note:"Eight western schools vote to create a new league, which begins operations July 1, 1999.",added:[m("air-force","Air Force"),m("brigham-young","BYU"),m("colorado-state","Colorado State"),m("new-mexico","New Mexico"),m("san-diego-state","San Diego State"),m("nevada---las-vegas","UNLV"),m("utah","Utah"),m("wyoming","Wyoming")],source:mw},
      {year:1999,date:"July 1, 1999",title:"Mountain West operations begin",note:"The new conference begins its first official academic and athletic year.",source:mw},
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

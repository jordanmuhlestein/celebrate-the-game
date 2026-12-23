/** Verified school facts used by both KYO and the main school profiles.
 * Enrollment preserves the institution's published reporting scope and term.
 * Elevation is approximate at a named campus-area reference point; never
 * imply the whole campus is at one elevation or use venue altitude instead.
 * Boundary geometry provenance is in stateMap.ts.
 */
export type Source = { label: string; href: string };
type SchoolFacts = {
  enrollment: { count: number; period: string; scope: string; approximate?: boolean; source: Source };
  motto: { text: string; translation?: string; source: Source };
  location: { state: "UT"|"DE"|"KS"|"OH"|"SC"|"AZ"; latitude: number; longitude: number; elevationFeet: number; reference: string; source: Source };
  mascot: { name: string; source: Source };
  conference: { name: string; source: Source };
  nicknameStory: { title: string; text: string; source: Source };
};
const facts: Readonly<Record<string, SchoolFacts>> = {
  "arizona": {
    mascot: {name:"Wilbur and Wilma Wildcat",source:{label:"University of Arizona: Spirit and traditions",href:"https://www.arizona.edu/campus-life/spirit-traditions"}},
    conference: {name:"Big 12",source:{label:"Big 12 membership",href:"https://big12sports.com/news/2019/7/31/big-12-conference.aspx"}},
    enrollment: {count:67714,period:"Fall 2026",scope:"All campuses, Arizona Online and UA Global Campus",source:{label:"University of Arizona: Fall enrollment",href:"https://news.arizona.edu/news/enrollment-u-sees-major-gains-academic-quality-preparedness-access-arizonans"}},
    motto: {text:"Sursum",translation:"Upwards",source:{label:"University of Arizona: The university seal",href:"https://marcom.arizona.edu/resources/presidential-assets"}},
    location: {state:"AZ",latitude:32.232672,longitude:-110.950815,elevationFeet:2440,reference:"Campus locator point · USGS 3DEP terrain",source:{label:"USGS 3D Elevation Program",href:"https://www.usgs.gov/3d-elevation-program/about-3dep-products-services"}},
    nicknameStory: {title:"When Tigers met Wildcats",text:"In 1914, a writer covering Arizona’s game against Occidental compared the team’s determination to wildcats. The nickname stuck. Years later, costumed mascots Wilbur and Wilma even celebrated their wedding at a game in 1986.",source:{label:"University of Arizona: Wildcat history",href:"https://news.arizona.edu/employee-news/look-wildcat-history-universitys-founding-homecoming-2021"}},
  },
  "brigham-young": {
    mascot:{"name": "Cosmo the Cougar", "source": {"label": "BYU Magazine: History of the Cosmos", "href": "https://magazine.byu.edu/article/history-cosmos/"}},
    conference:{"name": "Big 12", "source": {"label": "Big 12 membership", "href": "https://big12sports.com/news/2019/7/31/big-12-conference.aspx"}},
    enrollment:{count:37874,period:"Fall 2026",scope:"Daytime students",source:{label:"BYU Facts & Figures",href:"https://www.byu.edu/numbers"}},
    motto:{text:"Enter to Learn; Go Forth to Serve",source:{label:"BYU Speeches",href:"https://speeches.byu.edu/talks/kevin-j-worthen/enter-to-learn-go-forth-to-serve/"}},
    location:{state:"UT",latitude:40.248498,longitude:-111.646900,elevationFeet:4650,reference:"BYU Emergency Medical Services",source:{label:"USGS mapped feature via TopoQuest",href:"https://topoquest.com/place/utah/building/brigham-young-university-emergency-medical-services/2665443"}},
    nicknameStory:{title:"A Utah mountain cat",text:"Athletic director Eugene L. Roberts compared BYU athletes to cougars in his newspaper accounts. The university chose the name in 1923, drawing inspiration from a powerful, agile animal native to Utah.",source:{label:"BYU Magazine: History of the Cosmos",href:"https://magazine.byu.edu/article/history-cosmos/"}},
  },
  "delaware-state-university": {
    mascot:{"name": "Too Fly the Hornet", "source": {"label": "Delaware State: Homecoming", "href": "https://www.desu.edu/about/news/alumni-homecoming-fellowship-photos"}},
    conference:{"name": "MEAC", "source": {"label": "MEAC membership", "href": "https://meacsports.com/sports/2017/9/8/About%20The%20MEAC_0908173619.aspx"}},
    enrollment:{count:6623,period:"Fall 2025",scope:"University total",source:{label:"Delaware State: About",href:"https://www.desu.edu/about"}},
    motto:{text:"It All Matters",source:{label:"Delaware State: Fast Facts",href:"https://online.desu.edu/about/"}},
    location:{state:"DE",latitude:39.185668,longitude:-75.544091,elevationFeet:32,reference:"Delaware State University mapped campus point",source:{label:"USGS mapped feature via TopoQuest",href:"https://www.topoquest.com/place/delaware/school/delaware-state-university/216725"}},
    nicknameStory:{title:"The bus that became a mascot",text:"Before the Hornet became a university symbol, the football team traveled to away games in a blue bus known as the Blue Hornet. That nickname became part of Delaware State's identity.",source:{label:"Delaware State: Athletics identity history",href:"https://www.desu.edu/news/2023/08/university-unveils-new-academic-athletics-logos"}},
  },
  "kansas": {
    mascot:{"name": "Big Jay and Baby Jay", "source": {"label": "KU Admissions: Jayhawk history", "href": "https://admissions.ku.edu/blog/what-is-a-jayhawk"}},
    conference:{"name": "Big 12", "source": {"label": "Big 12 membership", "href": "https://big12sports.com/news/2019/7/31/big-12-conference.aspx"}},
    enrollment:{count:27352,period:"Fall 2026",scope:"Lawrence and Edwards campuses",source:{label:"KU Academic Success: Student Population",href:"https://academicsuccess.ku.edu/undergraduate-students-numbers"}},
    motto:{text:"Videbo visionem hanc magnam quare non comburatur rubus",translation:"I will see this great sight – why the bush is not burnt.",source:{label:"KU Department of Classics",href:"https://classics.ku.edu/latin"}},
    location:{state:"KS",latitude:38.959459,longitude:-95.243604,elevationFeet:990,reference:"Lawrence Student Union",source:{label:"USGS mapped feature via TopoQuest",href:"https://topoquest.com/place/kansas/school/university-of-kansas-lawrence-student-union/2624845"}},
    nicknameStory:{title:"A bird you won't find in nature",text:"Jayhawkers were associated with the struggle to make Kansas a free state in the 1850s. The university's mythical Jayhawk connects that history to generations of students and fans.",source:{label:"KU Admissions: What Is a Jayhawk?",href:"https://admissions.ku.edu/blog/what-is-a-jayhawk"}},
  },
  "ohio-state": {
    mascot:{"name": "Brutus Buckeye", "source": {"label": "Ohio State Biological Sciences Museum", "href": "https://u.osu.edu/biomuseum/2017/01/23/what-is-a-buckeye/"}},
    conference:{"name": "Big Ten", "source": {"label": "Big Ten membership", "href": "https://bigten.org/api/media/file/2024-25%20Women_s_Lacrosse%20Record%20Books.pdf#page=5"}},
    enrollment:{count:62010,period:"Autumn 2026",scope:"Columbus campus",source:{label:"Ohio State: Enrollment announcement",href:"https://lima.osu.edu/story/feature-enrollment-2026-09-28"}},
    motto:{text:"Disciplina in Civitatem",translation:"Education for Citizenship",source:{label:"Ohio State",href:"https://democracyinstitute.osu.edu/education-citizenship"}},
    location:{state:"OH",latitude:40.0112,longitude:-83.0442,elevationFeet:800,reference:"Ohio State Columbus weather station",source:{label:"Ohio State CFAES Weather System",href:"https://weather.cfaes.osu.edu/stationinfo.asp?id=14"}},
    nicknameStory:{title:"A seed with a familiar face",text:"Ohio's native buckeye tree bears a seed that resembles a deer's eye. The state nickname became a name for Ohio State's teams, and Brutus brings the seed to life on game day.",source:{label:"Ohio State Biological Sciences Museum",href:"https://u.osu.edu/biomuseum/2017/01/23/what-is-a-buckeye/"}},
  },
  "south-carolina": {
    mascot:{"name": "Cocky", "source": {"label": "USC: The one and only Cocky", "href": "https://www.sc.edu/uofsc/posts/2026/02/one-and-only-cocky-history-of-usc-mascot.php"}},
    conference:{"name": "SEC", "source": {"label": "SEC membership", "href": "https://www.secsports.com/news/2021/08/sec-grants-membership-to-oklahoma-texas-starting-in-2025"}},
    enrollment:{count:41650,period:"Fall 2026",scope:"Columbia campus",approximate:true,source:{label:"USC: Fall enrollment announcement",href:"https://sc.edu/uofsc/posts/2026/09/enrollment-announcement-usc-fall-2026.php"}},
    motto:{text:"Emollit mores nec sinit esse feros",translation:"Learning humanizes character and does not permit it to be cruel.",source:{label:"USC: Motto, seal and mace",href:"https://sc.edu/uofsc/posts/2024/02/remembering_the_days_motto_seal_mace_ep_78.php"}},
    location:{state:"SC",latitude:33.99164,longitude:-81.02459,elevationFeet:220,reference:"University of South Carolina climate station",source:{label:"NOAA Climate Data Online",href:"https://www.ncdc.noaa.gov/cdo-web/datasets/GHCND/stations/GHCND%3AUSC00381944/detail"}},
    nicknameStory:{title:"How Gamecocks became a name",text:"The Gamecock was the nickname of Revolutionary War figure Thomas Sumter. After a heated 1902 rivalry episode, newspapers increasingly called Carolina's teams the Gamecocks, and the name endured.",source:{label:"USC: Why are we Gamecocks?",href:"https://cms.sc.edu/uofsc/posts/2020/01/podcast-why-are-we-gamecocks.php"}},
  },
};
export function getVerifiedSchoolFacts(slug: string): SchoolFacts | undefined { return facts[slug]; }
export function formatEnrollment(fact: SchoolFacts["enrollment"]): string {return (fact.approximate?"≈ ":"")+fact.count.toLocaleString("en-US");}
export function formatElevation(fact: { elevationFeet: number }): string {return "≈ "+fact.elevationFeet.toLocaleString("en-US")+" ft";}

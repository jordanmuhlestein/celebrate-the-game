import { getPublishedBasketballRivalry, tennesseeUconnRivalry } from "@/lib/basketball/rivalry-stories";
import { teamLabels } from "@/lib/basketball/sports";
import { basketballPreviewEnabled } from "@/lib/basketball/pilot";
import type { Metadata } from "next";
import Link from "next/link";
import { allVerifiedRivalries, pilotSchools, externalRivalrySchools } from "@/lib/rivalries/verifiedPilots";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { featuredRivalryIds, rivalryNameNotes, extraRivalrySearchTerms } from "@/lib/rivalries/featuredCollection";
import { getSchoolColorPresentation, isReviewedColorSelection } from "@/lib/schoolColorPresentation";
import RivalryDirectory, { type DirectoryEntry } from "./RivalryDirectory";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "College Football Rivalries & Stories | Celebrate The Game",
  description: "Discover 40 featured rivalries and search the complete collection by school, mascot, trophy, current or historic rivalry name. Every rivalry has two sides worth celebrating.",
};

const shortNames: Record<string,string> = {
 "brigham-young":"BYU","utah":"Utah","alabama":"Alabama","auburn":"Auburn","army":"Army","navy":"Navy","air-force":"Air Force",
 "michigan":"Michigan","ohio-state":"Ohio State","texas":"Texas","oklahoma":"Oklahoma","texas-am":"Texas A&M",
 "florida":"Florida","georgia":"Georgia","georgia-institute-of-technology":"Georgia Tech","florida-state":"Florida State","miami":"Miami",
 "usc":"USC","ucla":"UCLA","clemson":"Clemson","south-carolina":"South Carolina","oregon":"Oregon","oregon-state":"Oregon State",
 "washington":"Washington","washington-state":"Washington State","michigan-state":"Michigan State","pittsburgh":"Pitt",
 "west-virginia":"West Virginia","oklahoma-state":"Oklahoma State","ole-miss":"Ole Miss","mississippi-state":"Mississippi State",
 "arizona":"Arizona","arizona-state":"Arizona State","cal":"California","stanford":"Stanford","iowa":"Iowa","iowa-state":"Iowa State",
 "nebraska":"Nebraska","kansas-state":"Kansas State","kansas":"Kansas","missouri":"Missouri","wisconsin":"Wisconsin","minnesota":"Minnesota",
 "indiana":"Indiana","purdue":"Purdue","virginia":"Virginia","virginia-tech":"Virginia Tech","appalachian-state":"Appalachian State",
 "georgia-southern":"Georgia Southern","fresno-state":"Fresno State","boise-state":"Boise State","bowling-green":"Bowling Green",
 "toledo":"Toledo","nevada---las-vegas":"UNLV","nevada-reno":"Nevada","san-jose-state-":"San José State",
 "georgia-state":"Georgia State","akron":"Akron","kent-state":"Kent State","louisiana":"Louisiana","louisiana-monroe":"UL Monroe",
 "notre-dame":"Notre Dame","boston-college":"Boston College","colorado":"Colorado","sunflower-showdown":"Sunflower Showdown",
 "new-mexico-state":"New Mexico State","utep":"UTEP","ucf":"UCF","usf":"South Florida","smu":"SMU","tcu":"TCU",
 "north-carolina":"North Carolina","north-carolina-state":"NC State","san-diego-state":"San Diego State","uc-davis":"UC Davis",
 "south-dakota-state":"South Dakota State","north-dakota-state":"North Dakota State","miami-(ohio)":"Miami (Ohio)",
 "cincinnati":"Cincinnati","hawaii":"Hawai‘i","utah-state":"Utah State","memphis":"Memphis","rice":"Rice","houston":"Houston",
 "new-mexico":"New Mexico","tulsa":"Tulsa","syracuse":"Syracuse","penn-state":"Penn State","western-kentucky":"Western Kentucky",
 "middle-tennessee-state":"Middle Tennessee","southern-mississippi":"Southern Miss","tulane":"Tulane","arkansas":"Arkansas","lsu":"LSU",
 "kentucky":"Kentucky","louisville":"Louisville","tennessee":"Tennessee","vanderbilt":"Vanderbilt","wake-forest":"Wake Forest",
 "buffalo":"Buffalo","western-michigan":"Western Michigan","central-michigan":"Central Michigan","eastern-michigan":"Eastern Michigan",
 "ball-state":"Ball State","northern-illinois":"Northern Illinois","temple":"Temple","rutgers":"Rutgers","maryland":"Maryland",
 "illinois":"Illinois","northwestern":"Northwestern","delaware":"Delaware","james-madison":"James Madison","old-dominion":"Old Dominion",
 "coastal-carolina":"Coastal Carolina","liberty":"Liberty","sam-houston-state":"Sam Houston","texas-state":"Texas State",
 "utsa":"UTSA","arkansas-state":"Arkansas State","missouri-state":"Missouri State","jacksonville-state":"Jacksonville State",
 "kennesaw-state":"Kennesaw State","sacramento-state":"Sacramento State","charlotte":"Charlotte","marshall":"Marshall",
 "east-carolina":"East Carolina","north-texas":"North Texas","uab":"UAB","florida-atlantic":"Florida Atlantic",
 "florida-international":"FIU","south-alabama":"South Alabama","troy":"Troy","louisiana-tech":"Louisiana Tech","uconn":"UConn",
 "umass":"UMass","wyoming":"Wyoming","colorado-state":"Colorado State","baylor":"Baylor","texas-tech":"Texas Tech",
 "duke":"Duke","ohio":"Ohio",
};
const mascots: Record<string,string> = {
 "brigham-young":"Cougars BYU","utah":"Utes","alabama":"Crimson Tide Bama","auburn":"Tigers","michigan":"Wolverines","ohio-state":"Buckeyes OSU",
 "army":"Black Knights West Point USMA","navy":"Midshipmen Annapolis USNA","air-force":"Falcons USAFA",
 "texas":"Longhorns UT","oklahoma":"Sooners OU","texas-am":"Aggies TAMU",
 "georgia":"Bulldogs UGA Dawgs","florida":"Gators","georgia-institute-of-technology":"Yellow Jackets GT Tech",
 "florida-state":"Seminoles FSU","miami":"Hurricanes Canes","usc":"Trojans Southern California","ucla":"Bruins",
 "clemson":"Tigers","south-carolina":"Gamecocks","oregon":"Ducks","oregon-state":"Beavers",
 "washington":"Huskies","washington-state":"Cougars Wazzu WSU","michigan-state":"Spartans MSU","pittsburgh":"Panthers Pittsburgh",
 "west-virginia":"Mountaineers WVU","oklahoma-state":"Cowboys Pokes OSU",
 "ole-miss":"Rebels Mississippi","mississippi-state":"Bulldogs MSU","arizona":"Wildcats","arizona-state":"Sun Devils ASU",
 "cal":"Golden Bears Berkeley","stanford":"Cardinal","iowa":"Hawkeyes","iowa-state":"Cyclones ISU",
 "nebraska":"Cornhuskers Huskers","kansas-state":"Wildcats K-State KSU","kansas":"Jayhawks KU","missouri":"Tigers Mizzou",
 "wisconsin":"Badgers","minnesota":"Golden Gophers Gophers","indiana":"Hoosiers IU","purdue":"Boilermakers",
 "virginia":"Cavaliers UVA","virginia-tech":"Hokies VT","appalachian-state":"Mountaineers App State",
 "georgia-southern":"Eagles","fresno-state":"Bulldogs Fresno","boise-state":"Broncos Boise",
 "bowling-green":"Falcons BGSU","toledo":"Rockets","nevada---las-vegas":"Rebels UNLV","nevada-reno":"Wolf Pack UNR",
 "san-jose-state-":"Spartans SJSU","georgia-state":"Panthers GSU",
 "akron":"Zips","kent-state":"Golden Flashes","louisiana":"Ragin Cajuns ULL","louisiana-monroe":"Warhawks ULM",
 "notre-dame":"Fighting Irish Irish ND","boston-college":"Eagles BC","colorado":"Buffaloes Buffs CU",
 "new-mexico-state":"Aggies NMSU","utep":"Miners","ucf":"Knights","usf":"Bulls South Florida",
 "smu":"Mustangs","tcu":"Horned Frogs","north-carolina":"Tar Heels UNC","north-carolina-state":"Wolfpack NCSU",
 "san-diego-state":"Aztecs SDSU","utah-state":"Aggies USU","hawaii":"Rainbow Warriors","cincinnati":"Bearcats UC",
 "penn-state":"Nittany Lions PSU","syracuse":"Orange Cuse","kentucky":"Wildcats UK","louisville":"Cardinals",
 "lsu":"Tigers Louisiana State","arkansas":"Razorbacks Hogs","tennessee":"Volunteers Vols","vanderbilt":"Commodores Vandy",
 "marshall":"Thundering Herd","east-carolina":"Pirates ECU","tulsa":"Golden Hurricane",
 "memphis":"Tigers","rice":"Owls","houston":"Cougars","western-michigan":"Broncos","central-michigan":"Chippewas","eastern-michigan":"Eagles",
 "northern-illinois":"Huskies NIU","ball-state":"Cardinals","james-madison":"Dukes JMU","liberty":"Flames",
 "north-dakota-state":"Bison NDSU","south-dakota-state":"Jackrabbits SDSU",
 "uconn":"Huskies Connecticut","umass":"Minutemen Massachusetts","texas-tech":"Red Raiders","baylor":"Bears",
};
function schoolIdentity(slug: string) {
 const profile = getSchoolColorPresentation(slug, {}).profile;
 const verified = isReviewedColorSelection(profile);
 const primary = (verified && profile.first.hex) || "#234448";
 const secondary = (verified && profile.second.hex) || "#EFE3C7";
 const name = pilotSchools[slug] ?? externalRivalrySchools[slug]?.name ?? slug.replaceAll("-", " ");
 const shortName = shortNames[slug] ?? name.replace(/^University of /,"").replace(/ University$/,"");
 return {slug,name,shortName,primary,secondary,searchTerms:[mascots[slug]??"", shortName]};
}
const featuredIds = new Set<string>(featuredRivalryIds);
const entries: DirectoryEntry[] = allVerifiedRivalries.filter((rivalry)=>getFullRivalryArticle(rivalry.id)).map((rivalry)=>{
 const note = rivalryNameNotes[rivalry.id];
 return {
   id:rivalry.id,
   title:note?.displayTitle ?? rivalry.title,
   sport:rivalry.sport,
   schools:rivalry.schools.map(schoolIdentity),
   searchTerms:[...rivalry.schools, rivalry.title, ...(note?.alternates ?? []), ...(extraRivalrySearchTerms[rivalry.id]??[])],
   nameNote:note?.label,
   featured:featuredIds.has(rivalry.id),
 };
});
if (entries.filter((entry)=>entry.featured).length !== 40) {
 throw new Error("Curated feature slate must contain 40 published-story candidates.");
}

export default function RivalryStoriesPage() {
 const preview = basketballPreviewEnabled();
 const pilotEntries = preview ? [
   ...entries.map((entry) => {
     const basketball = getPublishedBasketballRivalry(entry.id);
     return basketball ? { ...entry, sport: ["Football", ...Object.keys(basketball).map((team) => teamLabels[team as keyof typeof teamLabels])].join(" · ") } : entry;
   }),
   { id: tennesseeUconnRivalry.id, title: tennesseeUconnRivalry.title, sport: teamLabels.women,
     schools: ["tennessee", "uconn"].map(schoolIdentity), searchTerms: ["Lady Vols", "Huskies", "Summitt"], featured: false },
 ] : entries;
 return (
  <main className={styles.page}>
   <header className={styles.hero}><div className={styles.heroOrnament} aria-hidden="true"/>
    <div className={styles.heroContent}>
     <Link className={styles.back} href="/schools">← Explore all schools</Link>
     <p className={styles.eyebrow}>Celebrate The Game · Shared histories</p>
     <h1>Great rivals. <em>Shared traditions.</em></h1>
     <p className={styles.heroDescription}>There is more than one side to every Saturday. Discover the people, traditions and stories that make even the other team&apos;s colors worth getting to know.</p>
    </div>
   </header>
   <div className={styles.content}>
    <RivalryDirectory entries={pilotEntries} basketball={preview}/>
    <footer className={styles.footer}><span className={styles.footerMark} aria-hidden="true">✦</span>
      <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
      <Link href="/schools">Explore the universities behind the stories</Link>
    </footer>
   </div>
  </main>
 );
}

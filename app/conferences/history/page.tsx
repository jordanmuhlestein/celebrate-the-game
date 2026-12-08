import Link from "next/link";
import { conferenceHistories } from "@/lib/conferences/membershipHistory";
import styles from "../[slug]/ConferencePilotPage.module.css";

const collections: {slug:string;years:string;relation:string;title?:string}[] = [
  {slug:"siaa",years:"1894–1942",relation:"Archival milestones · The league that helped shape the Southern Conference",title:"Southern Intercollegiate Athletic Association"},
  {slug:"dixie-1930",years:"1930–early 1940s",relation:"An early small-college association that emerged during the SIAA era",title:"Dixie Conference · First era"},
  {slug:"dixie-1948",years:"1948–1954",relation:"A separately organized scholarship-free conference, with Florida State among its founders",title:"Dixie Conference · Second era"},
  {slug:"pcc", years:"1915–1959", relation:"Predecessor to the modern Pac-12 tradition"},
  {slug:"swc", years:"1914–1996", relation:"A historic home for Big 12 and other schools"},
  {slug:"big-eight", years:"1928–1996", relation:"The Big Six, Big Seven and Big Eight; predecessors of the Big 12"},
  {slug:"big-east", years:"1979–present", relation:"The original Big East, the 2013 separation and today's basketball conference"},
  {slug:"wac", years:"1962–2026; continues as UAC", relation:"An FBS powerhouse becomes the United Athletic Conference in 2026"},
  {slug:"southern-conference", years:"1921–present", relation:"A continuing league whose history helped shape the SEC and ACC"},
  {slug:"missouri-valley", years:"1907–present", relation:"A continuing league, the Big Six separation, and 119 seasons of Valley traditions"}
];
export default function ConferenceHistoryLibrary() {
  return <main className={styles.page}><div className={styles.shell}>
    <p><Link className={styles.back} href="/conferences">← All conferences</Link></p>
    <header className={styles.hero}>
      <p className={styles.kicker}>The historical conference library</p>
      <h1>Every conference leaves a story.</h1>
      <p className={styles.intro}>Some leagues changed their names. Some grew, divided, or eventually closed their doors. Here we celebrate the campuses and shared traditions of conferences that shaped college sports, without pretending every modern league was their direct continuation.</p>
    </header>
    <section className={styles.roster} aria-labelledby="history-list-title">
      <p className={styles.kicker}>Historical conferences and transformations</p>
      <h2 id="history-list-title">Explore their years together</h2>
      <ul className={styles.grid}>
        {collections.map(item=><li className={styles.member} key={item.slug}><div>
          <h3><Link href={`/conferences/history/${item.slug}`}>{item.title ?? conferenceHistories[item.slug].title}</Link></h3>
          <p>{item.years} · {item.relation}</p>
        </div></li>)}
      </ul>
      <p style={{lineHeight:1.7, color:"#526461", marginTop:24}}>Most pages reconstruct source-backed membership changes. The SIAA and early Dixie histories are presented as archival milestones where surviving records cannot support complete annual rosters. The two Dixie Conferences are separate organizations, not one continuous league. We include retired conference names alongside organizations that continue under new names or memberships.</p>
    </section>
  </div></main>;
}

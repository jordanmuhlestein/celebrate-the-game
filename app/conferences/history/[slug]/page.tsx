import Link from "next/link";
import { notFound } from "next/navigation";
import ConferenceTimeline from "../../[slug]/ConferenceTimeline";
import { conferenceHistories } from "@/lib/conferences/membershipHistory";
import styles from "../../[slug]/ConferencePilotPage.module.css";

const historicalSlugs = new Set(["pcc","swc","wac","big-east","big-eight","southern-conference","missouri-valley"]);
export function generateStaticParams() { return [...historicalSlugs].map(slug=>({slug})); }
export default async function HistoricalConferencePage({ params }: {params: Promise<{slug:string}>}) {
  const {slug}=await params;
  if (!historicalSlugs.has(slug)) notFound();
  const history=conferenceHistories[slug];
  if(!history) notFound();
  const continuing=slug === "wac" || slug === "big-east" || slug === "southern-conference" || slug === "missouri-valley";
  return <main className={styles.page}><div className={styles.shell}>
    <Link href="/conferences/history" className={styles.back}>← Historical conference library</Link>
    <header className={styles.hero}>
      <p className={styles.kicker}>{continuing ? "A conference across generations" : "A conference from the archives"}</p>
      <h1>{history.title}</h1>
      <p className={styles.intro}>{history.subtitle}. {continuing ? "Follow the membership changes and traditions that connect the conference's past with its present." : "These schools shared years of competition, traditions and unforgettable days before the conference's final chapter."}</p>
      <p className={styles.membershipNote}>{history.foundingNote}</p>
    </header>
    <ConferenceTimeline history={history}/>
    <section className={styles.identity}>
      <h2>Where the story continues</h2>
      {slug === "wac" && <p><a href="https://uacsports.com/" target="_blank" rel="noopener noreferrer">Visit the United Athletic Conference, the WAC&#39;s successor identity →</a></p>}
      {slug === "missouri-valley" && <p><a href="https://mvc-sports.com/" target="_blank" rel="noopener noreferrer">Visit the current Missouri Valley Conference →</a></p>}
      {slug === "southern-conference" && <p><a href="https://soconsports.com/" target="_blank" rel="noopener noreferrer">Visit the modern Southern Conference →</a></p>}
      {slug === "big-east" && <p><a href="https://www.bigeast.com/" target="_blank" rel="noopener noreferrer">Visit the modern Big East Conference →</a></p>}
      <p>Conference histories are not always straight lines. A school leaving one league might help create another, compete independently, or spend years in a different association. Follow any linked school in the timeline to discover the traditions it carries today.</p>
      <Link className={styles.back} href="/conferences">Explore today&#39;s conferences →</Link>
    </section>
  </div></main>;
}

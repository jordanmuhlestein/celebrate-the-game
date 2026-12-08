import Link from "next/link";
import { notFound } from "next/navigation";
import ConferenceTimeline from "../../[slug]/ConferenceTimeline";
import { conferenceHistories } from "@/lib/conferences/membershipHistory";
import styles from "../../[slug]/ConferencePilotPage.module.css";

const historicalSlugs = new Set(["pcc","swc"]);
export function generateStaticParams() { return [...historicalSlugs].map(slug=>({slug})); }
export default async function HistoricalConferencePage({ params }: {params: Promise<{slug:string}>}) {
  const {slug}=await params;
  if (!historicalSlugs.has(slug)) notFound();
  const history=conferenceHistories[slug];
  if(!history) notFound();
  return <main className={styles.page}><div className={styles.shell}>
    <Link href="/conferences/history" className={styles.back}>← Historical conference library</Link>
    <header className={styles.hero}>
      <p className={styles.kicker}>A conference from the archives</p>
      <h1>{history.title}</h1>
      <p className={styles.intro}>{history.subtitle}. These schools shared years of competition, traditions and unforgettable days before the conference&#39;s final chapter.</p>
      <p className={styles.membershipNote}>{history.foundingNote}</p>
    </header>
    <ConferenceTimeline history={history}/>
    <section className={styles.identity}>
      <h2>Where the story continues</h2>
      <p>Conference histories are not always straight lines. A school leaving one league might help create another, compete independently, or spend years in a different association. Follow any linked school in the timeline to discover the traditions it carries today.</p>
      <Link className={styles.back} href="/conferences">Explore today&#39;s conferences →</Link>
    </section>
  </div></main>;
}

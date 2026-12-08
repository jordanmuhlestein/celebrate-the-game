import Link from "next/link";
import { notFound } from "next/navigation";
import ConferenceTimeline from "../../[slug]/ConferenceTimeline";
import SiaaMilestoneTimeline from "../SiaaMilestoneTimeline";
import DixieMilestoneTimeline from "../DixieMilestoneTimeline";
import { dixieHistories } from "@/lib/conferences/dixieMilestones";
import { conferenceHistories } from "@/lib/conferences/membershipHistory";
import styles from "../../[slug]/ConferencePilotPage.module.css";

const historicalSlugs = new Set(["pcc","swc","wac","big-east","big-eight","southern-conference","missouri-valley","siaa","dixie-1930","dixie-1948"]);
export function generateStaticParams() { return [...historicalSlugs].map(slug=>({slug})); }
export default async function HistoricalConferencePage({ params }: {params: Promise<{slug:string}>}) {
  const {slug}=await params;
  if (!historicalSlugs.has(slug)) notFound();
  if(slug==="dixie-1930" || slug==="dixie-1948"){
    const history=dixieHistories[slug];
    const other=slug==="dixie-1930" ? "dixie-1948" : "dixie-1930";
    return <main className={styles.page}><div className={styles.shell}>
      <Link href="/conferences/history" className={styles.back}>← Historical conference library</Link>
      <header className={styles.hero}>
        <p className={styles.kicker}>An athletic conference from the archives · {history.years}</p>
        <h1>{history.title}</h1>
        <p className={styles.intro}>{history.subtitle}.</p>
        <p className={styles.membershipNote}>{history.foundingNote}</p>
      </header>
      <DixieMilestoneTimeline kind={slug}/>
      <section className={styles.identity}>
        <h2>Two separate stories under one historical name</h2>
        <p>These were separately organized collegiate leagues. Sharing a name—and even some former member schools—does not establish one uninterrupted conference. The earlier organization emerged during the SIAA era; the later one began in 1948 with Florida State among its founders.</p>
        <p>A third, separately founded organization took the name <a href="https://usasouth.net/sports/2023/4/28/information-conferencehistory.aspx" target="_blank" rel="noopener noreferrer">Dixie Intercollegiate Athletic Conference in 1963</a>. That organization continues today as the USA South Athletic Conference. It should not be confused with either of these earlier leagues.</p>
        <p><Link href={`/conferences/history/${other}`}>Explore {dixieHistories[other].title} →</Link></p>
        <p><Link href="/conferences/history/siaa">Explore the earlier SIAA history →</Link></p>
        <p><Link href="/conferences/history/southern-conference">Explore the Southern Conference history →</Link> · <Link href="/conferences/history/dixie-1930">Explore the first Dixie Conference →</Link></p>
        <p>The historical conference name is used to identify the actual organizations, not to imply approval of all historic regional imagery or language.</p>
      </section>
    </div></main>;
  }

  if (slug === "siaa") return <main className={styles.page}><div className={styles.shell}>
    <Link href="/conferences/history" className={styles.back}>← Historical conference library</Link>
    <header className={styles.hero}>
      <p className={styles.kicker}>A conference from the archives · 1894–1942</p>
      <h1>Southern Intercollegiate Athletic Association</h1>
      <p className={styles.intro}>Long before the SEC or ACC had a name, Southern schools were learning how to organize athletic competition together. Their earliest conference was a laboratory for shared rules, new neighbors, and some famously spirited disagreements.</p>
      <p className={styles.membershipNote}>The SIAA was organized in 1894 and continued into World War II. Because its surviving institutional records do not establish a complete year-by-year membership list, this page presents verified milestones rather than pretending its roster can be reconstructed with certainty.</p>
    </header>
    <SiaaMilestoneTimeline/>
    <section className={styles.identity}>
      <h2>Two conferences grew from this story</h2>
      <p>The Southern Conference took shape in 1921. Its members later helped form the SEC in 1932, and seven schools established the ACC in 1953. Those dates describe different institutions and different decisions: the SIAA itself continued after the first split.</p>
      <p><Link href="/conferences/history/southern-conference">Explore the Southern Conference history →</Link></p>
      <p><Link href="/conferences/sec">Meet the SEC →</Link> · <Link href="/conferences/acc">Meet the ACC →</Link></p>
      <p>For the original sources and the limits of surviving evidence, see the source links on each milestone. This is intentionally an archival overview, not a claim of exhaustive annual membership.</p>
    </section>
  </div></main>;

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
      {slug === "southern-conference" && <p><a href="https://soconsports.com/" target="_blank" rel="noopener noreferrer">Visit the modern Southern Conference →</a> · <Link href="/conferences/history/siaa">Explore its SIAA roots →</Link></p>}
      {slug === "big-east" && <p><a href="https://www.bigeast.com/" target="_blank" rel="noopener noreferrer">Visit the modern Big East Conference →</a></p>}
      <p>Conference histories are not always straight lines. A school leaving one league might help create another, compete independently, or spend years in a different association. Follow any linked school in the timeline to discover the traditions it carries today.</p>
      <Link className={styles.back} href="/conferences">Explore today&#39;s conferences →</Link>
    </section>
  </div></main>;
}

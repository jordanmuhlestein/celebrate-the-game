import Link from "next/link";
import { notFound } from "next/navigation";
import { guideFor, type KyoStory } from "@/lib/kyo/catalog";
import { isKyoSchool, kyoHref, kyoSchools, kyoSports, readKyoSport } from "@/lib/kyo/shared";
import { GuideActions } from "../KyoControls";
import styles from "../Kyo.module.css";

type Props = { params: Promise<{slug:string}>; searchParams: Promise<{sport?:string;view?:string}> };
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const school = kyoSchools.find(s => s.slug === slug);
  return {title: school ? `Know Your Opponent: ${school.name} | Celebrate The Game` : "Know Your Opponent | Celebrate The Game"};
}
function Story({story}: {story: KyoStory}) {
  return <section className={styles.story} data-kyo-story>
    <h2>{story.title}</h2><p>{story.text}</p>
    {story.venue && <p className={styles.venue}>Venue: {story.venue}</p>}
    {story.href && <Link className={styles.readMore} href={story.href} data-kyo-read-more>{story.linkLabel ?? "Explore the full story"}</Link>}
    {story.sources.length > 0 && <div className={styles.sources}><strong>Sources:</strong> {story.sources.map((s,i) => <span key={s.href+i}>{i > 0 && " · "}<a href={s.href}>{s.label}</a></span>)}</div>}
  </section>;
}
export default async function Guide({params,searchParams}: Props) {
  const {slug}=await params;
  if (!isKyoSchool(slug)) notFound();
  const query=await searchParams, sport=readKyoSport(query.sport), family=query.view==="family";
  const guide=guideFor(slug,sport);
  if (!guide) notFound();
  const {school,core,featured,colors,profileHref}=guide;
  return <main className={styles.page} data-kyo-print="true"><div className={styles.shell}>
    <div className={styles.noPrint}><Link href="/know-your-opponent">← All opponent guides</Link></div>
    <article className={styles.guide}>
      <header className={styles.hero}>
        <p className={styles.kicker}>Celebrate The Game</p><p className={styles.guideLabel}>Know Your Opponent</p>
        <h1>{school.name} {school.nickname}</h1><p>{school.location} · Founded {school.founded}</p>
      </header>
      <div aria-hidden="true" className={styles.rail}>{colors.slice(0,2).map(c=><span key={c.name} style={{background:c.hex}}/>)}</div>
      <div className={styles.body}>
        <p className={styles.colors}>{colors.map(c=><span key={c.name}><i style={{background:c.hex}} aria-hidden="true"/>{c.name}</span>)}</p>
        <nav className={styles.tabs} aria-label="Choose sport">{kyoSports.map(([key,label])=><Link key={key} aria-current={sport===key?"page":undefined} href={kyoHref(slug,key,family)}>{label}</Link>)}</nav>
        <p className={styles.printSport}>{kyoSports.find(([key])=>key===sport)?.[1]}</p>
        <Story story={core}/>
        {featured ? <Story story={featured}/> : sport!=="all" ? <p className={styles.note}>A dedicated story for this sport is still in preparation. Explore the school profile for more.</p> : null}
        <nav className={styles.tabs} aria-label="Choose reading view">
          <Link href={kyoHref(slug,sport)} aria-current={!family?"page":undefined}>Athlete view</Link>
          <Link href={kyoHref(slug,sport,true)} aria-current={family?"page":undefined}>Family view</Link>
        </nav>
        {family && <section className={styles.family}><h2>Something to talk about</h2><p>What tradition would you show a visiting {school.nickname} fan at your own school? What have you learned about theirs?</p></section>}
        <Link className={styles.profile} href={profileHref}>Explore the full {school.name} profile →</Link>
        <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
        <p className={styles.printSport}>celebratethegame.org{profileHref}</p>
      </div>
    </article>
    <GuideActions />
  </div></main>;
}

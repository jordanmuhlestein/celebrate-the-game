import {getCampusElevation} from "@/lib/schoolFacts/elevation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideFor, type KyoStory } from "@/lib/kyo/catalog";
import { isKyoSchool, kyoHref, kyoSchools, kyoSports, sportsForSchool, readKyoSport } from "@/lib/kyo/shared";
import { GuideActions } from "../KyoControls";
import styles from "../Kyo.module.css";
import {getVerifiedSchoolFacts,formatEnrollment,formatElevation} from "@/lib/schoolFacts/pilot";
import StateCampusMap from "@/components/schools/StateCampusMap";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";
import {readableTextOn} from "@/lib/schoolCardTheme";
import {nameStory} from "@/lib/schoolNames";

type Props = { params: Promise<{slug:string}>; searchParams: Promise<{sport?:string;view?:string}> };
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const school = kyoSchools.find(s => s.slug === slug);
  return {title: school ? `Know Your Opponent: ${school.name} | Celebrate The Game` : "Know Your Opponent | Celebrate The Game"};
}
function Story({story, label}: {story: KyoStory; label: string}) {
  return <section className={styles.story} data-kyo-story>
    <span className={styles.storyLabel}>{label}</span><h2>{story.title}</h2><p>{story.text}</p>
    {story.venue && <p className={styles.venue}>Venue: {story.venue}</p>}
    {story.href && <Link className={styles.readMore} href={story.href} data-kyo-read-more>{story.linkLabel ?? "Explore the full story"}</Link>}
    {story.sources.length > 0 && <div className={styles.sources}><strong>Sources:</strong> {story.sources.map((s,i) => <span key={s.href+i}>{i > 0 && " · "}<a href={s.href}>{s.label}</a></span>)}</div>}
  </section>;
}
export default async function Guide({params,searchParams}: Props) {
  const {slug}=await params;
  if (!isKyoSchool(slug)) notFound();
  const query=await searchParams, sport=readKyoSport(query.sport,slug), family=query.view==="family";
  const guideHref=kyoHref(slug,sport,family);
  const guide=guideFor(slug,sport);
  if (!guide) notFound();
  const {school,core,featured,colors,profileHref}=guide;
  const facts=getVerifiedSchoolFacts(slug);
  const elevation=getCampusElevation(slug);
  const primary=colors[0]?.hex ?? "#234448";
  const secondary=colors[1]?.hex ?? "#D5A14A";
  const names=facts?.nicknameStory;
  const canonicalNameStory=nameStory(slug);
  const colorSection=slug==="delaware-state-university"?{
    title:"The colors of Hornet pride",text:"Delaware State describes its traditional blue and red as symbols of inspiration and loyalty. Its 2023 identity update retained these colors as a connection between generations.",
    sources:[{label:"Delaware State: identity history",href:"https://www.desu.edu/news/2023/08/university-unveils-new-academic-athletics-logos"}]
  }:core;
  return <main className={styles.page} data-kyo-print="true"><div className={styles.shell}>
    <div className={styles.noPrint}><Link href="/know-your-opponent">← All opponent guides</Link></div>
    <article className={styles.guide}>
      <header className={styles.hero}>
        <div className={styles.brandBand}><p className={styles.kicker}>Celebrate The Game</p><p className={styles.guideLabel}>Know Your Opponent</p></div>
        <div className={styles.schoolHero} style={{background:primary,color:readableTextOn(primary)}}>
          <div><h1>{school.name} {school.nickname}</h1><p>{school.location}</p>
            <div className={styles.logoSlot}><SchoolIdentityMark schoolSlug={slug} schoolName={school.name} primary={primary} secondary={secondary} context="kyo" variant="banner" fallback="none"/></div>
          </div>
          <div className={styles.stateMap}><StateCampusMap slug={slug} location={school.location}/></div>
        </div>
      </header>
      <div aria-label="School colors" className={styles.colorRibbon}>{colors.map(c=><span key={c.name} style={{background:c.hex,color:readableTextOn(c.hex)}}>{c.name}</span>)}</div>
      <div className={styles.body}>
        <dl className={styles.facts}>
          <div><dt>Founded</dt><dd>{school.founded}</dd></div>
          <div><dt>Mascot</dt><dd>{facts ? <a href={facts.mascot.source.href}>{facts.mascot.name}</a> : school.nickname}</dd></div>
          {facts && <>
            <div><dt>Enrollment</dt><dd>{formatEnrollment(facts.enrollment)}<small><a href={facts.enrollment.source.href}>{facts.enrollment.period} · {facts.enrollment.scope}</a></small></dd></div>
            {elevation && <div><dt>Campus-area elevation</dt><dd>{formatElevation(elevation)}<small><a href={elevation.source.href}>{elevation.reference}</a></small></dd></div>}
            <div className={styles.mottoFact}><dt>University motto</dt><dd><a href={facts.motto.source.href}>{facts.motto.text}</a>{facts.motto.translation && <small>{facts.motto.translation}</small>}</dd></div>
          </>}
          {sport!=="all" && facts && <div className={styles.mottoFact}><dt>Conference</dt><dd><a href={facts.conference.source.href}>{facts.conference.name}</a></dd></div>}
        </dl>
        <nav className={styles.tabs} aria-label="Choose sport">{sportsForSchool(slug).map(([key,label])=><Link key={key} aria-current={sport===key?"page":undefined} href={kyoHref(slug,key,family)}>{label}</Link>)}</nav>
        <p className={styles.printSport}>{kyoSports.find(([key])=>key===sport)?.[1]}</p>
        <Story story={colorSection} label="The Colors We Wear"/>
        {names && <Story story={{title:names.title,text:names.text,sources:[names.source],href:canonicalNameStory?profileHref+"#names-story":undefined,linkLabel:"Explore the full mascot story"}} label="The Names We Cheer"/>}
        {featured ? <Story story={featured} label={sport==="swim" ? "In the Pool" : "On Game Day"}/> : sport!=="all" ? <p className={styles.note}>A dedicated story for this sport is still in preparation. Explore the school profile for more.</p> : null}
        <nav className={styles.tabs} aria-label="Choose reading view">
          <Link href={kyoHref(slug,sport)} aria-current={!family?"page":undefined}>Athlete view</Link>
          <Link href={kyoHref(slug,sport,true)} aria-current={family?"page":undefined}>Family view</Link>
        </nav>
        {family && <section className={styles.family}><h2>Something to talk about</h2><p>What tradition would you show a visiting {school.nickname} fan at your own school? What have you learned about theirs?</p></section>}
        <Link className={styles.profile} href={profileHref}>Explore the full {school.name} profile →</Link>
        <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
        <p className={styles.printSport} data-kyo-print-link>Find this guide: <Link href={guideHref}>celebratethegame.org{guideHref}</Link></p>
      </div>
    </article>
    <GuideActions guideHref={guideHref} />
  </div></main>;
}

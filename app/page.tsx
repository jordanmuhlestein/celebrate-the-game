import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getAdditionalBasketballSchool } from "@/lib/basketball/additional-schools";
import Link from "next/link";
import type { Metadata } from "next";
import { fixtureTables } from "@/lib/preview/fixtures";
import SchoolFinder from "@/components/home/SchoolFinder";
import DailySpotlight from "@/components/home/DailySpotlight";
import { basketballLaunchFeatureVisible, basketballPreviewEnabled, basketballSchools, pilotArticles } from "@/lib/basketball/pilot";
import { basketballRivalryId, teamLabels } from "@/lib/basketball/sports";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import { getDailySpotlightFeatures, withBasketballRotation } from "@/lib/home/dailySpotlight";
import styles from "./WelcomeHome.module.css";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Welcome Home | Celebrate The Game", description: "Every school has a story. Every fan belongs. Find your school, explore a rivalry, and experience traditions that make college sports worth celebrating." };
type SchoolChoice={slug:string;name:string;nickname:string;aliases:string[]};
async function findSchools():Promise<SchoolChoice[]>{
  const fixture=process.env.CTG_PREVIEW_FIXTURES==="1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE==="1";
  if(fixture) return fixtureTables.schools.map(s=>({slug:s.SchoolSlug,name:s.SchoolName,nickname:s.Nickname??"",aliases:s.school_aliases?.map(a=>a.alias)??[]}));
  try{
    const {getSupabase}=await import("@/lib/supabase");
    const supabase=getSupabase();
    const {data,error}=await supabase.from("schools").select("SchoolName,SchoolSlug,Nickname,school_aliases(alias)").order("SchoolName");
    if(error) throw error;
    return (data??[]).map(s=>({slug:s.SchoolSlug,name:s.SchoolName,nickname:s.Nickname??"",aliases:(s.school_aliases??[]).map(a=>a.alias)}));
  }catch(error){console.error("Homepage schools unavailable",error);return [];}
}

export default async function HomePage(){
 const now = new Date();
 const dayIndex = Math.floor(now.getTime() / 86_400_000);
 const calendar = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver", year: "numeric", month: "2-digit", day: "2-digit" });
 const localDate = calendar.format(now);
 const localDayIndex = Date.parse(localDate) / 86_400_000;
 const [schools, spotlightFeatures] = await Promise.all([findSchools(), getDailySpotlightFeatures()]);
 const basketball = basketballPreviewEnabled();
 const gonzaga = getAdditionalBasketballSchool("gonzaga");
 if (gonzaga && !schools.some((school) => school.slug === gonzaga.SchoolSlug)) {
   schools.push({ slug: gonzaga.SchoolSlug, name: gonzaga.SchoolName, nickname: gonzaga.Nickname, aliases: ["Zags"] });
 }
 const knownSlugs = new Set(schools.map((school) => school.slug));
 for (const school of getExpansionSchools()) {
   if (!knownSlugs.has(school.slug)) schools.push({
     slug: school.slug, name: school.name, nickname: school.profile?.nickname ?? "", aliases: [],
   });
 }
 const rotation = basketball ? withBasketballRotation(spotlightFeatures, pilotArticles.map((article) => {
   const school = basketballSchools[article.school];
   const profile = getSchoolColorPresentation(article.school, {}).profile;
   const primary = profile.first.hex ?? school.color;
   return { team: article.team, feature: {
     title: article.title, category: teamLabels[article.team], description: article.deck,
     href: `/schools/${article.school}/basketball/${article.slug}`,
     schools: [{ slug: article.school, label: school.label, primary, secondary: profile.second.hex ?? "#FFFFFF",
       primaryName: profile.first.name, secondaryName: profile.second.name, ink: readableTextOn(primary) }],
   }};
 }), localDayIndex, Number(localDate.slice(5, 7))) :
   { features: spotlightFeatures, dayIndex };
 return <main className={styles.page}>
  <header className={styles.hero}>
   <div className={styles.shell}>
    <p className={styles.eyebrow} style={{textAlign:"center"}}>Welcome to Celebrate The Game</p>
    <h1 className={styles.headline}>Every school has a story.<br/>Every fan belongs.</h1>
    <p className={styles.subheading}>There’s something wonderful about loving your team. And something even better about discovering what makes another team special.</p>
    <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
   </div>
  <div className={styles.searchSection}><div className={styles.searchCard}>
    <p className={styles.eyebrow}>Your journey starts here</p><h2 className={styles.searchTitle}>First, find your school.</h2>
    <SchoolFinder schools={schools} basketballSchools={basketball ? Object.keys(basketballSchools) : undefined}/>
    <p className={styles.searchHint}>Search by school, nickname, or abbreviation — every school belongs here.</p>
    <Link className={styles.searchLink} href="/schools">Or browse all schools ↗</Link>
  </div></div>
   <div className={styles.heroArtwork} role="img" aria-label="An original collegiate illustration of families and fans walking through a vibrant autumn campus toward a stadium on game day">
    <span className={styles.imageCaption}>An imagined college town. A welcome for every fan.</span>
   </div>
  </header>
  <section className={styles.section} aria-labelledby="doors-heading"><div className={styles.shell}>
    <p className={styles.eyebrow}>So much worth discovering</p><h2 id="doors-heading" className={styles.sectionHeading}>Three ways to fall in love with the game.</h2>
    <p className={styles.intro}>Start with the school you love. Stay for the stories, traditions, and people that make every university worth knowing.</p>
    <div className={styles.doorGrid}>
      <Link href="/schools" className={styles.door}><span className={styles.doorIcon} aria-hidden="true">⌕</span><h3>Find your school</h3><p>Get to know your own colors, history, traditions, and the community behind them.</p><span>Explore schools ↗</span></Link>
      <Link href="/rivalries" className={styles.door}><span className={styles.doorIcon} aria-hidden="true">⚑</span><h3>Explore a rivalry</h3><p>Great rivals make great stories. Discover both sides of college sports’ greatest matchups.</p><span>Explore rivalries ↗</span></Link>
      <Link href="/experiences" className={styles.door}><span className={styles.doorIcon} aria-hidden="true">✦</span><h3>Experience a tradition</h3><p>From unforgettable entrances to favorite game-day treats, virtually step into the experience.</p><span>Discover traditions ↗</span></Link>
    </div>
  </div></section>
  {basketballLaunchFeatureVisible(now) && <section className={styles.section} aria-labelledby="basketball-preview-title"><div className={styles.shell}>
    <p className={styles.eyebrow}>Worth Celebrating · Basketball</p>
    <h2 id="basketball-preview-title" className={styles.sectionHeading}>Basketball traditions worth exploring.</h2>
    <p className={styles.intro}>Start with a school you know, then follow a rivalry or game-day tradition to another basketball home. Browse the schools with both teams ready to explore.</p>
    <div className="flex flex-wrap gap-4">
      <Link className={styles.searchLink} href="/schools?sport=basketball">Browse basketball schools ↗</Link>
      <Link className={styles.searchLink} href={`/rivalries/${basketballRivalryId}`}>Explore the rivalry ↗</Link>
    </div>
  </div></section>}
  <section className={styles.section+" "+styles.sectionAlt} aria-label="Daily editorial discoveries"><div className={styles.shell}>
    <p className={styles.eyebrow}>Today’s collegiate field guide</p><h2 className={styles.sectionHeading}>Something wonderful to discover.</h2><p className={styles.intro}>A new lead story each day, and a little more to explore whenever curiosity strikes.</p>
    <DailySpotlight dayIndex={rotation.dayIndex} features={rotation.features}/>
  </div></section>
  <section className={styles.pledgeInvitation} aria-labelledby="pledge-invitation-heading">
    <div className={styles.pledgeInvitationInner}>
      <p className={styles.eyebrow}>One simple promise</p>
      <h2 id="pledge-invitation-heading">Bring your passion. Bring your kindness.</h2>
      <p>We love the teams we cheer for. And we can celebrate the people cheering for the other side, too. If that sounds like your kind of game day, we invite you to read the Respectful Fan Pledge.</p>
      <Link href="/pledge" className={styles.pledgeInvitationLink}>Read and take the pledge</Link>
      <p className={styles.pledgeInvitationNote}>Always voluntary. Every fan is welcome.</p>
    </div>
  </section>
  <section className={styles.invitation}><p className={styles.eyebrow}>You belong here</p><h2>More joy. More discovery. More respect.</h2><p>Celebrate your school. Learn about your rivals. Make memories with the people you love. There’s room for all of us in this wonderful world of college sports.</p><Link href="/about">Get to know our story ↗</Link></section>
 </main>
}
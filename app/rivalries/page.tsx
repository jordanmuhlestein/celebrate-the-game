import type { Metadata } from "next";
import Link from "next/link";
import { allVerifiedRivalries, pilotSchools, type RivalryPilot } from "@/lib/rivalries/verifiedPilots";
import { waveFiveRivalries } from "@/lib/rivalries/waveFivePairs";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Rivalry Stories | Celebrate The Game",
  description: "Two schools. Shared traditions. Explore 50 researched college-sports rivalry stories written to inspire respect for the people behind every team's colors.",
};

function identity(slug: string) {
  const profile = getSchoolColorPresentation(slug, {}).profile;
  const color = profile.verification === "institutional-source" && profile.first.hex
    ? profile.first.hex
    : "#234448";
  return {
    slug,
    name: pilotSchools[slug] ?? slug,
    color,
    ink: readableTextOn(color),
  };
}

function StoryCard({ rivalry, newStory = false }: { rivalry: RivalryPilot; newStory?: boolean }) {
  const schools = rivalry.schools.map(identity);
  return (
    <Link href={"/rivalries/" + rivalry.id} className={styles.storyCard} aria-label={"Read " + rivalry.title + " — " + schools.map((item) => item.name).join(" and ")}>
      <div className={styles.teams}>
        {schools.map((school) => (
          <div key={school.slug} className={styles.team} style={{ backgroundColor: school.color, color: school.ink }}>
            <span>{school.name}</span>
          </div>
        ))}
        <span className={styles.ampersand} aria-hidden="true">&amp;</span>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.meta}>
          <span>{rivalry.sport}</span>
          {newStory && <span className={styles.newTag}>New collection</span>}
        </div>
        <h3>{rivalry.title}</h3>
        <p>{rivalry.highlight ?? rivalry.paragraphs[0]}</p>
        <span className={styles.readMore}>Discover their shared story <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export default function RivalryStoriesPage() {
  const newIds = new Set(waveFiveRivalries.map((rivalry) => rivalry.id));
  const olderFeatures = allVerifiedRivalries
    .filter((rivalry) => !newIds.has(rivalry.id) && getFullRivalryArticle(rivalry.id))
    .sort((a, b) => a.title.localeCompare(b.title));
  const earlierSnapshots = allVerifiedRivalries.filter((rivalry) => !getFullRivalryArticle(rivalry.id));
  const articleCount = newIds.size + olderFeatures.length;

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroOrnament} aria-hidden="true" />
        <div className={styles.heroContent}>
          <Link className={styles.back} href="/schools">← Explore all schools</Link>
          <p className={styles.eyebrow}>Celebrate The Game · Shared histories</p>
          <h1>Two schools. <em>One story worth sharing.</em></h1>
          <p className={styles.heroDescription}>
            There is more than one side to every Saturday. Discover the students,
            campus communities and surprising traditions that make even the other
            team&apos;s colors worth getting to know.
          </p>
          <div className={styles.heroStats} aria-label="Rivalry collection statistics">
            <span><strong>{articleCount}</strong> full-length stories</span>
            <span aria-hidden="true" className={styles.statDot}>✦</span>
            <span><strong>{earlierSnapshots.length}</strong> additional short histories</span>
          </div>
        </div>
      </header>
      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="latest-rivalries">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>Fresh from the archives · Wave 5</p>
              <h2 id="latest-rivalries">Ten new reasons to explore</h2>
              <p className={styles.sectionDescription}>
                From a shared remembrance at Marshall and East Carolina to a bronze rack of barbecue ribs,
                these new stories celebrate the people and traditions on both sidelines.
              </p>
            </div>
            <span className={styles.edition}>THE NEW EDITION · 10 STORIES</span>
          </div>
          <div className={styles.grid}>
            {waveFiveRivalries.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} newStory />)}
          </div>
        </section>

        <div className={styles.messageBand}>
          <span aria-hidden="true" className={styles.star}>✦</span>
          <p>A great rivalry gives you every reason to love your team—and one more reason to appreciate somebody else&apos;s.</p>
          <span aria-hidden="true" className={styles.star}>✦</span>
        </div>

        <section className={styles.section} aria-labelledby="collection">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>The growing collection</p>
              <h2 id="collection">Keep discovering</h2>
              <p className={styles.sectionDescription}>
                The first four research waves, still ready whenever you want to meet another school.
              </p>
            </div>
          </div>
          <div className={styles.grid}>
            {olderFeatures.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} />)}
          </div>
        </section>

        {earlierSnapshots.length > 0 && (
          <section className={styles.snapshotSection} aria-labelledby="short-histories">
            <p className={styles.kicker}>More traditions to explore</p>
            <h2 id="short-histories">The original rivalry stories</h2>
            <p>These shorter, source-backed introductions are available on their universities&apos; school profiles.</p>
            <ul className={styles.snapshotGrid}>
              {earlierSnapshots.map((rivalry) => (
                <li key={rivalry.id}>
                  <Link href={"/schools/" + rivalry.schools[0]}>
                    <strong>{rivalry.title}</strong>
                    <span>{rivalry.schools.map((slug) => pilotSchools[slug] ?? slug).join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <footer className={styles.footer}>
          <span className={styles.footerMark} aria-hidden="true">✦</span>
          <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
          <Link href="/schools">Explore the universities behind the stories</Link>
        </footer>
      </div>
    </main>
  );
}

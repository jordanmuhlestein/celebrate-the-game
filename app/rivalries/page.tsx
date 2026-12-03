import type { Metadata } from "next";
import Link from "next/link";
import { allVerifiedRivalries, pilotSchools, type RivalryPilot } from "@/lib/rivalries/verifiedPilots";
import { waveFiveRivalries } from "@/lib/rivalries/waveFivePairs";
import { final36RivalriesA } from "@/lib/rivalries/final36PairsA";
import { final36RivalriesB } from "@/lib/rivalries/final36PairsB";
import { pilotRivalries } from "@/lib/rivalries/verifiedPilots";
import { expandedRivalries } from "@/lib/rivalries/expandedPairs";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { getSchoolColorPresentation, isReviewedColorSelection } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Rivalry Stories | Celebrate The Game",
  description: "Explore 89 fully researched rivalry stories connecting all 138 schools, from the Holy War and Iron Bowl to new traditions across college sports.",
};

function identity(slug: string) {
  const profile = getSchoolColorPresentation(slug, {}).profile;
  const color = isReviewedColorSelection(profile) && profile.first.hex
    ? profile.first.hex
    : "#234448";
  return {
    slug,
    name: pilotSchools[slug] ?? ({ "uc-davis": "University of California, Davis", "south-dakota-state": "South Dakota State University" } as Record<string, string>)[slug] ?? slug,
    color,
    ink: readableTextOn(color),
  };
}

function StoryCard({ rivalry, newStory = false }: { rivalry: RivalryPilot; newStory?: boolean }) {
  const schools = rivalry.schools.map(identity);
  return (
    <Link href={"/rivalries/" + rivalry.id} className={styles.storyCard} aria-label={"Read " + rivalry.title + " — " + schools.map((item) => item.name).join(" and ")}>
      <div className={`${styles.teams} ${schools.length === 3 ? styles.threeTeams : ""}`}>
        {schools.map((school) => (
          <div key={school.slug} className={styles.team} style={{ backgroundColor: school.color, color: school.ink }}>
            <span>{school.name}</span>
          </div>
        ))}
        {schools.length === 2 && <span className={styles.ampersand} aria-hidden="true">&amp;</span>}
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
  const final36Rivalries = [...final36RivalriesA, ...final36RivalriesB]
    .sort((a, b) => a.title.localeCompare(b.title));
  const restoredClassics = [...pilotRivalries, ...expandedRivalries];
  const classicIds = new Set(restoredClassics.map((rivalry) => rivalry.id));
  const newIds = new Set(final36Rivalries.map((rivalry) => rivalry.id));
  const waveFiveIds = new Set(waveFiveRivalries.map((rivalry) => rivalry.id));
  const olderFeatures = allVerifiedRivalries
    .filter((rivalry) => !classicIds.has(rivalry.id) && !newIds.has(rivalry.id) && !waveFiveIds.has(rivalry.id) && getFullRivalryArticle(rivalry.id))
    .sort((a, b) => a.title.localeCompare(b.title));
  const articleCount = restoredClassics.length + newIds.size + waveFiveIds.size + olderFeatures.length;

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroOrnament} aria-hidden="true" />
        <div className={styles.heroContent}>
          <Link className={styles.back} href="/schools">← Explore all schools</Link>
          <p className={styles.eyebrow}>Celebrate The Game · Shared histories</p>
          <h1>Every school. <em>A story worth sharing.</em></h1>
          <p className={styles.heroDescription}>
            There is more than one side to every Saturday. Discover the students,
            campus communities and surprising traditions that make even the other
            team&apos;s colors worth getting to know.
          </p>
          <div className={styles.heroStats} aria-label="Rivalry collection statistics">
            <span><strong>{articleCount}</strong> full-length stories</span>
            <span aria-hidden="true" className={styles.statDot}>✦</span>
            <span><strong>138</strong> schools represented</span>
          </div>
        </div>
      </header>
      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="restored-classics">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>Founding favorites · Now complete</p>
              <h2 id="restored-classics">The stories that started it all</h2>
              <p className={styles.sectionDescription}>
                From the Holy War and Iron Bowl to the Old Wagon Wheel, these twelve
                well-loved relationships now have the same full-length, carefully sourced
                treatment as every other rivalry in our collection.
              </p>
            </div>
            <span className={styles.edition}>12 COMPLETE STORIES</span>
          </div>
          <div className={styles.grid}>
            {restoredClassics.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} newStory />)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="complete-coverage">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>From every corner of college football</p>
              <h2 id="complete-coverage">One rivalry for every school</h2>
              <p className={styles.sectionDescription}>
                Discover 27 additional stories that bring all 138 schools into the rivalry collection.
                The Commander-in-Chief&apos;s Trophy honors three academies; a few authentic relationships
                extend beyond our school directory.
              </p>
            </div>
            <span className={styles.edition}>27 FEATURED STORIES</span>
          </div>
          <div className={styles.grid}>
            {final36Rivalries.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} newStory />)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="latest-rivalries">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>Earlier published features · Wave 5</p>
              <h2 id="latest-rivalries">Ten more reasons to explore</h2>
              <p className={styles.sectionDescription}>
                From a shared remembrance at Marshall and East Carolina to a bronzed rack of barbecue ribs,
                these stories celebrate the people and traditions on both sidelines.
              </p>
            </div>
            <span className={styles.edition}>WAVE 5 · 10 STORIES</span>
          </div>
          <div className={styles.grid}>
            {waveFiveRivalries.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} />)}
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
                Earlier research waves, ready whenever you want to discover another university.
              </p>
            </div>
          </div>
          <div className={styles.grid}>
            {olderFeatures.map((rivalry) => <StoryCard key={rivalry.id} rivalry={rivalry} />)}
          </div>
        </section>

        <footer className={styles.footer}>
          <span className={styles.footerMark} aria-hidden="true">✦</span>
          <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
          <Link href="/schools">Explore the universities behind the stories</Link>
        </footer>
      </div>
    </main>
  );
}

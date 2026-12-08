import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchoolColorPresentation, isReviewedColorSelection } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";
import { fullRivalryArticles, getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { rivalryNameNotes } from "@/lib/rivalries/featuredCollection";
import { allVerifiedRivalries, pilotSchools, externalRivalrySchools } from "@/lib/rivalries/verifiedPilots";
import styles from "./page.module.css";
import ContributionLinks from "@/components/contributions/ContributionLinks";

type ArticlePageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return Object.keys(fullRivalryArticles).map((id) => ({ id }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const rivalry = allVerifiedRivalries.find((item) => item.id === id);
  const paragraphs = getFullRivalryArticle(id);
  if (!rivalry || !paragraphs) return { title: "Rivalry story not found | Celebrate The Game" };
  return {
    title: (rivalryNameNotes[id]?.displayTitle ?? rivalry.title) + " | Celebrate The Game",
    description: paragraphs.join(" ").slice(0, 155),
  };
}

export default async function RivalryArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const rivalry = allVerifiedRivalries.find((item) => item.id === id);
  const paragraphs = getFullRivalryArticle(id);
  if (!rivalry || !paragraphs) notFound();
  const nameNote = rivalryNameNotes[id];

  const schools = rivalry.schools.map((slug) => {
    const palette = getSchoolColorPresentation(slug, {}).profile;
    const hex = isReviewedColorSelection(palette) ? palette.first.hex : null;
    const background = hex ?? "#234448";
    const secondary = isReviewedColorSelection(palette) && palette.second.hex ? palette.second.hex : "#efe1b6";
    return {
      slug,
      name: pilotSchools[slug] ?? externalRivalrySchools[slug]?.name ?? slug,
      externalUrl: externalRivalrySchools[slug]?.url,
      background,
      secondary,
      foreground: readableTextOn(background),
      verified: Boolean(hex),
    };
  });

  return (
    <main className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/schools">Schools</Link>
        <span aria-hidden="true">/</span>
        <Link href="/rivalries">Rivalry stories</Link>
        <span aria-hidden="true">/</span>
        <span>{rivalry.title}</span>
      </nav>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Shared histories · Rivalry stories</p>
        <h1>{nameNote?.displayTitle ?? rivalry.title}</h1>
        {nameNote?.label && <p className={styles.historicalName}>{nameNote.label}</p>}
        <p className={styles.deck}>
          {schools.length === 3 ? "Three academies. Distinctive traditions. One trophy shared by all." : "Two universities. Distinctive traditions. A story worth appreciating from both sides."}
        </p>
        <p className={styles.sport}>
          {rivalry.sport} · {rivalry.status === "Historic" ? "Historic relationship" : rivalry.status === "Intermittent" ? "Intermittent meetings" : "Continuing tradition"}
        </p>
      </header>
      <div className={`${styles.schoolBanner} ${schools.length === 3 ? styles.threeSchoolBanner : ""}`} aria-label="Universities in this rivalry">
        {schools.map((school) => school.externalUrl ? (
          <a key={school.slug} href={school.externalUrl} target="_blank" rel="noopener noreferrer"
            className={styles.schoolPanel} style={{ backgroundColor: school.background, color: school.foreground, ["--rivalry-secondary" as string]: school.secondary }}>
            <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.name} primary={school.background} secondary={school.secondary} context="rivalry" variant="rivalry" />
            <span className={styles.panelLabel}>{school.name}</span>
            <span className={styles.panelHint}>Visit athletics website (external)</span>
          </a>
        ) : (
          <Link key={school.slug} href={"/schools/" + school.slug}
            className={styles.schoolPanel} style={{ backgroundColor: school.background, color: school.foreground, ["--rivalry-secondary" as string]: school.secondary }}>
            <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.name} primary={school.background} secondary={school.secondary} context="rivalry" variant="rivalry" />
            <span className={styles.panelLabel}>{school.name}</span>
            <span className={styles.panelHint}>Explore this school</span>
          </Link>
        ))}
      </div>
      {schools.some((school) => !school.verified) && (
        <p className={styles.colorNote}>
          Where a university&apos;s digital colors are still being verified, a neutral Celebrate The Game color is shown.
        </p>
      )}
      <article className={styles.story} aria-label={rivalry.title + " feature story"}>
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>
      <aside className={styles.notes} aria-label="Sources and historical context">
        <h2>Sources &amp; historical context</h2>
        {nameNote?.history && <p>{nameNote.history}</p>}
        {rivalry.backgroundNote && <p>{rivalry.backgroundNote}</p>}
        {nameNote?.source && !rivalry.sources.some((item)=>item.href===nameNote.source) && <p><a href={nameNote.source}>Background on the rivalry name</a></p>}
        <ul>
          {rivalry.sources.map((source) => (
            <li key={source.href}><a href={source.href}>{source.title}</a></li>
          ))}
        </ul>
      </aside>
      <ContributionLinks sourcePath={"/rivalries/" + id} />
      <footer className={styles.footer}>
        <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
        <Link href="/rivalries" className={styles.indexLink}>Explore more rivalry stories</Link>
        <div className={styles.backLinks}>
          {schools.map((school) => school.externalUrl ? (
            <a key={school.slug} href={school.externalUrl} target="_blank" rel="noopener noreferrer">
              Explore {school.name} (external)
            </a>
          ) : (
            <Link key={school.slug} href={"/schools/" + school.slug}>
              Explore {school.name}
            </Link>
          ))}
        </div>
      </footer>
    </main>
  );
}

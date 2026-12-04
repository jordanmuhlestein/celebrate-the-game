import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getConferenceArticle } from "@/lib/conferences/conferenceArticlePilot";
import { getConferencePilot } from "@/lib/conferences/pilotMemberships";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "./ConferenceArticlePage.module.css";

export default async function ConferenceArticlePage({
  params,
}: {
  params: Promise<{ slug: string; storySlug: string }>;
}) {
  const { slug, storySlug } = await params;
  const conference = getConferencePilot(slug);
  const article = getConferenceArticle(slug, storySlug);

  if (!conference || !article) notFound();

  const primary = conference.colors?.primary ?? "#234448";
  const secondary = conference.colors?.secondary ?? "#C69647";

  return (
    <main className={styles.page} style={{ "--conference-primary": primary, "--conference-secondary": secondary } as CSSProperties}>
      <article className={styles.shell}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/conferences">Conference directory</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/conferences/${conference.slug}`}>{conference.name}</Link>
        </nav>
        <header className={styles.header}>
          <p className={styles.kicker}>{conference.isCategory ? "FBS football story" : "Conference story"}</p>
          <h1>{article.title}</h1>
          <p className={styles.deck}>{conference.name}</p>
          <div className={styles.meta}>
            <span>{article.wordCount} words</span>
            <span>{article.sources.length} cited sources</span>
          </div>
        </header>
        <aside className={styles.reviewNote}>
          <strong>Editorial draft</strong>
          <span>This sourced story is prepared for review. It is not published copy.</span>
        </aside>
        <div className={styles.body}>
          {article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <section className={styles.sources} aria-labelledby="sources-heading">
          <h2 id="sources-heading">Sources</h2>
          <ol>
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<span aria-hidden="true"> ↗</span></a>
              </li>
            ))}
          </ol>
        </section>
        <footer className={styles.footer}>
          <Link href={`/conferences/${conference.slug}`} style={{ backgroundColor: primary, color: readableTextOn(primary) }}>
            Back to {conference.shortName}
          </Link>
        </footer>
      </article>
    </main>
  );
}

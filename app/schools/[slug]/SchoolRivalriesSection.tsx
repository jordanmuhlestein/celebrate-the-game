import Link from "next/link";
import { readableTextOn } from "@/lib/schoolCardTheme";
import type { RivalrySource } from "@/lib/rivalries/verifiedPilots";
import styles from "./SchoolRivalriesSection.module.css";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

export type RivalryCard = {
  id: string;
  title: string;
  sport: string;
  status: "Active" | "Intermittent" | "Historic";
  sourceSchoolName: string;
  sourceSchoolSlug: string;
  opponentName: string;
  opponentSlug: string;
  opponents: readonly { slug: string; name: string; externalUrl?: string; color: string | null }[];
  sourceSchoolColor: string | null;
  sourceColorName: string | null;
  opponentSchoolColor: string | null;
  opponentColorName: string | null;
  paragraphs: readonly [string, string];
  highlight?: string;
  backgroundNote?: string;
  sources: readonly RivalrySource[];
  articleHref?: string;
};

function RivalryCardView({ card }: { card: RivalryCard }) {
  const sourceColor = card.sourceSchoolColor ?? "#234448";

  return (
    <article className={styles.card}>
      <div className={`${styles.identityArtwork} ${card.opponents.length > 1 ? styles.multiParticipantArtwork : ""}`} role="group" aria-label="Schools represented in this rivalry">
        <div className={styles.schoolColorBlock} style={{ backgroundColor: sourceColor, color: readableTextOn(sourceColor) }}>
          <SchoolIdentityMark schoolSlug={card.sourceSchoolSlug} schoolName={card.sourceSchoolName} primary={sourceColor} context="rivalry" variant="rivalry" />
          <span className={styles.schoolLabel}>{card.sourceSchoolName}</span>
        </div>
        {card.opponents.map((opponent) => {
          const color = opponent.color ?? "#234448";
          return (
            <div key={opponent.slug} className={styles.schoolColorBlock} style={{ backgroundColor: color, color: readableTextOn(color) }}>
              <SchoolIdentityMark schoolSlug={opponent.slug} schoolName={opponent.name} primary={color} context="rivalry" variant="rivalry" />
              {opponent.externalUrl ? (
                <a className={`${styles.schoolLabel} ${styles.schoolLink}`} href={opponent.externalUrl} target="_blank" rel="noopener noreferrer">
                  {opponent.name} (external)
                </a>
              ) : (
                <Link className={`${styles.schoolLabel} ${styles.schoolLink}`} href={`/schools/${opponent.slug}`}>
                  {opponent.name}
                </Link>
              )}
            </div>
          );
        })}
        {card.opponents.length === 1 && <span className={styles.junction} aria-hidden="true">&amp;</span>}
      </div>
      <div className={styles.cardBody}>
        <p className={styles.sport}>
          {card.sport} · {card.status === "Historic" ? "Historic rivalry" : card.status === "Intermittent" ? "Intermittent meetings" : "Continuing tradition"}
        </p>
        <h3>{card.articleHref ? <Link className={styles.storyTitleLink} href={card.articleHref}>{card.title}</Link> : card.title}</h3>
        <div className={styles.story}>
          {card.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        {card.highlight && <p className={styles.highlight}>{card.highlight}</p>}
        {card.articleHref && (
          <Link className={styles.articleLink} href={card.articleHref}>
            Read the full rivalry story <span aria-hidden="true">→</span>
          </Link>
        )}
        {card.opponents.length === 1 && !card.opponents[0].externalUrl ? (
          <Link className={styles.link} href={`/schools/${card.opponentSlug}`}>
            Get to know {card.opponentName} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <p className={styles.link}>
            Explore the other universities:{" "}
            {card.opponents.map((opponent, index) => (
              <span key={opponent.slug}>
                {index > 0 ? " · " : ""}
                {opponent.externalUrl ? (
                  <a href={opponent.externalUrl} target="_blank" rel="noopener noreferrer">{opponent.name} (athletics site)</a>
                ) : (
                  <Link href={"/schools/" + opponent.slug}>{opponent.name}</Link>
                )}
              </span>
            ))}
          </p>
        )}
        <details className={styles.sources}>
          <summary>Sources &amp; historical notes</summary>
          {card.backgroundNote && <p>{card.backgroundNote}</p>}
          <ul>
            {card.sources.map((source) => (
              <li key={source.href}><a href={source.href}>{source.title}</a></li>
            ))}
          </ul>
        </details>
        {(!card.sourceSchoolColor || !card.opponentSchoolColor) && (
          <p className={styles.colorNote}>Some school-color values are still undergoing verification.</p>
        )}
      </div>
    </article>
  );
}

export default function SchoolRivalriesSection({
  schoolName,
  cards,
}: {
  schoolName: string;
  cards: RivalryCard[];
}) {
  const featured = cards.slice(0, 3);
  const additional = cards.slice(3);

  return (
    <section className={styles.section} aria-labelledby="school-rivalries-title">
      <p className={styles.eyebrow}>Shared traditions, different colors</p>
      <h2 id="school-rivalries-title">Rivalries</h2>
      <p className={styles.intro}>
        Rivalries are more than a game on the calendar. Meet the schools, stories and shared
        traditions that mean so much to the communities on both sides.
      </p>
      <Link className={styles.libraryLink} href="/rivalries">Browse the Rivalry Stories collection <span aria-hidden="true">→</span></Link>
      {cards.length ? (
        <>
          <div className={styles.grid}>
            {featured.map((card) => <RivalryCardView card={card} key={card.id} />)}
          </div>
          {additional.length > 0 && (
            <details className={styles.more}>
              <summary>Explore all rivalries ({cards.length})</summary>
              <div className={styles.grid}>
                {additional.map((card) => <RivalryCardView card={card} key={card.id} />)}
              </div>
            </details>
          )}
        </>
      ) : (
        <p className={styles.empty}>
          We are gathering the stories of the rivalries connected with {schoolName}. Each researched
          relationship will appear here with the traditions and voices of both schools.
        </p>
      )}
    </section>
  );
}

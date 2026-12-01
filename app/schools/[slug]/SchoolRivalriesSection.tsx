import Link from "next/link";
import type { RivalrySource } from "@/lib/rivalries/verifiedPilots";
import styles from "./SchoolRivalriesSection.module.css";

export type RivalryCard = {
  id: string;
  title: string;
  sport: string;
  sourceSchoolName: string;
  opponentName: string;
  opponentSlug: string;
  sourceSchoolColor: string | null;
  sourceColorName: string | null;
  opponentSchoolColor: string | null;
  opponentColorName: string | null;
  paragraphs: readonly [string, string];
  highlight?: string;
  backgroundNote?: string;
  sources: readonly RivalrySource[];
};

function RivalryCardView({ card }: { card: RivalryCard }) {
  return (
    <article className={styles.card}>
      <div className={styles.identityArtwork} aria-hidden="true">
        <span style={{ backgroundColor: card.sourceSchoolColor ?? "#234448" }} />
        <span style={{ backgroundColor: card.opponentSchoolColor ?? "#d5a14a" }} />
        <span className={styles.junction}>&amp;</span>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.sport}>{card.sport} · A shared tradition</p>
        <h3>{card.title}</h3>
        <div className={styles.schoolDuo} aria-label="Schools and colors represented in this rivalry">
          <span className={styles.schoolIdentity}>
            <span className={styles.swatch} style={{ backgroundColor: card.sourceSchoolColor ?? "#234448" }} aria-hidden="true" />
            <span>{card.sourceSchoolName}{card.sourceColorName ? <small>{card.sourceColorName}</small> : null}</span>
          </span>
          <span className={styles.ampersand} aria-hidden="true">&amp;</span>
          <span className={styles.schoolIdentity}>
            <span className={styles.swatch} style={{ backgroundColor: card.opponentSchoolColor ?? "#d5a14a" }} aria-hidden="true" />
            <span>
              <Link href={`/schools/${card.opponentSlug}`}>{card.opponentName}</Link>
              {card.opponentColorName ? <small>{card.opponentColorName}</small> : null}
            </span>
          </span>
        </div>
        <div className={styles.story}>
          {card.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        {card.highlight && <p className={styles.highlight}>{card.highlight}</p>}
        <Link className={styles.link} href={`/schools/${card.opponentSlug}`}>
          Get to know {card.opponentName} <span aria-hidden="true">→</span>
        </Link>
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

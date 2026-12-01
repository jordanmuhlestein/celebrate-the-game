import Link from "next/link";
import styles from "./SchoolRivalriesSection.module.css";

export type RivalryCard = {
  id: string;
  name: string;
  opponentName: string;
  opponentSlug: string | null;
  sourceSchoolColor: string | null;
  opponentSchoolColor: string | null;
};

function RivalryCardView({ card, schoolName }: { card: RivalryCard; schoolName: string }) {
  return (
    <article className={styles.card}>
      <div className={styles.colors} aria-hidden="true">
        <span style={{ backgroundColor: card.sourceSchoolColor ?? "#234448" }} />
        <span style={{ backgroundColor: card.opponentSchoolColor ?? "#d5a14a" }} />
      </div>
      <div className={styles.cardBody}>
        <h3>{card.name}</h3>
        <p className={styles.opponents}>{schoolName} · {card.opponentName}</p>
        <p className={styles.description}>
          We are gathering the stories and traditions that make this rivalry meaningful to both communities.
        </p>
        {card.opponentSlug ? (
          <Link className={styles.link} href={`/schools/${card.opponentSlug}`}>
            Explore {card.opponentName} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <p className={styles.sourceNote}>Opponent profile link pending verification.</p>
        )}
        {(!card.sourceSchoolColor || !card.opponentSchoolColor) && (
          <p className={styles.sourceNote}>
            School-color verification is in progress; the accent may use CTG heritage colors temporarily.
          </p>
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
        Every rivalry connects two school communities. Discover the traditions they share,
        and get to know the university on the other side.
      </p>
      {cards.length ? (
        <>
          <div className={styles.grid}>
            {featured.map((card) => <RivalryCardView card={card} key={card.id} schoolName={schoolName} />)}
          </div>
          {additional.length > 0 && (
            <details className={styles.more}>
              <summary>Explore all rivalries ({cards.length})</summary>
              <div className={styles.grid}>
                {additional.map((card) => <RivalryCardView card={card} key={card.id} schoolName={schoolName} />)}
              </div>
            </details>
          )}
        </>
      ) : (
        <p className={styles.empty}>
          We are still researching the rivalries and shared traditions connected with this school.
        </p>
      )}
    </section>
  );
}

import Link from "next/link";
import styles from "./DirectoryIntro.module.css";

type DirectoryIntroProps = {
  edition: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  primaryCount: number;
  primaryLabel: string;
  secondaryCount: number;
  secondaryLabel: string;
  alternateHref: string;
  alternateLabel: string;
};

/** A shared editorial opening for both collegiate discovery directories. */
export default function DirectoryIntro({
  edition,
  titleLead,
  titleAccent,
  description,
  primaryCount,
  primaryLabel,
  secondaryCount,
  secondaryLabel,
  alternateHref,
  alternateLabel,
}: DirectoryIntroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowMark} aria-hidden="true" />
          Celebrate The Game <span className={styles.eyebrowDivider} aria-hidden="true">/</span> {edition}
        </p>
        <h1 className={styles.title}>
          {titleLead} <em>{titleAccent}</em>
        </h1>
        <p className={styles.description}>{description}</p>
        <Link className={styles.otherDirectory} href={alternateHref}>
          {alternateLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <aside className={styles.atAGlance} aria-label="Directory at a glance">
        <p className={styles.asideEyebrow}>Your collegiate field guide</p>
        <div className={styles.primaryStat}>
          <span className={styles.primaryNumber}>{primaryCount.toLocaleString("en-US")}</span>
          <span className={styles.primaryLabel}>{primaryLabel}</span>
        </div>
        <div className={styles.statRule} aria-hidden="true" />
        <div className={styles.secondaryStat}>
          <span className={styles.secondaryNumber}>{secondaryCount.toLocaleString("en-US")}</span>
          <span className={styles.secondaryLabel}>{secondaryLabel}</span>
        </div>
        <p className={styles.motto}>Cheer for your team.<br />Respect your opponent.<br /><strong>Celebrate the game.</strong></p>
      </aside>
    </header>
  );
}

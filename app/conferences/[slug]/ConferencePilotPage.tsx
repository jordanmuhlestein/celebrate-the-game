import Link from "next/link";
import type { CSSProperties } from "react";
import { readableTextOn } from "@/lib/schoolCardTheme";
import type { ConferencePilot, ConferenceInstitution } from "@/lib/conferences/pilotMemberships";
import styles from "./ConferencePilotPage.module.css";

function InstitutionCard({ institution }: { institution: ConferenceInstitution }) {
  const isExternal = institution.href.startsWith("http");
  return (
    <li className={styles.member}>
      <div>
        <h3>{isExternal ? <a href={institution.href} target="_blank" rel="noopener noreferrer">{institution.name}</a> : <Link href={institution.href}>{institution.name}</Link>}</h3>
        <p>{institution.scope}</p>
      </div>
      <span className={styles.memberType}>{institution.kind === "football-only" ? "Football-only" : institution.kind === "affiliate" ? "Sport affiliate" : "Full member"}</span>
    </li>
  );
}

export default function ConferencePilotPage({ conference }: { conference: ConferencePilot }) {
  const footballOnlyCount = conference.affiliates.filter((institution) => institution.kind === "football-only").length;
  const secondMetric = footballOnlyCount > 0
    ? { count: footballOnlyCount, label: "Football-only members" }
    : conference.affiliateCount != null
      ? { count: conference.affiliateCount, label: "Affiliate sport memberships" }
      : conference.affiliates.length > 0
        ? { count: conference.affiliates.length, label: "Affiliate institutions" }
        : conference.footballCount != null
          ? { count: conference.footballCount, label: "Football programs" }
          : null;

  return (
    <main className={styles.page} style={{ "--conference-primary": conference.colors.primary, "--conference-secondary": conference.colors.secondary } as CSSProperties}>
      <div className={styles.shell}>
        <Link href="/conferences" className={styles.back}>← All conferences</Link>
        <header className={styles.hero}>
          <div className={styles.heroRail} aria-hidden="true"><span /><span /></div>
          <p className={styles.kicker}>Conference field guide</p>
          <h1>{conference.name}</h1>
          <p className={styles.intro}>{conference.introduction}</p>
          <p className={styles.membershipNote}>{conference.membershipNote}</p>
          <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
          <div className={styles.metrics}>
            <div><strong>{conference.fullMembers.length}</strong><span>Full institutions</span></div>
            {secondMetric && <div><strong>{secondMetric.count}</strong><span>{secondMetric.label}</span></div>}
          </div>
        </header>

        <section className={styles.identity} aria-labelledby="identity-heading">
          <div>
            <p className={styles.kicker}>Current brand identity</p>
            <h2 id="identity-heading">The colors you’ll see</h2>
            <p>{conference.colorNote}</p>
          </div>
          <div className={styles.swatches} aria-label={`${conference.shortName} colors`}>
            <div style={{ background: conference.colors.primary, color: readableTextOn(conference.colors.primary) }}><span>{conference.colorsVerified ? "Primary" : "Provisional primary"}</span><code>{conference.colors.primary}</code></div>
            <div style={{ background: conference.colors.secondary, color: readableTextOn(conference.colors.secondary) }}><span>{conference.colorsVerified ? "Secondary" : "Provisional secondary"}</span><code>{conference.colors.secondary}</code></div>
            {conference.colors.accent && <div style={{ background: conference.colors.accent, color: readableTextOn(conference.colors.accent) }}><span>Accent</span><code>{conference.colors.accent}</code></div>}
          </div>
          <div className={styles.sourceLinks}>
            <a href={conference.colorSource} target="_blank" rel="noopener noreferrer">Official branding source ↗</a>
            <a href={conference.historySource} target="_blank" rel="noopener noreferrer">Official conference history ↗</a>
          </div>
        </section>

        <section className={styles.roster} aria-labelledby="members-heading">
          <div className={styles.sectionHeading}>
            <div><p className={styles.kicker}>Membership in 2026–27</p><h2 id="members-heading">The institutions</h2></div>
            <a href={conference.membershipSource} target="_blank" rel="noopener noreferrer">Verify against the conference ↗</a>
          </div>
          <ul className={styles.grid}>{conference.fullMembers.map((institution) => <InstitutionCard key={institution.name} institution={institution} />)}</ul>
          {conference.affiliates.length > 0 && (
            <div className={styles.affiliateSection}>
              <h3>Other membership roles</h3>
              <p>Each entry shows the sports in which the institution competes in this conference and its membership category.</p>
              <ul className={styles.grid}>{conference.affiliates.map((institution) => <InstitutionCard key={institution.name} institution={institution} />)}</ul>
            </div>
          )}
        </section>

        <section className={styles.editorial} aria-labelledby="stories-heading">
          <p className={styles.kicker}>The stories behind the league</p>
          <h2 id="stories-heading">A conference is made of people and places.</h2>
          <p>Three original, sourced feature drafts are ready for editorial review. The cards below preview the stories; publication remains a separate step.</p>
          <div className={styles.storyGrid}>
            {conference.stories.map((story, index) => (
              <article className={styles.storyCard} key={story.title}>
                <span className={styles.storyNumber}>Story {index + 1}</span>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

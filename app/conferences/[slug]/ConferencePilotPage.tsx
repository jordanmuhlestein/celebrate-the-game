import { hasBasketballCoverage } from "@/lib/basketball/pilot";
import Link from "next/link";
import type { CSSProperties } from "react";
import { readableTextOn } from "@/lib/schoolCardTheme";
import type { ConferencePilot, ConferenceInstitution } from "@/lib/conferences/pilotMemberships";
import { conferenceArticleDirectory } from "@/lib/conferences/conferenceArticlePilot";
import styles from "./ConferencePilotPage.module.css";
import ConferenceTimeline from "./ConferenceTimeline";
import { getHistoryForConference } from "@/lib/conferences/membershipHistory";
import { getConferenceSchoolAppearance, schoolIdFromConferenceHref } from "@/lib/conferences/conferenceSchoolVisuals";
import SchoolColorAccent from "@/components/conferences/SchoolColorAccent";
import { getConferenceFootballSections } from "@/lib/conferences/footballSections";

function InstitutionCard({ institution, compact, footballSections }: { institution: ConferenceInstitution; compact: boolean; footballSections: ReadonlySet<string> }) {
  const href = institution.name === "Gonzaga" && hasBasketballCoverage("gonzaga") ? "/schools/gonzaga" : institution.href;
  const isExternal = href.startsWith("http");
  const schoolId = schoolIdFromConferenceHref(href);
  const football = !isExternal && footballSections.has(schoolId ?? "");
  const basketball = institution.kind === "full" && !isExternal && hasBasketballCoverage(schoolId ?? "");
  const appearance = getConferenceSchoolAppearance(schoolId, false, institution.colors);
  return (
    <li className={`${styles.member} ${appearance.hasApprovedLogo ? styles.memberWithLogo : ""}`} style={appearance.style}>
      <SchoolColorAccent schoolId={schoolId}/>
      <div>
        <h3 className={compact ? styles.cardLink : undefined}>{isExternal ? <a href={href} target="_blank" rel="noopener noreferrer">{institution.name}{compact && <> ↗<span className="sr-only"> (official athletics site, opens in a new tab)</span></>}</a> : <Link href={href}>{institution.name}</Link>}</h3>
        <p>{institution.scope}</p>
        {(football || basketball) && <p className={styles.sportLinks}>
          {football && <Link href={`${href}#football`}>Football<span className="sr-only"> at {institution.name}</span></Link>}
          {basketball && <>
            <Link href={`${href}#basketball-men`}>Men’s Basketball<span className="sr-only"> at {institution.name}</span></Link>
            <Link href={`${href}#basketball-women`}>Women’s Basketball<span className="sr-only"> at {institution.name}</span></Link>
          </>}
        </p>}
      </div>
          <span className={styles.memberType}>{institution.kind === "independent" ? "Independent FBS program" : institution.kind === "football-only" ? "Football-only" : institution.kind === "affiliate" ? "Sport affiliate" : institution.kind === "reclassifying" ? "Reclassifying" : "Full member"}</span>
    </li>
  );
}

export default async function ConferencePilotPage({ conference, compact = false }: { conference: ConferencePilot; compact?: boolean }) {
  const schoolIds = [...conference.fullMembers, ...conference.affiliates].flatMap(({ href }) => {
    const id = schoolIdFromConferenceHref(href);
    return id && href.startsWith("/schools/") ? [id] : [];
  });
  const footballSections = await getConferenceFootballSections(schoolIds);
  const history = getHistoryForConference(conference.slug);
  const relatedHistory: Record<string, {slug:string;name:string}[]> = {
    "pac-12": [{slug:"pcc",name:"Pacific Coast Conference"},{slug:"wac",name:"Western Athletic Conference"}],
    "big-12": [{slug:"big-eight",name:"Big Six / Big Seven / Big Eight"},{slug:"missouri-valley",name:"Missouri Valley Conference"},{slug:"swc",name:"Southwest Conference"}],
    sec: [{slug:"siaa",name:"Southern Intercollegiate Athletic Association"},{slug:"southern-conference",name:"Southern Conference"},{slug:"swc",name:"Southwest Conference"}],
    acc: [{slug:"siaa",name:"Southern Intercollegiate Athletic Association"},{slug:"southern-conference",name:"Southern Conference"},{slug:"big-east",name:"Big East Conference"}],
    aac: [{slug:"big-east",name:"Big East Conference"}],
    "mountain-west": [{slug:"wac",name:"Western Athletic Conference"}],
    cusa: [{slug:"wac",name:"Western Athletic Conference"}]
  };
  const related = relatedHistory[conference.slug] ?? [];
  const primaryColor = conference.colors?.primary ?? "#234448";
  const secondaryColor = conference.colors?.secondary ?? "#C69647";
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
    <main className={styles.page} style={{ "--conference-primary": primaryColor, "--conference-secondary": secondaryColor } as CSSProperties}>
      <div className={styles.shell}>
        <Link href="/conferences" className={styles.back}>← All conferences</Link>
        <header className={styles.hero}>
          {conference.colors && <div className={styles.heroRail} aria-hidden="true"><span /><span /></div>}
          <p className={styles.kicker}>{conference.isCategory ? "Football category" : "Conference field guide"}</p>
          <h1>{conference.name}</h1>
          <p className={styles.intro}>{conference.introduction}</p>
          {conference.membershipNote && <p className={styles.membershipNote}>{conference.membershipNote}</p>}
          <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
          <div className={styles.metrics}>
            <div><strong>{conference.fullMembers.length}</strong><span>{conference.programCountLabel ?? "Full institutions"}</span></div>
            {secondMetric && <div><strong>{secondMetric.count}</strong><span>{secondMetric.label}</span></div>}
          </div>
        </header>

        <section className={styles.identity} aria-labelledby="identity-heading">
          <div>
            <p className={styles.kicker}>{conference.colors ? "Current brand identity" : "Identity note"}</p>
            <h2 id="identity-heading">{conference.colors ? "The colors you’ll see" : conference.isCategory ? "No shared conference palette" : "No single conference palette"}</h2>
            <p>{conference.colorNote}</p>
          </div>
          {conference.colors && <div className={styles.swatches} aria-label={`${conference.shortName} colors`}>
            <div style={{ background: conference.colors.primary, color: readableTextOn(conference.colors.primary) }}><span>{conference.colorsVerified ? "Primary" : compact ? "Approximate primary" : "Provisional primary"}</span><code>{conference.colors.primary}</code></div>
            <div style={{ background: conference.colors.secondary, color: readableTextOn(conference.colors.secondary) }}><span>{conference.colorsVerified ? "Secondary" : compact ? "Approximate secondary" : "Provisional secondary"}</span><code>{conference.colors.secondary}</code></div>
            {conference.colors.accent && <div style={{ background: conference.colors.accent, color: readableTextOn(conference.colors.accent) }}><span>{!conference.colorsVerified && compact ? "Approximate accent" : "Accent"}</span><code>{conference.colors.accent}</code></div>}
          </div>}
          <div className={styles.sourceLinks}>
            {conference.colorSource && <a href={conference.colorSource} target="_blank" rel="noopener noreferrer">{conference.colors ? "Color evidence source" : "Brand identity source"} ↗</a>}
            <a href={conference.historySource} target="_blank" rel="noopener noreferrer">{conference.isCategory ? "Background and current classification" : "Official conference history"} ↗</a>
          </div>
        </section>

        <section className={styles.roster} aria-labelledby="members-heading">
          <div className={styles.sectionHeading}>
            <div><p className={styles.kicker}>{conference.isCategory ? "2026 FBS football classification" : "Membership in 2026–27"}</p><h2 id="members-heading">{conference.isCategory || conference.programCountLabel === "Football programs" ? "The programs" : "The institutions"}</h2></div>
            <a href={conference.membershipSource} target="_blank" rel="noopener noreferrer">Verify against the conference ↗</a>
          </div>
          <ul className={styles.grid}>{conference.fullMembers.map((institution) => <InstitutionCard key={institution.name} institution={institution} compact={compact} footballSections={footballSections} />)}</ul>
          {conference.affiliates.length > 0 && (
            <div className={styles.affiliateSection}>
              <h3>{compact ? "Sport affiliates" : "Other membership roles"}</h3>
              {!compact && <p>Each entry shows the sports in which the institution competes in this conference and its membership category.</p>}
              <ul className={styles.grid}>{conference.affiliates.map((institution) => <InstitutionCard key={institution.name} institution={institution} compact={compact} footballSections={footballSections} />)}</ul>
            </div>
          )}
        </section>

        {!compact && history && <ConferenceTimeline history={history} />}
        {related.length > 0 && (
          <p style={{margin:"18px 0 12px",color:"#426063",lineHeight:1.8}}>
            Explore related conference histories:{" "}
            {related.map((entry,index)=>(
              <span key={entry.slug}>{index>0 ? " · " : ""}<Link href={`/conferences/history/${entry.slug}`}>{entry.name} →</Link></span>
            ))}
          </p>
        )}

        {conference.stories.length > 0 && <section className={styles.editorial} aria-labelledby="stories-heading">
          <p className={styles.kicker}>{conference.isCategory ? "Separate football journeys" : "The stories behind the league"}</p>
          <h2 id="stories-heading">{conference.isCategory ? "Two programs, two histories." : "A conference is made of people and places."}</h2>
          <p>Each story offers a different way into the league’s history, places, and people. Follow a link for the full feature and its sources.</p>
          <div className={styles.storyGrid}>
            {conference.stories.map((story) => (
              <article className={styles.storyCard} key={story.title}>
                <span className={styles.storyTheme}>{story.theme}</span>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
                {conferenceArticleDirectory[conference.slug]?.find((article) => article.title === story.title) && (
                  <Link
                    className={styles.storyLink}
                    href={`/conferences/${conference.slug}/stories/${conferenceArticleDirectory[conference.slug].find((article) => article.title === story.title)?.slug}`}
                  >
                    Read the story<span className="sr-only">: {story.title}</span> <span aria-hidden="true">→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>}
      </div>
    </main>
  );
}

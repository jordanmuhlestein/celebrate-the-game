import Link from "next/link";
import { readableTextOn } from "@/lib/schoolCardTheme";
import { validColorHex } from "@/lib/schoolColorPresentation";
import { getConferencePilot } from "@/lib/conferences/pilotMemberships";
import { getDivisionIFieldGuide } from "@/lib/conferences/divisionIFieldGuides";
import styles from "./ConferencesDirectory.module.css";

type Conference = {
  ConferenceID: number;
  ConferenceName: string;
  ConferenceAbbreviation: string;
  ConferenceSlug: string;
  ConferencePrimaryColor: string | null;
  ConferenceSecondaryColor: string | null;
  FoundedYear: number | null;
  ConferenceDescription: string | null;
};

const getConferenceGuide = (slug: string) => getConferencePilot(slug) ?? getDivisionIFieldGuide(slug);

const fbsConferenceSlugs = new Set([
  "aac", "acc", "big-12", "big-ten", "cusa", "mac",
  "independents", "mountain-west", "pac-12", "sec", "sun-belt",
]);

export default function ConferencesDirectory({
  conferences,
  schoolCounts,
}: {
  conferences: Conference[];
  schoolCounts: Record<number, number>;
}) {
  const sorted = [...conferences].sort((a, b) =>
    (getConferenceGuide(a.ConferenceSlug)?.name ?? a.ConferenceName)
      .localeCompare(getConferenceGuide(b.ConferenceSlug)?.name ?? b.ConferenceName, "en-US"),
  );
  const groups = [
    { title: "FBS conferences", entries: sorted.filter(({ ConferenceSlug }) => fbsConferenceSlugs.has(ConferenceSlug)) },
    { title: "Other Division I conferences", entries: sorted.filter(({ ConferenceSlug }) =>
      !fbsConferenceSlugs.has(ConferenceSlug)) },
  ];
  return (
    <section className={styles.section} aria-labelledby="conference-list-heading">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.kicker}>A place for every tradition</p>
          <h2 id="conference-list-heading" className={styles.heading}>The conference directory</h2>
        </div>
        <p className={styles.results}><strong>{conferences.length}</strong> entries in the guide</p>
      </div>
      {groups.filter(({ entries }) => entries.length > 0).map(({ title, entries }) => (
        <div className={styles.group} key={title}>
          <h3 className={styles.groupHeading}>{title}</h3>
          <div className={styles.grid}>
            {entries.map((conference) => {
              const pilot = getConferenceGuide(conference.ConferenceSlug);
              const hasPilotColors = pilot ? pilot.colors != null : true;
              const first = validColorHex(pilot ? pilot.colors?.primary : conference.ConferencePrimaryColor) ?? "#234448";
              const second = validColorHex(pilot ? pilot.colors?.secondary : conference.ConferenceSecondaryColor) ?? "#D5A14A";
              const count = pilot?.fullMembers.length ?? schoolCounts[conference.ConferenceID] ?? 0;
              const foundedYear = pilot?.foundedYear === undefined ? conference.FoundedYear : pilot.foundedYear;
              return (
                <Link key={conference.ConferenceID} href={`/conferences/${conference.ConferenceSlug}`} className={styles.card}>
                  {hasPilotColors && <div className={styles.cardRail} aria-hidden="true">
                    <span style={{ backgroundColor: first }} />
                    <span style={{ backgroundColor: second }} />
                  </div>}
                  <div className={styles.cardContent}>
                    <p className={styles.cardEyebrow}>{pilot?.isCategory ? "Football category" : "Conference guide"}</p>
                    <div className={styles.cardIdentity}>
                      <div className={`${styles.conferenceMark} ${!hasPilotColors ? styles.conferenceMarkNeutral : ""}`} style={hasPilotColors ? { backgroundColor: first, color: readableTextOn(first) } : undefined} aria-hidden="true">
                        <span>{pilot?.shortName ?? conference.ConferenceAbbreviation}</span>
                        {hasPilotColors && <span className={styles.conferenceMarkStripe} style={{ backgroundColor: second }} />}
                      </div>
                      <h4>{pilot?.name ?? conference.ConferenceName}</h4>
                    </div>
                    <p className={styles.description}>{pilot?.directorySummary ?? conference.ConferenceDescription ?? "Discover the schools and traditions of this conference."}</p>
                    <div className={styles.details}>
                      <div className={styles.schoolCount}><strong>{count}</strong><span>{pilot?.programCountLabel ?? (pilot ? "Full institutions" : `Member ${count === 1 ? "school" : "schools"}`)}</span></div>
                      {foundedYear != null && foundedYear > 0 && (
                        <div className={styles.founded}><span>Founded</span><strong>{foundedYear}</strong></div>
                      )}
                    </div>
                  </div>
                  <div className={styles.cardFooter}>
                    <span>{pilot?.isCategory ? "Explore this category" : "Explore this conference"}</span>
                    <span className={styles.cardArrow} aria-hidden="true">↗</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      {conferences.length === 0 && <p className={styles.emptyState}>Conference information is not available at the moment.</p>}
    </section>
  );
}

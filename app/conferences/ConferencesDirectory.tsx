import Link from "next/link";
import { readableTextOn } from "@/lib/schoolCardTheme";
import { validColorHex } from "@/lib/schoolColorPresentation";
import { getConferencePilot } from "@/lib/conferences/pilotMemberships";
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

export default function ConferencesDirectory({
  conferences,
  schoolCounts,
}: {
  conferences: Conference[];
  schoolCounts: Record<number, number>;
}) {
  return (
    <section className={styles.section} aria-labelledby="conference-list-heading">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.kicker}>A place for every tradition</p>
          <h2 id="conference-list-heading" className={styles.heading}>The conference directory</h2>
        </div>
        <p className={styles.results}><strong>{conferences.length}</strong> entries in the guide</p>
      </div>
      <div className={styles.listHeading}>
        <p>Browse the conference guides <span aria-hidden="true">—</span> A to Z</p>
        <span>Explore the member schools behind every league, plus the FBS Independents category.</span>
      </div>
      <div className={styles.grid}>
        {conferences.map((conference) => {
          const pilot = getConferencePilot(conference.ConferenceSlug);
          const first = validColorHex(pilot?.colors.primary ?? conference.ConferencePrimaryColor) ?? "#234448";
          const second = validColorHex(pilot?.colors.secondary ?? conference.ConferenceSecondaryColor) ?? "#D5A14A";
          const count = pilot?.fullMembers.length ?? schoolCounts[conference.ConferenceID] ?? 0;
          return (
            <Link key={conference.ConferenceID} href={`/conferences/${conference.ConferenceSlug}`} className={styles.card}>
              <div className={styles.cardRail} aria-hidden="true">
                <span style={{ backgroundColor: first }} />
                <span style={{ backgroundColor: second }} />
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardEyebrow}>Conference guide</p>
                <div className={styles.cardIdentity}>
                  <div className={styles.conferenceMark} style={{ backgroundColor: first, color: readableTextOn(first) }} aria-hidden="true">
                    <span>{conference.ConferenceAbbreviation}</span>
                    <span className={styles.conferenceMarkStripe} style={{ backgroundColor: second }} />
                  </div>
                  <h3>{conference.ConferenceName}</h3>
                </div>
                <p className={styles.description}>{conference.ConferenceDescription || "Discover the schools and traditions of this conference."}</p>
                <div className={styles.details}>
                  <div className={styles.schoolCount}><strong>{count}</strong><span>{pilot ? "Full institutions" : `Member ${count === 1 ? "school" : "schools"}`}</span></div>
                  {conference.FoundedYear != null && conference.FoundedYear > 0 && (
                    <div className={styles.founded}><span>Founded</span><strong>{conference.FoundedYear}</strong></div>
                  )}
                </div>
              </div>
              <div className={styles.cardFooter}>
                <span>Explore this conference</span>
                <span className={styles.cardArrow} aria-hidden="true">↗</span>
              </div>
            </Link>
          );
        })}
      </div>
      {conferences.length === 0 && <p className={styles.emptyState}>Conference information is not available at the moment.</p>}
    </section>
  );
}

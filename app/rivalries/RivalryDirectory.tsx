"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import styles from "./page.module.css";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

export type DirectoryEntry = {
  id: string;
  title: string;
  sport: string;
  schools: { slug: string; name: string; shortName: string; primary: string; secondary: string; ink: string; searchTerms: readonly string[] }[];
  searchTerms: readonly string[];
  nameNote?: string;
  featured: boolean;
};
type DirectoryProps = { entries: DirectoryEntry[] };
const normalize = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
const matches = (search: string, entry: DirectoryEntry) => {
  // Treat ordinary matchup joiners as separators, not required school/rivalry keywords.
  const joiners = new Set(["vs", "versus", "v", "against", "and"]);
  const words = normalize(search).split(" ").filter((word) => word && !joiners.has(word));
  if (!words.length) return true;
  const haystack = normalize([entry.title, entry.nameNote, ...entry.searchTerms,
    ...entry.schools.flatMap((school) => [school.name, school.shortName, school.slug, ...school.searchTerms]),
  ].filter(Boolean).join(" "));
  return words.every((word) => haystack.includes(word));
};
const teamStyle = (school: DirectoryEntry["schools"][number]): CSSProperties & { "--stripe-color": string } => ({
  backgroundColor: school.primary, color: school.ink, "--stripe-color": school.secondary,
});
function titleIdentifiesMatchup({ title, schools }: DirectoryEntry) {
  let remaining = ` ${normalize(title)} `;
  const labels = schools.map((school) => normalize(school.shortName))
    .sort((a, b) => b.length - a.length);
  // Consume longer names first so "Florida State" doesn't count as "Florida" too.
  return labels.every((label) => {
    const phrase = ` ${label} `;
    if (!remaining.includes(phrase)) return false;
    remaining = remaining.replace(phrase, " ");
    return true;
  });
}

export default function RivalryDirectory({ entries }: DirectoryProps) {
  const [search, setSearch] = useState("");
  const [sport, setSport] = useState("all");
  const featured = entries.filter((item) => item.featured);
  const results = entries.filter((entry) =>
    (sport === "all" || (sport === "football" ? entry.sport.toLowerCase().includes("football") : !entry.sport.toLowerCase().includes("football")))
    && matches(search, entry)
  ).sort((a,b) => a.schools.map(x=>x.shortName).join(" ").localeCompare(b.schools.map(x=>x.shortName).join(" ")));

  return (
    <>
      <section className={styles.section} aria-labelledby="featured-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>A celebrated collection, not a ranking</p>
            <h2 id="featured-heading">Featured Rivalries</h2>
            <p className={styles.sectionDescription}>From century-old traditions to unforgettable trophy games, these matchups help us appreciate both sides of college football.</p>
          </div>
          <span className={styles.edition}>STORIES WORTH SHARING</span>
        </div>
        <div className={styles.featuredGrid}>
          {featured.map((entry) => {
            const showSchoolNames = !titleIdentifiesMatchup(entry);
            return (
              <Link key={entry.id} href={`/rivalries/${entry.id}`} className={styles.featuredCard}>
                <div className={`${styles.featuredTeams} ${entry.schools.length===3 ? styles.featuredThree : ""}`}>
                  {entry.schools.map((school, index) => (
                    <div key={school.slug} className={`${styles.featuredTeam} ${index === 0 ? styles.firstTeam : styles.lastTeam}`} style={teamStyle(school)}>
                      <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.name} primary={school.primary} secondary={school.secondary} context="rivalry" variant="rivalry" fallback="none" />
                      {showSchoolNames && <span className={styles.featuredSchoolName}>{school.shortName}</span>}
                    </div>
                  ))}
                </div>
                <div className={styles.featuredBody}>
                  <h3>{entry.title}</h3>
                  <span className={styles.featuredLink}>Discover the story <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <div className={styles.messageBand}><span aria-hidden="true">✦</span><p>A great rivalry gives you every reason to love your team—and one more reason to appreciate somebody else&apos;s.</p><span aria-hidden="true">✦</span></div>
      <section className={styles.section} aria-labelledby="directory-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>Every story in one place</p>
            <h2 id="directory-heading">Explore All Rivalries</h2>
            <p className={styles.sectionDescription}>Search any school, nickname, mascot, trophy, former rivalry name or matchup. The complete history lives on each story page.</p>
          </div>
        </div>
        <div className={styles.searchControls}>
          <label className={styles.searchLabel} htmlFor="rivalry-search">Search the rivalry directory</label>
          <input className={styles.searchInput} id="rivalry-search" type="search" value={search} onChange={(event)=>setSearch(event.target.value)}
            placeholder="Try Red River Shootout, Civil War, Milk Can, Bulldogs, BYU…" autoComplete="off" />
          <label className={styles.sportLabel} htmlFor="rivalry-sport">Sport</label>
          <select className={styles.sportSelect} id="rivalry-sport" value={sport} onChange={(event)=>setSport(event.target.value)}>
            <option value="all">All sports</option><option value="football">Football</option><option value="other">Other sports</option>
          </select>
        </div>
        <p className={styles.resultCount} role="status" aria-live="polite">{results.length} {results.length === 1 ? "story" : "stories"} found</p>
        <div className={styles.directoryScroller}>
          <table className={styles.directoryTable}>
            <thead><tr><th scope="col">Matchup</th><th scope="col">Rivalry / story</th><th scope="col">Read</th></tr></thead>
            <tbody>
              {results.map((entry) => (
                <tr key={entry.id}>
                  <td><div className={styles.matchup}>
                    <div className={styles.colorPips} aria-hidden="true">{entry.schools.map(s=><span key={s.slug} style={{background: `linear-gradient(90deg, ${s.primary} 0 76%, ${s.secondary} 76% 100%)`}} />)}</div>
                    <span>{entry.schools.map(s=>s.shortName).join(" – ")}</span>
                  </div></td>
                  <td><strong>{entry.title}</strong>{entry.nameNote && <span className={styles.directoryAlias}> · {entry.nameNote}</span>}
                    {!entry.sport.toLowerCase().startsWith("football") && <span className={styles.sportTag}> {entry.sport}</span>}</td>
                  <td><Link href={`/rivalries/${entry.id}`}>Read story <span aria-hidden="true">→</span><span className={styles.srOnly}>: {entry.title}</span></Link></td>
                </tr>
              ))}
              {results.length===0 && <tr><td colSpan={3} className={styles.noResults}>No stories match that search. Try a school, trophy, nickname, or former rivalry name.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

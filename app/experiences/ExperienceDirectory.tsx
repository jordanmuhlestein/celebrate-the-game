"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./ExperienceDirectory.module.css";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

import BucketListButton from "@/components/bucket-list/BucketListButton";
import { canWatchFromAfar } from "@/components/bucket-list/watchable";

export type ExperienceCard = {
  slug: string;
  name: string;
  description: string;
  school: string;
  schoolSlug: string;
  primary: string;
  secondary: string;
  foreground: string;
  sportLabel?: string;
};

const PAGE_SIZE = 36;

export default function ExperienceDirectory({ experiences }: { experiences: ExperienceCard[] }) {
  const [query, setQuery] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const schoolOptions = useMemo(() => {
    const unique = new Map<string, string>();
    for (const experience of experiences) {
      if (experience.schoolSlug && experience.school) unique.set(experience.schoolSlug, experience.school);
    }
    return [...unique].sort((a, b) => a[1].localeCompare(b[1]));
  }, [experiences]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return experiences.filter((experience) =>
      (!selectedSchool || experience.schoolSlug === selectedSchool) &&
      (!needle || [experience.name, experience.description, experience.school].some((value) => value.toLocaleLowerCase().includes(needle)))
    );
  }, [experiences, query, selectedSchool]);

  const visible = filtered.slice(0, visibleCount);
  const onSearch = (value: string) => { setQuery(value); setVisibleCount(PAGE_SIZE); };
  const onSchool = (value: string) => { setSelectedSchool(value); setVisibleCount(PAGE_SIZE); };
  const clear = () => { setQuery(""); setSelectedSchool(""); setVisibleCount(PAGE_SIZE); };

  return <>
    <div className={styles.filters} role="search" aria-label="Find college traditions">
      <div className={styles.filterField}>
        <label htmlFor="experience-search">Find a tradition</label>
        <input id="experience-search" type="search" placeholder="Search traditions, foods, game days…" value={query} onChange={(event) => onSearch(event.target.value)} />
      </div>
      <div className={styles.filterField}>
        <label htmlFor="experience-school">Explore by school</label>
        <select id="experience-school" value={selectedSchool} onChange={(event) => onSchool(event.target.value)}>
          <option value="">All schools</option>
          {schoolOptions.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
        </select>
      </div>
      {(query || selectedSchool) && <button className={styles.clearButton} type="button" onClick={clear}>Clear filters</button>}
    </div>
    <p className={styles.resultCount} role="status" aria-live="polite">
      {filtered.length} {filtered.length === 1 ? "tradition" : "traditions"} to discover
      {filtered.length > visible.length ? ` · Showing ${visible.length}` : ""}
    </p>
    {filtered.length ? <div className={styles.grid}>{visible.map((experience) =>
      <article key={experience.slug} className={styles.card}>
      <Link href={`/experiences/${experience.slug}`}>
        <div className={styles.schoolBanner} style={{ backgroundColor: experience.primary, color: experience.foreground }}>
          <SchoolIdentityMark schoolSlug={experience.schoolSlug} schoolName={experience.school || "College tradition"} primary={experience.primary} secondary={experience.secondary} context="experience" variant="banner" fallback="none" />
          <span className={styles.bannerSchool}>{experience.school || "College tradition"}</span>
          <span className={styles.secondaryTriangle} style={{ backgroundColor: experience.secondary }} aria-hidden="true" />
          <span className={styles.secondaryRule} style={{ backgroundColor: experience.secondary }} aria-hidden="true" />
        </div>
        <div className={styles.cardBody}>
          <h3>{experience.name}</h3>
          {experience.sportLabel && <small>{experience.sportLabel}</small>}
          <p>{experience.description || "Discover the people and traditions that make this experience special."}</p>
          <span className={styles.cardLink}>Experience this tradition ↗</span>
        </div>
      </Link>
      <div className="px-4 pb-4"><BucketListButton compact item={{ href: `/experiences/${experience.slug}`, title: experience.name, category: "Experiences", watchable: Boolean(experience.sportLabel?.includes("Basketball")) || canWatchFromAfar(experience.slug) }} /></div>
      </article>
    )}</div> : <div className={styles.emptyState}>
      <h3>No traditions found just yet.</h3>
      <p>Try another school or search term. There are plenty more traditions to discover.</p>
      <button type="button" onClick={clear}>Show all traditions</button>
    </div>}
    {visible.length < filtered.length && <div className={styles.moreWrap}>
      <button className={styles.moreButton} type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
        Show more traditions
      </button>
    </div>}
  </>;
}

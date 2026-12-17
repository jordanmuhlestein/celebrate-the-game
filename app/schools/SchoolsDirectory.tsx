"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import {
  filterDirectorySchools,
  getConferenceOptions,
  getSchoolConferences,
  type DirectorySchool,
  type FootballClassification,
} from "@/lib/schoolDirectory";
import styles from "./SchoolsDirectory.module.css";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

export default function SchoolsDirectory({ schools }: { schools: DirectorySchool[] }) {
  const [search, setSearch] = useState("");
  const [conferenceFilter, setConferenceFilter] = useState("");
  const [footballFilter, setFootballFilter] = useState<FootballClassification | "">("");

  const conferences = useMemo(() => getConferenceOptions(schools), [schools]);
  const filteredSchools = useMemo(
    () => filterDirectorySchools(schools, search, conferenceFilter, footballFilter),
    [schools, search, conferenceFilter, footballFilter],
  );

  const isFiltered = Boolean(search.trim() || conferenceFilter || footballFilter);
  const clearFilters = () => {
    setSearch("");
    setConferenceFilter("");
    setFootballFilter("");
  };

  return (
    <section className={styles.section} aria-labelledby="school-directory-heading">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.kicker}>Find your next school</p>
          <h2 id="school-directory-heading" className={styles.heading}>The school directory</h2>
        </div>
        <p className={styles.results} role="status" aria-live="polite">
          <strong>{filteredSchools.length}</strong> of {schools.length} schools
        </p>
      </div>

      <div className={styles.filterPanel} role="search" aria-label="Search and filter schools">
        <div className={styles.searchGroup}>
          <label className={styles.controlLabel} htmlFor="school-directory-search">Search schools</label>
          <div className={styles.searchControl}>
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" />
            </svg>
            <input
              id="school-directory-search"
              type="search"
              placeholder="School, mascot, city, or nickname"
              autoComplete="off"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
        <div className={styles.selectGroup}>
          <label className={styles.controlLabel} htmlFor="school-conference-filter">Conference</label>
          <select id="school-conference-filter" value={conferenceFilter} onChange={(event) => setConferenceFilter(event.target.value)}>
            <option value="">All conferences</option>
            {conferences.map(([abbreviation, name]) => (
              <option key={abbreviation} value={abbreviation}>{abbreviation} — {name}</option>
            ))}
          </select>
        </div>
        <div className={styles.selectGroup}>
          <label className={styles.controlLabel} htmlFor="school-football-filter">Football classification</label>
          <select id="school-football-filter" value={footballFilter} onChange={(event) => {
            const value = event.target.value;
            setFootballFilter(value === "fbs" || value === "fcs" || value === "none" ? value : "");
          }}>
            <option value="">All Division I</option>
            <option value="fbs">FBS</option>
            <option value="fcs">FCS</option>
            <option value="none">No Division I football</option>
          </select>
        </div>
        {isFiltered && (
          <button className={styles.clearButton} type="button" onClick={clearFilters}>Clear filters</button>
        )}
      </div>

      <div className={styles.listHeading}>
        <p>Browse the schools <span aria-hidden="true">—</span> A to Z</p>
        <span className={styles.listHint}>Select a school to explore its traditions and history.</span>
      </div>

      {filteredSchools.length > 0 ? (
        <div className={styles.grid}>
          {filteredSchools.map((school) => {
            const palette = getSchoolColorPresentation(school.SchoolSlug, school).profile;
            const primary = palette.first.hex ?? "#234448";
            const secondary = palette.second.hex ?? "#D5A14A";
            const cityState = [school.City, school.State].filter(Boolean).join(", ");
            const conference = getSchoolConferences(school).map(item => item.ConferenceAbbreviation).join(" · ");
            return (
              <Link key={school.SchoolID} href={`/schools/${school.SchoolSlug}`} className={styles.card}>
                <div className={styles.cardRail} aria-hidden="true">
                  <span style={{ backgroundColor: primary }} />
                  <span style={{ backgroundColor: secondary }} />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardEyebrow}>School profile</span>
                    {conference && <span className={styles.conferenceTag}>{conference}</span>}
                  </div>
                  <div className={styles.cardIdentity}>
                    <SchoolIdentityMark schoolSlug={school.SchoolSlug} schoolName={school.SchoolName} primary={primary} secondary={secondary} context="directory" variant="directory" />
                    <div className={styles.identityText}>
                      <h3>{school.SchoolName}</h3>
                      <p>{school.Nickname || "Discover the campus"}</p>
                    </div>
                  </div>
                  <div className={styles.cardDetails}>
                    {cityState && <span>{cityState}</span>}
                    {school.FoundingYear && school.FoundingYear > 0 && <span>Est. {school.FoundingYear}</span>}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <span>Explore school profile</span>
                  <span className={styles.cardArrow} aria-hidden="true">↗</span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>No schools found with those filters.</p>
          <p>Try another name or change your filters.</p>
          <button type="button" onClick={clearFilters}>Show all schools</button>
        </div>
      )}
    </section>
  );
}

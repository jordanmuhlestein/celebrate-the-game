"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { SpotlightFeature, SpotlightSchool } from "@/lib/home/dailySpotlight";
import styles from "@/app/WelcomeHome.module.css";
import RivalrySchoolPanels from "@/components/rivalries/RivalrySchoolPanels";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

function SchoolPanel({ school, compact }: { school: SpotlightSchool; compact: boolean }) {
  return <div className={styles.spotlightSchoolPanel} style={{ backgroundColor: school.primary, color: school.ink }}>
    {!compact && <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.label} primary={school.primary} secondary={school.secondary} context="homepage" variant="spotlight" />}
    <span className={styles.spotlightSchoolLabel}>{school.label}</span>
    <span aria-hidden="true" className={styles.spotlightSecondaryTriangle} style={{ backgroundColor: school.secondary }} />
    <span aria-hidden="true" className={styles.spotlightSecondaryEdge} style={{ backgroundColor: school.secondary }} />
  </div>;
}
function Palette({ feature, compact = false }: { feature: SpotlightFeature; compact?: boolean }) {
  if (feature.href.startsWith("/rivalries/")) {
    return <RivalrySchoolPanels context="homepage"
      schools={feature.schools.map((school) => ({ ...school, name: school.label }))} />;
  }
  if (feature.cover && feature.schools[0]) {
    const school = feature.schools[0];
    return <div className={styles.spotlightPhotoAccent}
      style={{ backgroundColor: school.primary, color: school.ink, borderBottomColor: school.secondary }}>{school.label}</div>;
  }
  const label = feature.schools.map(s => `${s.label}: ${s.primaryName} and ${s.secondaryName}`).join("; ");
  return <div role="img" aria-label={label} className={compact ? styles.spotlightVisualCompact : styles.spotlightVisualLarge}>
    {feature.schools.map(s => <SchoolPanel school={s} compact={compact} key={s.slug} />)}
    {feature.schools.length === 2 && <span className={styles.spotlightVs} aria-hidden="true">vs.</span>}
  </div>;
}
export default function DailySpotlight({ dayIndex, features }: { dayIndex: number; features: SpotlightFeature[] }) {
  const [offset, setOffset] = useState(0);
  if (!features.length) return null;
  const current = ((dayIndex + offset) % features.length + features.length) % features.length;
  const lead = features[current];
  const others = [features[(current + 2) % features.length], features[(current + 5) % features.length]];
  return <>
    <div className={styles.spotlightGrid}>
      <article className={styles.featureLead}>
        {lead.cover && <div className={styles.spotlightLeadPhoto}>
          <Image src={lead.cover.src} alt={lead.cover.alt} fill unoptimized sizes="(max-width: 760px) 100vw, 740px" />
        </div>}
        <Palette feature={lead} />
        <div className={styles.spotlightLeadCopy}>
          <p className={styles.eyebrow}>{lead.category} · Today&apos;s feature</p>
          <h3>{lead.title}</h3><p>{lead.description}</p>
          <Link href={lead.href}>Read the story ↗</Link>
        </div>
      </article>
      <div className={styles.featureRail}>
        {others.map(feature => <article className={styles.featureSmall} key={feature.href}>
          <Palette feature={feature} compact />
          <div className={styles.spotlightSmallCopy}>
            <p className={styles.eyebrow}>{feature.category}</p>
            <div className={feature.cover ? styles.spotlightThumbnailRow : undefined}>
              {feature.cover && <div className={styles.spotlightThumbnail}>
                <Image src={feature.cover.thumb} alt={feature.cover.alt} fill unoptimized sizes="96px" />
              </div>}
              <div><h3>{feature.title}</h3><p>{feature.description}</p></div>
            </div>
            <Link href={feature.href}>Discover this story ↗</Link>
          </div>
        </article>)}
      </div>
    </div>
    <button type="button" className={styles.discoverButton} onClick={() => setOffset(n => (n + 1) % features.length)}>Discover another story ↻</button>
  </>;
}

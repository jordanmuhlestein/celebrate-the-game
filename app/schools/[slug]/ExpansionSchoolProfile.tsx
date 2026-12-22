import {getCampusElevation} from "@/lib/schoolFacts/elevation";
import SchoolProfileNavigation from "./SchoolProfileNavigation";
import {nameFacts} from "@/lib/schoolNames";
import CampusPlaces from "@/components/around-campus/CampusPlaces";
import {campusPlaces} from "@/lib/around-campus";
import {getSchoolMotto} from "@/lib/schoolFacts/mottos";
import {stateMapFor} from "@/lib/schoolFacts/stateMap";
import StateCampusMap from "@/components/schools/StateCampusMap";
import {getVerifiedSchoolFacts,formatEnrollment,formatElevation} from "@/lib/schoolFacts/pilot";
import { isKyoSchool, kyoHref } from "@/lib/kyo/shared";
import SchoolNamesSection from "./SchoolNamesSection";
import { getPilotRivalriesForSchool } from "@/lib/rivalries/verifiedPilots";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { schoolMedia } from "@/lib/schoolMedia";
import SchoolGallery from "@/components/schools/SchoolGallery";
import Link from "next/link";
import BasketballSections, {getSchoolSportSections} from "@/components/basketball/BasketballSections";
import SchoolExperienceDiscovery from "@/components/experiences/SchoolExperienceDiscovery";
import { basketballLabels, hasBasketballCoverage, pilotExperiences } from "@/lib/basketball/pilot";
import { SchoolAccentSync } from "@/components/SchoolBrandAccent";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";
import type { PilotSwatch } from "@/lib/colorFeaturePilots";
import type { getExpansionSchools } from "@/lib/division-i/catalog";
import { chooseOutlineColor, ColorRibbon } from "./SchoolColorsSection";
import colorStyles from "./SchoolColorsSection.module.css";
import styles from "./SchoolProfileOpening.module.css";

export default async function ExpansionSchoolProfile({ school }: { school: ReturnType<typeof getExpansionSchools>[number] }) {
  const { profile, slug } = school;
  const nearbyPlaces = campusPlaces.filter(place => place.schoolSlug === slug);
  const rivalries = getPilotRivalriesForSchool(slug).filter(({ rivalry }) => getFullRivalryArticle(rivalry.id));
  const basketball = hasBasketballCoverage(slug);
  const experiences = basketball ? pilotExperiences.filter((entry) => entry.school === slug).map((entry) => ({
    experience_id: entry.id,
    experience_slug: entry.id,
    experience_name: entry.title,
    experience_type: basketballLabels(entry.sports),
    short_description: entry.deck,
  })) : [];
  const footballConference = profile?.footballConference;
  const colors = profile?.colors ?? [];
  const [primary, secondary] = colors.map((color) => color.hex);
  const verifiedFacts=getVerifiedSchoolFacts(slug);
  const motto = getSchoolMotto(slug, profile?.motto);
  const campusMap = stateMapFor(slug);
  const campusElevation = getCampusElevation(slug);
  const snapshot = [
    { label: "Founded", value: profile?.foundingYear },
    { label: "Enrollment", value: verifiedFacts ? formatEnrollment(verifiedFacts.enrollment) : profile?.enrollment.toLocaleString("en-US"), note: verifiedFacts ? verifiedFacts.enrollment.period+" · "+verifiedFacts.enrollment.scope : profile?.enrollmentPeriod, source:verifiedFacts?.enrollment.source.href },
    { label: "Campus-area elevation", value: campusElevation ? formatElevation(campusElevation) : null, note: campusElevation?.reference, source: campusElevation?.source.href },
    { label: "University type", value: profile?.universityType },
    { label: motto.label ?? "Motto", value: motto.text, note: motto.translation, source: motto.source },
  ].filter((fact) => fact.value != null && String(fact.value).trim() !== "");
  const swatches = (group: typeof colors): PilotSwatch[] => group.flatMap(({ name, hex, approximate }) =>
    hex ? [[approximate ? `${name} (approximate)` : name, hex] as const] : [],
  );
  const signature = swatches(colors.slice(0, 2));
  const additional = swatches(colors.slice(2));
  const outline = chooseOutlineColor([...signature, ...additional]);

  const { photos, logo } = await schoolMedia(slug);
  return (
    <main className={styles.page}>
      {photos.length > 0 && <SchoolGallery photos={photos} />}
      <SchoolAccentSync slug={school.slug} primary={primary} secondary={secondary} />
      <p className={styles.backLink}><Link href="/schools">← Back to Schools Directory</Link></p>
      <header className={styles.identity}>
        <div className={styles.identityAccent} aria-hidden="true">
          <span style={{ backgroundColor: primary ?? "var(--ctg-heritage-teal)" }} />
          <span style={{ backgroundColor: secondary ?? "var(--ctg-celebratory-brass)" }} />
        </div>
        <div className={styles.identityBody}>
          <div>
            <div className={styles.profileHeadingRow}>
              {logo ? (
                <figure style={{margin:0,maxWidth:128,textAlign:"center"}}>
                  <img src={"/api/school-media/"+logo.id} alt={logo.alt} style={{background:"#F4F0E6",padding:8,width:"100%",height:88,objectFit:"contain"}}/>
                  <figcaption><small>{logo.credit}</small></figcaption>
                </figure>
              ) : <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.name} primary={primary} secondary={secondary} context="profile" variant="profile" />}
              <div className={styles.profileHeadingCopy}>
                <p className={styles.eyebrow}>School profile</p>
                <h1 className={styles.schoolName}>{school.name}</h1>
                <div className={styles.schoolMeta}>
                  {profile && <><strong>{profile.nickname}</strong><span>{profile.city}, {profile.state}</span></>}
                  <Link className={styles.conferenceLink} href={`/conferences/${school.conference}`}>
                    {footballConference && "Primary conference · "}{school.conferenceName}
                  </Link>
                  {footballConference && <Link className={styles.conferenceLink} href={`/conferences/${footballConference.slug}`}>Football conference · {footballConference.name}</Link>}
                  <span>{school.football === "fcs" ? "FCS football" : "No Division I football"}</span>
                </div>
              </div>
            </div>
            <p className={styles.introduction}>{profile?.intro ?? "Profile research in progress."}</p>
            {signature.length > 0 && <div className={styles.paletteChips} aria-label="Displayed school colors">
              {signature.map(([name, hex]) => (
                <span key={name} className={styles.paletteChip}>
                  <span className={styles.paletteSwatch} style={{ backgroundColor: hex }} aria-hidden="true" />{name}
                </span>
              ))}
            </div>}
          </div>
          {(snapshot.length > 0 || campusMap) && (
            <aside className={styles.snapshot} aria-label="School Snapshot">
              <h2 className={styles.snapshotTitle}>School Snapshot</h2>
              <dl className={styles.snapshotGrid}>
                {snapshot.map(({ label, value, note, source }) => (
                  <div className={styles.snapshotItem} key={label}>
                    <dt>{label}</dt>
                    <dd>{source ? <a href={source}>{value}</a> : value}{note && <small className={styles.snapshotNote}>{note}</small>}</dd>
                  </div>
                ))}
              </dl>
              {campusMap && <figure className={styles.campusMap}>
                <StateCampusMap slug={slug} location={profile ? profile.city+", "+profile.state : (campusMap.city ?? "")+", "+campusMap.state}/>
                <figcaption><strong>{profile ? profile.city+", "+profile.state : [campusMap.city,campusMap.state].filter(Boolean).join(", ")}</strong><a href={campusMap.source}>Approximate campus location</a></figcaption>
              </figure>}
            </aside>
          )}
        </div>
      </header>
      <SchoolProfileNavigation names={nameFacts(slug, profile?.nickname).length > 0}
        traditions={experiences.length > 0} aroundTown={nearbyPlaces.length > 0}
        sports={basketball ? getSchoolSportSections(slug, []) : []} rivalries={rivalries.length > 0} />
      {isKyoSchool(school.slug) && <nav className={styles.visitLinks} aria-label="Know Your Opponent"><Link href={kyoHref(school.slug)}>Know Your Opponent →</Link></nav>}
      <div className={styles.mainSections}>
      <section className={colorStyles.section} aria-labelledby="school-colors-title">
        <p className={colorStyles.eyebrow}>A shared school identity</p>
        <h2 className={colorStyles.title} id="school-colors-title">The Colors We Wear</h2>
        <div className={colorStyles.standaloneGallery}>
          {signature.length > 0 && <>
            <p className={colorStyles.groupHeading}>The signature colors</p>
            <ColorRibbon colors={signature} outlineColor={outline} />
          </>}
          {additional.length > 0 && <div className={colorStyles.additionalGroup}>
            <p className={colorStyles.groupHeading}>Other colors seen in athletics</p>
            <ColorRibbon colors={additional} compact outlineColor={outline} />
          </div>}
          {colors.some(({ hex }) => !hex) && (
            <p className={colorStyles.unrenderedColors}>{colors.filter(({ hex }) => !hex).map(({ name }) => name).join(", ")}</p>
          )}
        </div>
        <details className={colorStyles.aboutColors}>
          <summary>About these colors and school sources</summary>
          <div className={colorStyles.aboutContent}>
            {colors.length > 0 && <ul className={colorStyles.colorData}>
              {colors.map(({ name, hex, approximate }) => (
                <li key={name}><span>{name}</span>{hex && <code>{hex}</code>}{approximate && <span>Approximate</span>}</li>
              ))}
            </ul>}
            <div className={colorStyles.supportingSources}>
              <p><strong>Sources</strong></p>
              <ul>
                <li><a href={school.source}>NCAA member profile</a></li>
                {profile?.sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
              </ul>
            </div>
          </div>
        </details>
      </section>
      <SchoolNamesSection slug={slug} nickname={profile?.nickname} />
      {experiences.length > 0 && (
        <section className={styles.visit} aria-labelledby="school-experiences-heading">
          <p className={styles.visitLabel}>On Campus</p>
          <h2 id="school-experiences-heading" className={styles.visitHeading}>Traditions on Campus</h2>
          <SchoolExperienceDiscovery schoolName={school.name} experiences={experiences} />
        </section>
      )}
      {nearbyPlaces.length > 0 && (
        <section className={styles.visit} aria-labelledby="school-off-campus">
          <h2 id="school-off-campus" className={styles.visitHeading}>Around Town</h2>
          <CampusPlaces places={nearbyPlaces} />
        </section>
      )}
      {basketball && <BasketballSections slug={slug} experiences={[]} />}
      {rivalries.length > 0 && (
        <section className={styles.visit} aria-labelledby="school-rivalries-title">
          <p className={styles.visitLabel}>Shared histories</p>
          <h2 className={styles.visitHeading} id="school-rivalries-title">Rivalries</h2>
          {rivalries.map(({ rivalry, opponentName, opponentSlug }) => (
            <div key={rivalry.id}>
              <p>{rivalry.sport}</p>
              <h3><Link className="underline" href={`/rivalries/${rivalry.id}`}>{rivalry.title} →</Link></h3>
              <Link className="underline" href={`/schools/${opponentSlug}`}>Explore {opponentName} →</Link>
            </div>
          ))}
        </section>
      )}
      </div>
    </main>
  );
}

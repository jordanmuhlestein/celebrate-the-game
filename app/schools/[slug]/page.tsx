import {getSchoolMotto} from "@/lib/schoolFacts/mottos";
import {stateMapFor} from "@/lib/schoolFacts/stateMap";
import StateCampusMap from "@/components/schools/StateCampusMap";
import {getVerifiedSchoolFacts,formatEnrollment,formatElevation} from "@/lib/schoolFacts/pilot";
import { isKyoSchool, kyoHref } from "@/lib/kyo/shared";
import SchoolNamesSection from "./SchoolNamesSection";
import { splitMemberships } from "@/lib/conferences/sportMemberships";
import { schoolMedia } from "@/lib/schoolMedia";
import SchoolGallery from "@/components/schools/SchoolGallery";
import ExpansionSchoolProfile from "./ExpansionSchoolProfile";
import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getAdditionalBasketballSchool } from "@/lib/basketball/additional-schools";
import { returningBasketballExperiences, returningFootball } from "@/lib/basketball/lineup";
import { footballPilots } from "@/lib/basketball/football";
import athleticsColors from "@/lib/verifiedAthleticColorPalettes.json";
import BasketballSections from "@/components/basketball/BasketballSections";
import { basketballLabels, hasBasketballCoverage, pilotExperiences } from "@/lib/basketball/pilot";
import CampusPlaces from "@/components/around-campus/CampusPlaces";
import { campusPlaces } from "@/lib/around-campus";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { getSchoolColorPresentation, isReviewedColorSelection } from "@/lib/schoolColorPresentation";
import { getPilotRivalriesForSchool, externalRivalrySchools, rivalrySchoolName } from "@/lib/rivalries/verifiedPilots";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import SchoolColorsSection from "./SchoolColorsSection";
import SchoolRivalriesSection, { type RivalryCard } from "./SchoolRivalriesSection";
import { SchoolAccentSync } from "@/components/SchoolBrandAccent";
import SchoolExperienceDiscovery from "@/components/experiences/SchoolExperienceDiscovery";
import { experiencePhotoCovers } from "@/lib/experiences/experiencePhotoCovers";
import styles from "./SchoolProfileOpening.module.css";
import ContributionLinks from "@/components/contributions/ContributionLinks";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

export default async function SchoolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const split = splitMemberships[slug];
  const expansionSchool = getExpansionSchools().find((school) => school.slug === slug);
  if (expansionSchool) return <ExpansionSchoolProfile school={expansionSchool} />;
  const basketball = hasBasketballCoverage(slug);
  const basketballExperiences = basketball ? pilotExperiences.filter((entry) => entry.school === slug).map((entry) => ({
    experience_id: entry.id, experience_slug: entry.id, experience_name: entry.title,
    experience_type: basketballLabels(entry.sports), short_description: entry.deck,
  })) : [];
  const football = basketball ? footballPilots[slug]?.experience : undefined;
  const footballExperience = football ? [{
    experience_id: football.id, experience_slug: football.id, experience_name: football.title,
    experience_type: "Football", short_description: football.deck,
  }] : [];
  const pilotSlugs = new Set([...basketballExperiences, ...footballExperience].map(({ experience_slug }) => experience_slug));
  const supabase = getSupabase();
  const independentProfile = getAdditionalBasketballSchool(slug);
  const schoolQuery = independentProfile ? null : await supabase
    .from("schools")
    .select(`
      *,
      conferences (
        ConferenceID,
        ConferenceName,
        ConferenceSlug,
        ConferenceAbbreviation,
        ConferencePrimaryColor,
        ConferenceSecondaryColor
      )
    `)
    .eq("SchoolSlug", slug)
    .single();

  const school = independentProfile ?? schoolQuery?.data;
  if (!school) notFound();

  const { data: experiences } = independentProfile ? { data: [] } : await supabase
    .from("experiences")
    .select("*")
    .eq("school_id", school.SchoolID);

  const { data: schoolExperiencePhotos } = experiences?.length
    ? await supabase
        .from("experience_photos")
        .select("experience_id, photo_url, featured_flag, sort_order")
        .in("experience_id", experiences.map((experience) => experience.experience_id))
    : { data: [] };
  const photoCovers = experiencePhotoCovers(schoolExperiencePhotos);

  const colorPresentation = getSchoolColorPresentation(slug, {
    PrimaryColor: school.PrimaryColor,
    SecondaryColor: school.SecondaryColor,
    SchoolColors: school.SchoolColors,
  });
  const profilePalette = basketball && slug === "duke" ? {
    ...colorPresentation.profile, first: athleticsColors.duke.primary[0], second: athleticsColors.duke.primary[1], additionalColors: undefined,
  } : colorPresentation.profile;
  const firstColor = profilePalette.first.hex;
  const secondColor = profilePalette.second.hex;
  // Only source-reviewed registry stories appear on public school profiles.
  const vettedPairs = getPilotRivalriesForSchool(slug);
  const rivalryCards: RivalryCard[] = vettedPairs.map(({ rivalry, opponentSlug, opponentSlugs, opponentName }) => {
    return {
      id: rivalry.id,
      title: rivalry.title,
      sport: rivalry.sport,
      status: rivalry.status,
      sourceSchoolName: school.SchoolName,
      sourceSchoolSlug: slug,
      opponentName,
      opponentSlug,
      opponents: opponentSlugs.map((slug) => {
        const palette = getSchoolColorPresentation(slug, {}).profile;
        return {
          slug,
          name: rivalrySchoolName(slug) ?? slug,
          externalUrl: externalRivalrySchools[slug]?.url,
          color: isReviewedColorSelection(palette) ? palette.first.hex : null,
          secondaryColor: isReviewedColorSelection(palette) ? palette.second.hex : null,
        };
      }),
      sourceSchoolColor: isReviewedColorSelection(profilePalette) ? firstColor : null,
      sourceSecondaryColor: isReviewedColorSelection(profilePalette) ? secondColor : null,
      paragraphs: rivalry.paragraphs,
      highlight: rivalry.highlight,
      backgroundNote: rivalry.backgroundNote,
      sources: rivalry.sources,
      articleHref: getFullRivalryArticle(rivalry.id) ? "/rivalries/" + rivalry.id : undefined,
    };
  });
  const location = [school.City, school.State].filter(Boolean).join(", ");
  const reviewedIntroductions: Record<string, string> = {
    gonzaga: "In Spokane, Gonzaga’s basketball teams share McCarthey Athletic Center, better known to fans as the Kennel.",
    "brigham-young": "At the foot of the Wasatch Mountains in Provo, BYU is a campus shaped by learning, faith, and generations of Cougar traditions. Its blue and white have a story that reaches far beyond game day.",
    "utah": "Above Salt Lake City, the University of Utah pairs a foothill campus with the energy of the state capital. Its red-and-white traditions welcome a community of Utes from across Utah and beyond.",
    "alabama": "In Tuscaloosa, the University of Alabama combines a historic campus with generations of Crimson Tide traditions. That familiar crimson color is one of many ways this community recognizes home.",
    "auburn": "In east Alabama, Auburn's orange and blue are an unmistakable welcome. The Auburn Family and its enduring “War Eagle” greeting turn school spirit into a feeling of belonging.",
  };
  const introduction = reviewedIntroductions[slug]
    ?? (location
      ? `In ${location}, ${school.SchoolName} has its own campus story and traditions worth discovering. Explore the colors, experiences, and rivalries that bring its community together.`
      : `Get to know ${school.SchoolName} through the colors, experiences, and rivalries that shape its community.`);

  const enrollment = school.Enrollment != null && String(school.Enrollment).trim() !== ""
    && Number.isFinite(Number(school.Enrollment))
    ? Number(school.Enrollment).toLocaleString("en-US")
    : null;
  const verifiedFacts = getVerifiedSchoolFacts(slug);
  const motto = getSchoolMotto(slug, school.Motto);
  const campusMap = stateMapFor(slug);
  const snapshot = [
    { label: "Founded", value: school.FoundingYear ? String(school.FoundingYear) : null },
    { label: "Enrollment", value: verifiedFacts ? formatEnrollment(verifiedFacts.enrollment) : enrollment, note: verifiedFacts ? verifiedFacts.enrollment.period+" · "+verifiedFacts.enrollment.scope : undefined, source: verifiedFacts?.enrollment.source.href },
    { label: "Campus-area elevation", value: verifiedFacts ? formatElevation(verifiedFacts.location) : null, note: verifiedFacts?.location.reference, source: verifiedFacts?.location.source.href },
    { label: "University type", value: school.UniversityType },
    { label: motto.label ?? "Motto", value: motto.text, note: motto.translation, source: motto.source },
  ].filter((fact) => fact.value != null && String(fact.value).trim() !== "");

  // Keep existing copy accessible until approved Experiences and rivalry
  // stories can absorb the useful information. Do not delete database fields.
  const extraSchoolInfo = [
    { title: "Campus Highlights", content: school.CampusLandmarks },
    { title: "Nearby Landmarks", content: school.OffCampusLandmarks },
    { title: "Traditions", content: school.SchoolWideTraditions },
    { title: "History", content: school.SchoolHistory },
    { title: "Visitor Information", content: school.NotesForVisitingFans },
  ].filter((item) => typeof item.content === "string" && item.content.trim() !== "");

  const colorStory = getSchoolColorStory(slug);

  const nearbyPlaces = campusPlaces.filter((place) => place.schoolSlug === slug);

  const { photos, logo } = await schoolMedia(slug);
  return (
    <main className={styles.page}>
      {photos.length > 0 && <SchoolGallery photos={photos} />}
      <SchoolAccentSync slug={slug} primary={firstColor} secondary={secondColor} />
      <p className={styles.backLink}>
        <Link href="/schools">← Back to Schools Directory</Link>
      </p>

      <header className={styles.identity}>
        <div className={styles.identityAccent} aria-hidden="true">
          <span style={{ backgroundColor: firstColor ?? "var(--ctg-heritage-teal)" }} />
          <span style={{ backgroundColor: secondColor ?? "var(--ctg-celebratory-brass)" }} />
        </div>
        <div className={styles.identityBody}>
          <div>
            <div className={styles.profileHeadingRow}>
              {logo ? (
                <figure style={{margin:0,maxWidth:128,textAlign:"center"}}>
                  <img src={"/api/school-media/"+logo.id} alt={logo.alt} style={{background:"#F4F0E6",padding:8,width:"100%",height:88,objectFit:"contain"}}/>
                  <figcaption><small>{logo.credit}</small></figcaption>
                </figure>
              ) : <SchoolIdentityMark schoolSlug={slug} schoolName={school.SchoolName} primary={firstColor} secondary={secondColor} context="profile" variant="profile" />}
              <div className={styles.profileHeadingCopy}>
                <p className={styles.eyebrow}>School profile</p>
            <h1 className={styles.schoolName}>{school.SchoolName}</h1>
            <div className={styles.schoolMeta}>
              {school.Nickname && <strong>{school.Nickname}</strong>}
              {location && <span>{location}</span>}
              {split ? <>
                <Link className={styles.conferenceLink} href={`/conferences/${split.football.slug}`}>Football · {split.football.abbreviation}</Link>
                <Link className={styles.conferenceLink} href={`/conferences/${split.basketball.slug}`}>Basketball · {split.basketball.abbreviation}</Link>
              </> : school.conferences?.ConferenceSlug && (
                <Link
                  className={styles.conferenceLink}
                  href={`/conferences/${school.conferences.ConferenceSlug}`}
                >
                  {school.conferences.ConferenceAbbreviation ?? school.conferences.ConferenceName}
                </Link>
              )}
            </div>
              </div>
            </div>
            <p className={styles.introduction}>{introduction}</p>
            <div className={styles.paletteChips} aria-label="Displayed school colors">
              {profilePalette.first.hex && (
                <span className={styles.paletteChip}>
                  <span className={styles.paletteSwatch} style={{ backgroundColor: profilePalette.first.hex }} aria-hidden="true" />
                  {profilePalette.first.name}
                </span>
              )}
              {profilePalette.second.hex && (
                <span className={styles.paletteChip}>
                  <span className={styles.paletteSwatch} style={{ backgroundColor: profilePalette.second.hex }} aria-hidden="true" />
                  {profilePalette.second.name}
                </span>
              )}
              {profilePalette.additionalColors?.map((color) => color.hex && (
                <span className={styles.paletteChip} key={color.name}>
                  <span className={styles.paletteSwatch} style={{ backgroundColor: color.hex }} aria-hidden="true" />
                  {color.name}
                </span>
              ))}
            </div>
            {profilePalette.verification === "site-record-unverified" && (
              <p className={styles.paletteReview}>School-color source verification is in progress.</p>
            )}
            {profilePalette.verification === "founder-approved-secondary-source" && (
              <p className={styles.paletteReview}>Army athletics colors use a founder-approved secondary reference; no official digital standard is claimed.</p>
            )}
          </div>
          {(snapshot.length > 0 || campusMap) && (
            <aside className={styles.snapshot} aria-label="School Snapshot">
              <h2 className={styles.snapshotTitle}>School Snapshot</h2>
              <dl className={styles.snapshotGrid}>
                {snapshot.map((fact) => (
                  <div className={styles.snapshotItem} key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.source ? <a href={fact.source}>{fact.value}</a> : fact.value}{fact.note && <small className={styles.snapshotNote}>{fact.note}</small>}</dd>
                  </div>
                ))}
              </dl>
              {campusMap && <figure className={styles.campusMap}>
                <StateCampusMap slug={slug} location={location || campusMap.state}/>
                <figcaption><strong>{location || [campusMap.city,campusMap.state].filter(Boolean).join(", ")}</strong><a href={campusMap.source}>Approximate campus location</a></figcaption>
              </figure>}
            </aside>
          )}
        </div>
      </header>
      {isKyoSchool(slug) && <nav className={styles.visitLinks} aria-label="Know Your Opponent"><Link href={kyoHref(slug)}>Know Your Opponent →</Link></nav>}

      {basketball && <nav className={styles.visitLinks} aria-label="Sports at this school">
        {(football || experiences?.some((item) => item.experience_slug === returningFootball[slug]?.feature)) && <a href="#football">Football ↓</a>}
        <a href="#basketball-men">Men’s Basketball ↓</a>
        <a href="#basketball-women">Women’s Basketball ↓</a>
      </nav>}
      <div className={styles.mainSections}>
        {basketball && <BasketballSections slug={slug} experiences={experiences ?? []} />}
        <SchoolColorsSection schoolSlug={slug} palette={profilePalette} storyTeaser={colorStory ? { ...colorStory.profileTeaser, headline: colorStory.title } : undefined} />
        <SchoolNamesSection slug={slug} nickname={school.Nickname} />
        <section aria-labelledby="plan-your-visit" className={styles.visit}>
          <h2 id="plan-your-visit">Explore campus and beyond</h2>
          <nav className={styles.visitLinks} aria-label="Explore campus and beyond">
            <a href="#school-experiences-heading">Traditions on Campus <span aria-hidden="true">↓</span></a>
            <a href="#school-off-campus">Around Town <span aria-hidden="true">↓</span></a>
          </nav>
          <section aria-labelledby="school-experiences-heading">
            <p className={styles.visitLabel}>On Campus</p>
            <h3 id="school-experiences-heading" className={styles.visitHeading}>Traditions on Campus</h3>
            <SchoolExperienceDiscovery
              schoolName={school.SchoolName}
              experiences={[...footballExperience, ...basketballExperiences, ...(experiences ?? []).filter((experience) => !pilotSlugs.has(experience.experience_slug)).map((experience) => {
                const tags = basketball ? returningBasketballExperiences[experience.experience_slug] : undefined;
                return tags?.school === slug ? { ...experience, experience_type: basketballLabels(tags.sports) } : experience;
              })]}
              photoCoverById={photoCovers}
            />
          </section>
          <section className={styles.aroundTown} aria-labelledby="school-off-campus">
            <p className={styles.visitLabel}>Off Campus</p>
            <h3 id="school-off-campus" className={styles.visitHeading}>Around Town</h3>
            <CampusPlaces places={nearbyPlaces} />
          </section>
        </section>
        <SchoolRivalriesSection schoolName={school.SchoolName} cards={rivalryCards} />
        <ContributionLinks schoolName={school.SchoolName} sourcePath={"/schools/" + slug} context="school" />

        {extraSchoolInfo.length > 0 && (
          <details className={styles.moreAbout}>
            <summary>More About This School</summary>
            <div className={styles.moreAboutBody}>
              <p className={styles.moreAboutIntro}>
                Additional background and visiting notes from our existing school profile.
                As we develop new stories, the most useful details will move into the Experiences and Rivalries sections.
              </p>
              <div className={styles.moreAboutGrid}>
                {extraSchoolInfo.map((item) => (
                  <section className={styles.note} key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.content}</p>
                  </section>
                ))}
              </div>
            </div>
          </details>
        )}
      </div>

      <p className={styles.feedback}>
        <Link href={`/feedback?page=${encodeURIComponent(`/schools/${slug}`)}`}>
          Suggest a correction or improvement
        </Link>
      </p>
    </main>
  );
}


import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { getPilotRivalriesForSchool } from "@/lib/rivalries/verifiedPilots";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import SchoolColorsSection from "./SchoolColorsSection";
import SchoolRivalriesSection, { type RivalryCard } from "./SchoolRivalriesSection";
import { SchoolAccentSync } from "@/components/SchoolBrandAccent";
import SchoolExperienceDiscovery from "@/components/experiences/SchoolExperienceDiscovery";
import { experiencePhotoCovers } from "@/lib/experiences/experiencePhotoCovers";
import styles from "./SchoolProfileOpening.module.css";

export default async function SchoolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: school } = await supabase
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

  if (!school) {
    return <div>School not found.</div>;
  }

  const { data: rivalries } = await supabase
    .from("rivalries")
    .select("*")
    .eq("SchoolID", school.SchoolID);

  const { data: experiences } = await supabase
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
  const profilePalette = colorPresentation.profile;
  const firstColor = profilePalette.first.hex;
  const secondColor = profilePalette.second.hex;
  // Rivalry rows in Supabase are older research leads and not all have
  // passed CTG's publication standards. Show sourced stories only from the
  // independent editorial registry; preserve old leads below for discovery.
  const vettedPairs = getPilotRivalriesForSchool(slug);
  const rivalryCards: RivalryCard[] = vettedPairs.map(({ rivalry, opponentSlug, opponentName }) => {
    const opponentPalette = getSchoolColorPresentation(opponentSlug, {}).profile;
    return {
      id: rivalry.id,
      title: rivalry.title,
      sport: rivalry.sport,
      status: rivalry.status,
      sourceSchoolName: school.SchoolName,
      opponentName,
      opponentSlug,
      sourceSchoolColor: profilePalette.verification === "institutional-source" ? firstColor : null,
      sourceColorName: profilePalette.verification === "institutional-source" ? profilePalette.first.name : null,
      opponentSchoolColor: opponentPalette.verification === "institutional-source"
        ? opponentPalette.first.hex
        : null,
      opponentColorName: opponentPalette.verification === "institutional-source"
        ? opponentPalette.first.name
        : null,
      paragraphs: rivalry.paragraphs,
      highlight: rivalry.highlight,
      backgroundNote: rivalry.backgroundNote,
      sources: rivalry.sources,
      articleHref: getFullRivalryArticle(rivalry.id) ? "/rivalries/" + rivalry.id : undefined,
    };
  });
  const reviewedOpponents = new Set(vettedPairs.map((pair) => pair.opponentSlug));
  const legacyOpponentIds = Array.from(new Set(
    (rivalries ?? []).map((rivalry) => rivalry.OpponentSchoolID).filter((id) => id != null),
  ));
  const { data: legacyOpponents } = legacyOpponentIds.length
    ? await supabase.from("schools")
        .select("SchoolID, SchoolName, SchoolSlug")
        .in("SchoolID", legacyOpponentIds)
    : { data: [] };
  const legacyOpponentById = new Map(
    (legacyOpponents ?? []).map((opponent) => [String(opponent.SchoolID), opponent]),
  );
  const legacyRivalries = (rivalries ?? []).flatMap((row) => {
    const opponent = legacyOpponentById.get(String(row.OpponentSchoolID));
    if (!opponent || reviewedOpponents.has(opponent.SchoolSlug)) return [];
    return [{
      id: String(row.RivalryID),
      name: row.RivalryName,
      opponentName: opponent.SchoolName,
      opponentSlug: opponent.SchoolSlug,
    }];
  });

  const location = [school.City, school.State].filter(Boolean).join(", ");
  const reviewedIntroductions: Record<string, string> = {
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
  const snapshot = [
    { label: "Founded", value: school.FoundingYear ? String(school.FoundingYear) : null },
    { label: "Enrollment", value: enrollment },
    { label: "University type", value: school.UniversityType },
    { label: "Motto", value: school.Motto },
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

  return (
    <main className={styles.page}>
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
            <p className={styles.eyebrow}>School profile</p>
            <h1 className={styles.schoolName}>{school.SchoolName}</h1>
            <div className={styles.schoolMeta}>
              {school.Nickname && <strong>{school.Nickname}</strong>}
              {location && <span>{location}</span>}
              {school.conferences?.ConferenceSlug && (
                <Link
                  className={styles.conferenceLink}
                  href={`/conferences/${school.conferences.ConferenceSlug}`}
                >
                  {school.conferences.ConferenceAbbreviation ?? school.conferences.ConferenceName}
                </Link>
              )}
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
            </div>
            {profilePalette.verification !== "institutional-source" && (
              <p className={styles.paletteReview}>School-color source verification is in progress.</p>
            )}
          </div>
          {snapshot.length > 0 && (
            <aside className={styles.snapshot} aria-label="School Snapshot">
              <h2 className={styles.snapshotTitle}>School Snapshot</h2>
              <dl className={styles.snapshotGrid}>
                {snapshot.map((fact) => (
                  <div className={styles.snapshotItem} key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </header>

      <div className={styles.mainSections}>
        <SchoolColorsSection palette={profilePalette} storyTeaser={colorStory?.profileTeaser} />
        <SchoolExperienceDiscovery
          schoolName={school.SchoolName}
          experiences={experiences ?? []}
          photoCoverById={photoCovers}
        />
        <SchoolRivalriesSection schoolName={school.SchoolName} cards={rivalryCards} />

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
              {legacyRivalries.length > 0 && (
                <section className={styles.note}>
                  <h3>Additional Rivalry References</h3>
                  <p>These existing rivalry listings are being researched for the new section.</p>
                  <ul>
                    {legacyRivalries.map((item) => (
                      <li key={item.id}>
                        {item.name} — <Link href={`/schools/${item.opponentSlug}`}>{item.opponentName}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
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

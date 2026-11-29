import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { contrastRatio, readableTextOn } from "@/lib/schoolCardTheme";
import SchoolColorsSection from "./SchoolColorsSection";
import { SchoolAccentSync } from "@/components/SchoolBrandAccent";
import styles from "./SchoolProfileOpening.module.css";

export default async function SchoolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  console.log("ROUTE SLUG:", slug);

console.log("ROUTE SLUG:", slug);

const { data, error } = await supabase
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

console.log("SCHOOL DATA:", data);
console.log("SCHOOL ERROR:", error);

  if (!data) {
    return <div>School not found.</div>;
  }
const { data: rivalries } = await supabase
  .from("rivalries")
  .select("*")
  .eq("SchoolID", data.SchoolID);

  console.log(
  "SchoolID:",
  data.SchoolID
);

const { data: experiences, error: experiencesError } =
  await supabase
    .from("experiences")
    .select("*")
    .eq("school_id", data.SchoolID);

console.log(
  "Experiences:",
  experiences
);

console.log(
  "Experiences Error:",
  experiencesError
);

// Verified, context-specific palette takes precedence for presentation only.
// Supabase records are intentionally not changed.
const colorPresentation = getSchoolColorPresentation(slug, {
  PrimaryColor: data.PrimaryColor,
  SecondaryColor: data.SecondaryColor,
  SchoolColors: data.SchoolColors,
});
const profilePalette = colorPresentation.profile;
const displayPrimary = profilePalette.first.hex;
const displaySecondary = profilePalette.second.hex;
const profileBackground = displayPrimary ?? "#234448";
const readableProfileText = readableTextOn(profileBackground);
const readableProfileLink =
  displayPrimary && contrastRatio(displayPrimary, "#FFFFFF") >= 4.5
    ? displayPrimary
    : "#234448";

const location = [data.City, data.State].filter(Boolean).join(", ");
const hasSchoolColors = Boolean(
  displayPrimary || displaySecondary
);
const heroBackground =
  displayPrimary && displaySecondary
    ? `linear-gradient(118deg, ${displayPrimary} 0%, ${displayPrimary} 48%, ${displaySecondary} 48%, ${displaySecondary} 55%, ${displayPrimary} 55%, ${displayPrimary} 63%, ${displaySecondary} 63%, ${displaySecondary} 70%, ${displayPrimary} 70%, ${displayPrimary} 100%)`
    : displayPrimary ||
      displaySecondary ||
      "var(--ctg-heritage-teal)";
const artworkStatus = hasSchoolColors
  ? "Abstract school-color art · no campus photo"
  : "Temporary color placeholder · school colors unavailable";
const introTopics: string[] = [];

if (data.SchoolWideTraditions) {
  introTopics.push("traditions");
}

if (data.CampusLandmarks) {
  introTopics.push("campus highlights");
}

if (data.SchoolHistory) {
  introTopics.push("history");
}

if (experiences && experiences.length > 0) {
  introTopics.push("experiences");
}

const formattedIntroTopics =
  introTopics.length > 2
    ? `${introTopics.slice(0, -1).join(", ")}, and ${introTopics[introTopics.length - 1]}`
    : introTopics.join(" and ");
const introduction = introTopics.length
  ? `Explore ${data.SchoolName} through its ${formattedIntroTopics}.`
  : `Explore the information currently available for ${data.SchoolName}.`;
const isByuEditorialPrototype = slug === "brigham-young";
const colorStory = getSchoolColorStory(slug);

  return (
    <main className={styles.page}>
      <SchoolAccentSync
        slug={slug}
        primary={displayPrimary}
        secondary={displaySecondary}
      />
      <p className={styles.backLink}>
        <Link href="/schools">
          ← Back to Schools Directory
        </Link>
      </p>

      <header className={styles.identity}>
        <div className={styles.identityAccent} aria-hidden="true">
          {displayPrimary && (
            <span style={{ backgroundColor: displayPrimary }} />
          )}
          {displaySecondary && (
            <span style={{ backgroundColor: displaySecondary }} />
          )}
        </div>

        <div className={styles.identityContent}>
          <p className={styles.eyebrow}>School profile</p>
          <h1 className={styles.schoolName}>{data.SchoolName}</h1>
          <div className={styles.schoolMeta}>
            {data.Nickname && (
              <span className={styles.nickname}>{data.Nickname}</span>
            )}
            {data.Nickname && location && (
              <span className={styles.metaDivider} aria-hidden="true">
                ·
              </span>
            )}
            {location && <span className={styles.location}>{location}</span>}
          </div>

          {data.conferences && (
            <Link
              className={styles.conferenceLink}
              href={`/conferences/${data.conferences.ConferenceSlug}`}
            >
              {data.conferences.ConferenceAbbreviation}
            </Link>
          )}
        </div>

        <div
          className={styles.heroVisual}
          style={{ background: heroBackground }}
          role="img"
          aria-label={`${data.SchoolName} ${
            hasSchoolColors
              ? "abstract graphic using available school colors"
              : "temporary heritage-color graphic because school-color data is unavailable"
          }; no campus photograph or official logo is shown.`}
        >
          <span className={styles.artworkStatus}>{artworkStatus}</span>
        </div>
      </header>

      <section
        className={styles.story}
        aria-labelledby="school-introduction"
      >
        <div className={styles.storyHeading}>
          <p className={styles.eyebrow}>School story</p>
          <h2
            className={styles.heroTitle}
            id="school-introduction"
          >
            {isByuEditorialPrototype
              ? "At the Foot of the Wasatch."
              : `A closer look at ${data.SchoolName}`}
          </h2>
          {isByuEditorialPrototype && (
            <p className={styles.reviewNote}>
              Prototype editorial copy · review before publication
            </p>
          )}
        </div>
        <p className={styles.introduction}>{introduction}</p>
      </section>

      <SchoolColorsSection
        palette={profilePalette}
        storyTeaser={colorStory?.profileTeaser}
      />

     <div
  className={styles.sectionsGrid}
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
    gap: "16px",
    width: "100%",
  }}
>

  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
    }}
  >
    <h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  <b>School Snapshot</b>
</h2>

    <p>
      <strong>Founded:</strong> {data.FoundingYear}
    </p>

    <p>
      <strong>Enrollment:</strong>{" "}
{Number(data.Enrollment).toLocaleString()}
    </p>

    <p>
      <strong>Type:</strong> {data.UniversityType}
    </p>

    <p>
      <strong>Motto:</strong> {data.Motto}
    </p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
    }}
  >
<h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  <b>Campus Highlights</b>
</h2>
    <p>{data.CampusLandmarks}</p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
    }}
  >
    <h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  <b>Nearby Landmarks</b>
</h2>

    <p>{data.OffCampusLandmarks}</p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
    }}
  >
    <h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  <b>Traditions</b>
</h2>

    <p>{data.SchoolWideTraditions}</p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
    }}
  >
    <h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  <b>History</b>
</h2>

    <p>{data.SchoolHistory}</p>
  </div>

<div
  style={{
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "20px",
    boxSizing: "border-box",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    width: "100%",
    gridColumn: "1 / -1",
  }}
>
  <h2
    style={{
      backgroundColor: profileBackground,
      color: readableProfileText,
      marginBottom: "20px",
      padding: "12px",
      borderTopLeftRadius: "12px",
      borderTopRightRadius: "12px",
      fontSize: "1rem",
    }}
  >
    <b>⭐ Must Experience</b>
  </h2>

  {experiences && experiences.length > 0 ? (
    <div
      className={styles.experiencesGrid}
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
        gap: "16px",
      }}
    >
      {experiences.map((experience) => (
        <div
  key={experience.experience_id}
  style={{
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    backgroundColor: "#fafafa",
    boxSizing: "border-box",
    width: "100%",
  }}
>
<div
  style={{
    fontSize: "1.1rem",
    fontWeight: "bold",
    marginBottom: "8px",
  }}
>
  {"⭐".repeat(experience.ctg_rating || 1)}
  {" "}

  {experience.icon_emoji}
  {" "}

<Link
  href={`/experiences/${experience.experience_slug}`}
  style={{
    color: readableProfileLink,
    textDecoration: "underline",
    fontWeight: "bold",
  }}
>
  {experience.experience_name}
</Link>
</div>


  <div
    style={{
      fontSize: ".85rem",
      color: "#666",
      marginBottom: "10px",
    }}
  >
    {experience.experience_type}
  </div>

  <div
    style={{
      marginBottom: "12px",
    }}
  >
    {experience.short_description}
  </div>

  {experience.best_time_to_experience && (
    <div
      style={{
        fontSize: ".8rem",
        color: "#555",
        marginBottom: "8px",
      }}
    >
      <strong>Best Time:</strong>{" "}
      {experience.best_time_to_experience}
    </div>
  )}

  {experience.visitor_tip && (
    <div
      style={{
        fontSize: ".8rem",
        color: "#444",
        backgroundColor: "#f2f2f2",
        padding: "8px",
        borderRadius: "6px",
      }}
    >
      <strong>Visitor Tip:</strong>{" "}
      {experience.visitor_tip}
    </div>
  )}
</div>
      ))}
    </div>
  ) : (
    <p>
      Experiences for this school are still being
      added.
    </p>
  )}
</div>

<div
  style={{
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "20px",
    boxSizing: "border-box",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    width: "100%",
  }}
>
  <h2
    style={{
      backgroundColor: profileBackground,
      color: readableProfileText,
      marginBottom: "20px",
      padding: "12px",
      borderTopLeftRadius: "12px",
      borderTopRightRadius: "12px",
      fontWeight: "bold",
      fontSize: "1rem",
    }}
  >
    Rivalries
  </h2>

 {rivalries && rivalries.length > 0 ? (
  rivalries.map((rivalry) => (
    <div
      key={rivalry.RivalryID}
      style={{
        marginBottom: "16px",
      }}
    >
    <strong>{rivalry.RivalryName}</strong>

{rivalry.OpponentName && (
  <div
    style={{
      marginTop: "6px",
      marginBottom: "6px",
      fontWeight: "bold",
    }}
  >
    vs {rivalry.OpponentName}
  </div>
)}

{rivalry.TrophyName && (
  <div>
    Trophy: {rivalry.TrophyName}
  </div>
)}

<div>{rivalry.Description}</div>
    </div>
  ))
) : (
  <p>No rivalry information available.</p>
)}
</div>



  <div
    style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "20px",
      boxSizing: "border-box",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      width: "100%",
      gridColumn: "1 / -1",
    }}
  >
    <h2
  style={{
    backgroundColor: profileBackground,
    color: readableProfileText,
    marginBottom: "20px",
    padding: "12px",
    borderTopLeftRadius: "12px",
    borderTopRightRadius: "12px",
    fontSize: "1rem",
  }}
>
  
  <b>Visitor Information</b>
</h2>

    <p>{data.NotesForVisitingFans}</p>
  </div>
</div>
<Link
  href={`/feedback?page=${encodeURIComponent(
    `/schools/${slug}`
  )}`}
>
  Suggest a correction or improvement
</Link>
    </main>
  );
}
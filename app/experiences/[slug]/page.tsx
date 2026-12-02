import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { getSchoolCardTheme } from "@/lib/schoolCardTheme";
import ExperienceGallery from "@/components/experiences/ExperienceGallery";
import { type ExperiencePhoto } from "@/lib/experiences/byuPilots";
import { getExperiencePilot } from "@/lib/experiences/experiencePilots";
import { experiencePhotoCovers } from "@/lib/experiences/experiencePhotoCovers";
import styles from "./ExperiencePage.module.css";

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: experience } = await supabase
    .from("experiences")
    .select(`*, schools (SchoolID, SchoolName, SchoolSlug, PrimaryColor, SecondaryColor, SchoolColors)`)
    .eq("experience_slug", slug)
    .single();

  if (!experience) return <main className={styles.page}><p>Experience not found.</p></main>;

  const school = experience.schools;
  const theme = getSchoolCardTheme(school?.SchoolSlug ?? "", {
    PrimaryColor: school?.PrimaryColor,
    SecondaryColor: school?.SecondaryColor,
    SchoolColors: school?.SchoolColors,
  });

  const [{ data: databasePhotos }, { data: relatedExperiences }] = await Promise.all([
    supabase.from("experience_photos").select("*").eq("experience_id", experience.experience_id).order("sort_order"),
    supabase.from("experiences").select("*").eq("school_id", experience.school_id).neq("experience_id", experience.experience_id).order("display_order"),
  ]);

  const relatedIds = (relatedExperiences ?? []).map((item) => item.experience_id);
  const { data: relatedPhotoRecords } = relatedIds.length
    ? await supabase
        .from("experience_photos")
        .select("experience_id, photo_url, featured_flag, sort_order")
        .in("experience_id", relatedIds)
    : { data: [] };
  const relatedPhotoCovers = experiencePhotoCovers(relatedPhotoRecords);

  const pilot = getExperiencePilot(school?.SchoolSlug, slug);
  const photos: ExperiencePhoto[] = pilot?.photos.length ? pilot.photos : (databasePhotos ?? []).map((p) => ({
    id: String(p.photo_id),
    src: p.photo_url,
    thumb: p.photo_url,
    caption: p.caption || "",
    alt: p.caption || `Photograph of ${experience.experience_name}`,
    creator: p.creator || "Photographer not listed",
    license: p.license || "",
    width: 1200,
    height: 800,
  }));

  const hero = photos[0];
  const portraitHero = Boolean(hero && hero.height > hero.width);
  const officialUrl = pilot?.visit.officialUrl || experience.official_url;
  const officialLabel = pilot?.visit.officialLabel || "Official information";
  const storyText = pilot?.opening || experience.full_description || experience.short_description;
  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href={`/schools/${school?.SchoolSlug}`}>← {school?.SchoolName || "School"}</Link>
        <span aria-hidden="true">/</span>
        <span>Experiences</span>
      </div>

      <header className={`${styles.hero} ${portraitHero ? styles.heroPortrait : ""} ${hero ? "" : styles.heroNoPhoto}`} style={{ backgroundColor: hero ? theme.backgroundColor : "#234448" }}>
        {hero && (
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            unoptimized
            className={styles.heroImage}
          />
        )}
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>{pilot?.eyebrow || experience.experience_type || "College tradition"}</p>
          <h1>{pilot?.headline || experience.experience_name}</h1>
          <p className={styles.standfirst}>{pilot?.standfirst || experience.short_description}</p>
        </div>
      </header>

      <div className={styles.content}>
        <nav className={styles.jumpLinks} aria-label="On this page">
          <a href="#story">The story</a>
          {photos.length > 0 && <a href="#photographs">Photo gallery</a>}
          <a href="#visit">Plan your visit</a>
        </nav>

        <section className={styles.quickFacts} aria-label="Experience essentials">
          <div><span>When</span><strong>{pilot?.visit.when || experience.best_time_to_experience || "Check official schedule"}</strong></div>
          <div><span>Where</span><strong>{pilot?.visit.where || experience.location_name || school?.SchoolName || "On campus"}</strong></div>
          <div><span>For whom</span><strong>{pilot?.visit.audience || experience.audience_type || "Fans and visitors"}</strong></div>
        </section>

        <section id="story" className={styles.story}>
          <p className={styles.sectionEyebrow}>Step into the tradition</p>
          <h2>{experience.experience_name}</h2>
          <p className={styles.lead}>{storyText}</p>

          {pilot ? (
            <div className={styles.chapters}>
              {pilot.chapters.map((chapter, index) => {
                const photo = chapter.photoIndex === undefined
                  ? undefined
                  : pilot.photos[chapter.photoIndex];
                if (chapter.photoIndex !== undefined && !photo) {
                  throw new Error(`Missing photo for experience chapter: ${chapter.heading}`);
                }
                return (
                  <article
                    className={`${styles.chapter} ${photo ? "" : styles.chapterTextOnly}`}
                    key={`${chapter.heading}-${index}`}
                  >
                    {photo && (
                      <div className={styles.chapterImage}>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 850px) 100vw, 55vw"
                          unoptimized
                        />
                      </div>
                    )}
                    <div className={styles.chapterCopy}>
                      <span className={styles.chapterNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{chapter.heading}</h3>
                      <p>{chapter.text}</p>
                      {photo && <small>{photo.caption}</small>}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : experience.why_it_matters ? (
            <div className={styles.why}><h3>Why it matters</h3><p>{experience.why_it_matters}</p></div>
          ) : null}

          {pilot && <p className={styles.closing}>{pilot.closing}</p>}
          {pilot && pilot.sources.length > 0 && (
            <details className={styles.sources}>
              <summary>Sources and background</summary>
              <ul>
                {pilot.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>
                    {source.supports && <span>{source.supports}</span>}
                    {source.accessed && <time dateTime={source.accessed}>Accessed {source.accessed}</time>}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>

        {photos.length > 0 && (
          <div id="photographs">
            <ExperienceGallery photos={photos} title={experience.experience_name} />
          </div>
        )}

        <section id="visit" className={styles.visit}>
          <div>
            <p className={styles.sectionEyebrow}>For those who can be there</p>
            <h2>Plan your visit</h2>
            <p>
              {photos.length > 0
                ? "Not able to make it in person? We hope the story and photographs bring a little of this tradition to you."
                : "Not able to make it in person? We hope this story brings a little of this tradition to you."}
            </p>
          </div>
          <div className={styles.visitDetails}>
            {(pilot?.visit.when || experience.best_time_to_experience) && <p><strong>When:</strong> {pilot?.visit.when || experience.best_time_to_experience}</p>}
            {(pilot?.visit.where || experience.location_name) && <p><strong>Where:</strong> {pilot?.visit.where || experience.location_name}</p>}
            {(pilot?.visit.tip || experience.visitor_tip) && <p><strong>Good to know:</strong> {pilot?.visit.tip || experience.visitor_tip}</p>}
            <p className={styles.scheduleWarning}>{pilot?.visit.note || "Routes, times and availability can change. Confirm details with the school before visiting."}</p>
            {officialUrl && <a href={officialUrl} target="_blank" rel="noopener noreferrer">{officialLabel} ↗</a>}
          </div>
        </section>

        {relatedExperiences && relatedExperiences.length > 0 && (
          <section className={styles.more}>
            <p className={styles.sectionEyebrow}>Keep exploring</p>
            <h2>More at {school?.SchoolName}</h2>
            <div className={styles.relatedGrid}>
              {relatedExperiences.map((related) => {
                const cover = getExperiencePilot(school?.SchoolSlug, related.experience_slug)?.photos[0]?.src
                  ?? relatedPhotoCovers[String(related.experience_id)];
                return (
                  <Link
                    key={related.experience_id}
                    href={`/experiences/${related.experience_slug}`}
                    className={`${styles.relatedCard} ${cover ? "" : styles.relatedCardTextOnly}`}
                  >
                    {cover && (
                      <div className={styles.relatedImage} style={{ backgroundColor: theme.backgroundColor }}>
                        <Image src={cover} alt="" fill sizes="(max-width: 700px) 100vw, 360px" unoptimized />
                      </div>
                    )}
                    <div className={styles.relatedCopy}>
                      <span>{related.experience_type}</span>
                      <h3>{related.experience_name}</h3>
                      <p>{related.short_description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
        <p className={styles.feedback}>
          <Link href={`/feedback?page=${encodeURIComponent(`/experiences/${slug}`)}`}>Suggest a correction or improvement</Link>
        </p>
      </div>
    </main>
  );
}

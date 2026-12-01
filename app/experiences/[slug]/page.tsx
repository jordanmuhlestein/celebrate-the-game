import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { getSchoolCardTheme } from "@/lib/schoolCardTheme";
import ExperienceGallery from "@/components/experiences/ExperienceGallery";
import { byuExperiencePilots, type ExperiencePhoto } from "@/lib/experiences/byuPilots";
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

  const pilot = school?.SchoolSlug === "brigham-young" ? byuExperiencePilots[slug] : undefined;
  const photos: ExperiencePhoto[] = pilot?.photos ?? (databasePhotos ?? []).map((p) => ({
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
  const storyText = pilot?.opening || experience.full_description || experience.short_description;
  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href={`/schools/${school?.SchoolSlug}`}>← {school?.SchoolName || "School"}</Link>
        <span aria-hidden="true">/</span>
        <span>Experiences</span>
      </div>

      <header className={styles.hero} style={{ backgroundColor: theme.backgroundColor, color: theme.color }}>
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
          <div><span>When</span><strong>{experience.best_time_to_experience || "Check official schedule"}</strong></div>
          <div><span>Where</span><strong>{experience.location_name || school?.SchoolName || "On campus"}</strong></div>
          <div><span>For whom</span><strong>{experience.audience_type || "Fans and visitors"}</strong></div>
        </section>

        <section id="story" className={styles.story}>
          <p className={styles.sectionEyebrow}>Step into the tradition</p>
          <h2>{experience.experience_name}</h2>
          <p className={styles.lead}>{storyText}</p>

          {pilot ? (
            <div className={styles.chapters}>
              {pilot.chapters.map((chapter, index) => {
                const photo = pilot.photos[chapter.photoIndex];
                return (
                  <article className={styles.chapter} key={`${chapter.heading}-${index}`}>
                    <div className={styles.chapterImage}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 850px) 100vw, 55vw"
                        unoptimized
                      />
                    </div>
                    <div className={styles.chapterCopy}>
                      <span className={styles.chapterNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{chapter.heading}</h3>
                      <p>{chapter.text}</p>
                      <small>{photo.caption}</small>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : experience.why_it_matters ? (
            <div className={styles.why}><h3>Why it matters</h3><p>{experience.why_it_matters}</p></div>
          ) : null}

          {pilot && <p className={styles.closing}>{pilot.closing}</p>}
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
            <p>Not able to make it in person? We hope the story and photographs brought a little of this tradition to you.</p>
          </div>
          <div className={styles.visitDetails}>
            {experience.best_time_to_experience && <p><strong>When:</strong> {experience.best_time_to_experience}</p>}
            {experience.location_name && <p><strong>Where:</strong> {experience.location_name}</p>}
            {experience.visitor_tip && <p><strong>Good to know:</strong> {experience.visitor_tip}</p>}
            <p className={styles.scheduleWarning}>Routes, times and availability can change. Confirm details with the school before visiting.</p>
            {experience.official_url && <a href={experience.official_url} target="_blank" rel="noopener noreferrer">Official information ↗</a>}
          </div>
        </section>

        {relatedExperiences && relatedExperiences.length > 0 && (
          <section className={styles.more}>
            <p className={styles.sectionEyebrow}>Keep exploring</p>
            <h2>More at {school?.SchoolName}</h2>
            <div className={styles.relatedGrid}>
              {relatedExperiences.map((related) => {
                const cover = byuExperiencePilots[related.experience_slug]?.photos[0];
                return (
                  <Link key={related.experience_id} href={`/experiences/${related.experience_slug}`} className={styles.relatedCard}>
                    <div className={styles.relatedImage} style={{ backgroundColor: theme.backgroundColor }}>
                      {cover ? <Image src={cover.src} alt="" fill sizes="(max-width: 700px) 100vw, 360px" unoptimized /> : <span className={styles.relatedPlaceholder}>Discover the tradition</span>}
                    </div>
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

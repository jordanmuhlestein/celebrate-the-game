import { footballPilots } from "@/lib/basketball/football";
import ExperienceRivalryNext from "./ExperienceRivalryNext";
import PilotStory from "@/components/basketball/PilotStory";
import { basketballLabels, basketballSchools, hasBasketballCoverage, pilotExperiences, basketballSources } from "@/lib/basketball/pilot";
import { readSport } from "@/lib/basketball/sports";
import { experiencesForSport } from "@/lib/experiences/catalog";
import SurpriseExperience from "@/components/experiences/SurpriseExperience";
import { getExperiences } from "@/lib/experiences/catalog";
import { featuredPhoto } from "@/lib/experiences/featuredPhoto";
import BucketListButton from "@/components/bucket-list/BucketListButton";
import { canWatchFromAfar } from "@/components/bucket-list/watchable";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getSupabase } from "@/lib/supabase";
import { getSchoolCardTheme } from "@/lib/schoolCardTheme";
import ExperienceGallery from "@/components/experiences/ExperienceGallery";
import { byuExperiencePilots, type ExperiencePhoto } from "@/lib/experiences/byuPilots";
import { experiencePhotoCovers } from "@/lib/experiences/experiencePhotoCovers";
import { stadiumPhotoDetails, stadiumPhotoChapters } from "@/lib/experiences/stadiumPhotoStory";
import { fresnoPhotoDetails, fresnoPhotoChapters } from "@/lib/experiences/fresnoPhotoStory";
import styles from "./ExperiencePage.module.css";
import ContributionLinks from "@/components/contributions/ContributionLinks";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

export default async function ExperiencePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string | string[]; sport?: string | string[] }>;
}) {
  const [{ slug }, { from, sport: requestedSport }] = await Promise.all([params, searchParams]);
  const sport = readSport(requestedSport);
  const surpriseSlugs = from === "surprise"
    ? [...new Set(experiencesForSport(await getExperiences(), sport).filter((story) => story.schoolSlug && story.school).map(({ slug }) => slug))]
    : [];
  const basketball = pilotExperiences.find((entry) => entry.id === slug && hasBasketballCoverage(entry.school));
  if (basketball) {
    const school = basketballSchools[basketball.school];
    return <PilotStory {...basketball} experience label={basketballLabels(basketball.sports)} school={{
      ...school, href: `/schools/${basketball.school}#${slug}`,
    }}>
      <section className={styles.jumpLinks} aria-label="Plan or save this experience">
        <BucketListButton item={{ href: `/experiences/${slug}`, title: basketball.title, category: "Experiences", watchable: true }} />
        <SurpriseExperience slugs={surpriseSlugs} current={slug} sport={sport} />
      </section>
      <section className="space-y-2 pt-5" aria-labelledby="if-you-go">
        <h2 id="if-you-go">If you go</h2>
        <p>{basketball.venue}.</p>
        <p>{"visit" in basketball && typeof basketball.visit === "string" ? basketball.visit : "Check the venue’s current hours or event schedule before leaving. For a game, arrive with enough time to find your seat before tipoff."}</p>
        <p><a href={basketballSources(basketball.refs)[0].href}>Official visitor information →</a></p>
      </section>
      <ExperienceRivalryNext schoolSlug={basketball.school} />
    </PilotStory>;
  }
  const football = Object.entries(footballPilots).find(([school, pilot]) =>
    hasBasketballCoverage(school) && pilot.experience.id === slug);
  if (football) {
    const [schoolSlug, { experience }] = football;
    return <PilotStory {...experience} experience label="Football"
      school={{ ...basketballSchools[schoolSlug], href: `/schools/${schoolSlug}#football` }}
      sources={[{ label: "Official game-day information", href: experience.official }]}>
      <BucketListButton item={{ href: `/experiences/${slug}`, title: experience.title, category: "Experiences" }} />
      <SurpriseExperience slugs={surpriseSlugs} current={slug} sport={sport} />
      <section className="space-y-2 pt-5" aria-labelledby="if-you-go">
        <h2 id="if-you-go">If you go</h2>
        <p>{experience.venue}. Check the athletics game-day schedule for hours and access before heading out.</p>
        <a className="underline" href={experience.official}>Official visitor information →</a>
      </section>
      <ExperienceRivalryNext schoolSlug={schoolSlug} />
    </PilotStory>;
  }
  const supabase = getSupabase();
  const { data: experience } = await supabase
    .from("experiences")
    .select(`*, schools (SchoolID, SchoolName, SchoolSlug, PrimaryColor, SecondaryColor, SchoolColors)`)
    .eq("experience_slug", slug)
    .single();

  if (!experience) notFound();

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
    ...stadiumPhotoDetails[p.photo_url],
    ...fresnoPhotoDetails[p.photo_url],
  }));
  const photoStoryChapters = slug === "lavell-edwards-stadium" && school?.SchoolSlug === "brigham-young"
    ? stadiumPhotoChapters : school?.SchoolSlug === "fresno-state" ? fresnoPhotoChapters[slug] ?? [] : [];
  const photoChapters = photoStoryChapters.flatMap((chapter) => {
    const photo = photos.find((item) => item.src === chapter.src);
    return photo ? [{ ...chapter, photo }] : [];
  });

  const databaseCover = experiencePhotoCovers(databasePhotos)[String(experience.experience_id)];
  const hero = pilot ? featuredPhoto(photos, pilot.featuredPhotoId)
    : photos.find((photo) => photo.src === databaseCover) ?? photos[0];
  const portraitHero = Boolean(hero && hero.height > hero.width);
  const officialUrl = pilot?.visit.officialUrl || experience.official_url;
  const officialLabel = pilot?.visit.officialLabel || "Official information";
  const storyText: string = pilot?.opening || experience.full_description || experience.short_description || "";
  const storyParagraphs = !pilot && storyText ? storyText.split(/\n\s*\n/).map((paragraph: string) => paragraph.trim()).filter(Boolean) : null;
  return (
    <main className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        {school?.SchoolSlug && (
          <>
            <Link href={`/schools/${school.SchoolSlug}`} className={styles.schoolCrumb}>
              <SchoolIdentityMark schoolSlug={school.SchoolSlug} schoolName={school.SchoolName ?? ""} primary={theme.backgroundColor} secondary={school.SecondaryColor} context="experience" variant="banner" fallback="none" />
              ← {school.SchoolName || "School"}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <Link href="/experiences">On Campus</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{experience.experience_name}</span>
      </nav>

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
          <BucketListButton item={{ href: `/experiences/${slug}`, title: experience.experience_name, category: "Experiences", watchable: canWatchFromAfar(slug) }} />
          <Link href="/bucket-list">My bucket list</Link>
          {surpriseSlugs.length > 0 && <SurpriseExperience slugs={surpriseSlugs} current={slug} sport={sport} />}
        </nav>

        <section className={styles.quickFacts} aria-label="Experience essentials">
          <div><span>When</span><strong>{pilot?.visit.when || experience.best_time_to_experience || "Check official schedule"}</strong></div>
          <div><span>Where</span><strong>{pilot?.visit.where || experience.location_name || school?.SchoolName || "On campus"}</strong></div>
          <div><span>For whom</span><strong>{pilot?.visit.audience || experience.audience_type || "Fans and visitors"}</strong></div>
        </section>

        <section id="story" className={styles.story}>
          <p className={styles.sectionEyebrow}>Step into the tradition</p>
          <h2>{experience.experience_name}</h2>
          {storyParagraphs && storyParagraphs.length > 1 ? (
            <div className={styles.prose}>
              {storyParagraphs.map((paragraph: string, index: number) => (
                <p key={index} className={index === 0 ? styles.lead : undefined}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className={styles.lead}>{storyText}</p>
          )}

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

          {photoChapters.length > 0 && (
            <div className={styles.chapters}>
              {photoChapters.map(({ heading, text, photo }) => (
                <article className={styles.chapter} key={photo.id}>
                  <div className={styles.chapterImage}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 850px) 100vw, 55vw" unoptimized />
                  </div>
                  <div className={styles.chapterCopy}>
                    <h3>{heading}</h3>
                    <p>{text}</p>
                    <small>{photo.caption} · Photo: {photo.creator}</small>
                  </div>
                </article>
              ))}
            </div>
          )}

          {pilot && <p className={styles.closing}>{pilot.closing}</p>}
          {((pilot?.sources.length ?? 0) > 0 || (!pilot && experience.source_url?.trim())) && (
            <details className={styles.sources}>
              <summary>Sources and background</summary>
              <ul>
                {pilot
                  ? pilot.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>
                      </li>
                    ))
                  : <li>
                      <a href={experience.source_url} target="_blank" rel="noopener noreferrer">
                        {experience.source_name?.trim() || "Source reference"} ↗
                      </a>
                    </li>}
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
            <p>Not able to make it in person? We hope the story and photographs brought a little of this tradition to you.</p>
          </div>
          <div className={styles.visitDetails}>
            {(pilot?.visit.when || experience.best_time_to_experience) && <p><strong>When:</strong> {pilot?.visit.when || experience.best_time_to_experience}</p>}
            {(pilot?.visit.where || experience.location_name) && <p><strong>Where:</strong> {pilot?.visit.where || experience.location_name}</p>}
            {(pilot?.visit.tip || experience.visitor_tip) && <p><strong>Good to know:</strong> {pilot?.visit.tip || experience.visitor_tip}</p>}
            <p className={styles.scheduleWarning}>{pilot?.visit.note || "Routes, times and availability can change. Confirm details with the school before visiting."}</p>
            {officialUrl && <a href={officialUrl} target="_blank" rel="noopener noreferrer">{officialLabel} ↗</a>}
          </div>
        </section>

        <ExperienceRivalryNext schoolSlug={school?.SchoolSlug} />

        {relatedExperiences && relatedExperiences.length > 0 && (
          <section className={styles.more}>
            <p className={styles.sectionEyebrow}>Keep exploring</p>
            <h2>More at {school?.SchoolName}</h2>
            <div className={styles.relatedGrid}>
              {relatedExperiences.map((related) => {
                const relatedPilot = byuExperiencePilots[related.experience_slug];
                const cover = featuredPhoto(relatedPilot?.photos ?? [], relatedPilot?.featuredPhotoId)?.src
                  ?? relatedPhotoCovers[String(related.experience_id)];
                return (
                  <Link key={related.experience_id} href={`/experiences/${related.experience_slug}`} className={styles.relatedCard}>
                    <div className={styles.relatedImage} style={{ backgroundColor: theme.backgroundColor }}>
                      {cover ? <Image src={cover} alt="" fill sizes="(max-width: 700px) 100vw, 360px" unoptimized /> : <span className={styles.relatedPlaceholder}>Discover the tradition</span>}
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
        <ContributionLinks schoolName={school?.SchoolName} sourcePath={"/experiences/" + slug} />
        <p className={styles.feedback}>
          <Link href={`/feedback?page=${encodeURIComponent(`/experiences/${slug}`)}`}>Suggest a correction or improvement</Link>
        </p>
      </div>
    </main>
  );
}

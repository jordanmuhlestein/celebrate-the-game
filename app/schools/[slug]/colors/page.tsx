import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { getSupabase } from "@/lib/supabase";
import { SchoolAccentSync } from "@/components/SchoolBrandAccent";
import styles from "./SchoolColorStory.module.css";

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getSchoolColorStory(slug);

  if (!story) {
    notFound();
  }

  return {
    title: `${story.title} | Celebrate The Game`,
    description: story.deck,
    openGraph: {
      title: story.title,
      description: story.deck,
    },
  };
}

export default async function SchoolColorHistoryPage({
  params,
}: RouteProps) {
  const { slug } = await params;
  const story = getSchoolColorStory(slug);

  if (!story) {
    notFound();
  }

  const supabase = getSupabase();
  const { data: school, error } = await supabase
    .from("schools")
    .select("SchoolName, PrimaryColor, SecondaryColor, SchoolColors")
    .eq("SchoolSlug", slug)
    .single();

  if (error) {
    throw new Error(`Unable to load current school colors: ${error.message}`);
  }

  if (!school) {
    notFound();
  }

  const colorPresentation = getSchoolColorPresentation(slug, school);
  const storyPalette = colorPresentation.story;
  const displayedColors = [storyPalette.first, storyPalette.second, ...(storyPalette.additionalColors ?? [])];
  const royalFeature = story.royalFeature;
  const relatedStories = (story.relatedSchoolSlugs ?? [])
    .map(getSchoolColorStory)
    .filter((related) => related !== null);

  return (
    <main className={styles.page}>
      <SchoolAccentSync
        slug={slug}
        primary={colorPresentation.profile.first.hex}
        secondary={colorPresentation.profile.second.hex}
      />
      <div className={styles.shell}>
        <p className={styles.backLink}>
          <Link href={`/schools/${slug}`}>
            ← Back to {school.SchoolName} profile
          </Link>
        </p>

        <article className={styles.article}>
          <header className={styles.hero}>
            <p className={styles.kicker}>{story.kicker}</p>
            <h1 className={styles.title}>{story.title}</h1>
            <p className={styles.deck}>{story.deck}</p>
          </header>

          <figure className={styles.colorFigure}>
            <div
              className={styles.colorPair}
              aria-hidden="true"
              style={{ gridTemplateColumns: `repeat(${displayedColors.length}, minmax(0, 1fr))` }}
            >
              {displayedColors.map((color) => (
                <div
                  className={styles.colorRegion}
                  key={color.name}
                  style={{ backgroundColor: color.hex || "var(--warm-ivory)" }}
                />
              ))}
            </div>
            <figcaption>
              <div
                className={styles.colorLabels}
                style={{ gridTemplateColumns: `repeat(${displayedColors.length}, minmax(0, 1fr))` }}
              >
                {displayedColors.map((color) => <span key={color.name}>{color.name}</span>)}
              </div>
              <div className={styles.paletteContext}>
              <p className={styles.paletteContextTitle}>{storyPalette.context}</p>
              <p className={styles.paletteExplanation}>
                {storyPalette.explanation}{" "}
                {storyPalette.source && (
                  <a href={storyPalette.source.href} className={styles.paletteSource}>
                    {storyPalette.source.label ?? "Official color reference"}
                  </a>
                )}
                {storyPalette.supportingSources?.map((source) => (
                  <a key={source.href} href={source.href} className={styles.paletteSource}>
                    {source.title}
                  </a>
                ))}
              </p>
              </div>
            </figcaption>
          </figure>

          {story.milestones.length > 0 && (
            <ol
              className={styles.moments}
              aria-label={`Selected moments in ${school.SchoolName} color history`}
            >
              {story.milestones.map((moment) => (
                <li className={styles.moment} key={moment.date}>
                  <span className={styles.momentDate}>{moment.date}</span>
                  <p className={styles.momentLabel}>{moment.label}</p>
                </li>
              ))}
            </ol>
          )}

          <div className={styles.story}>
            {story.sections.map((section) => (
              <div key={section.id}>
                <section
                  className={styles.storySection}
                  aria-labelledby={section.title ? `${section.id}-title` : undefined}
                  aria-label={!section.title ? story.title : undefined}
                  id={section.id}
                >
                  {section.marker && (
                    <p className={styles.sectionMarker}>{section.marker}</p>
                  )}
                  <div className={styles.sectionContent}>
                    {section.title && (
                      <h2
                        className={styles.sectionTitle}
                        id={`${section.id}-title`}
                      >
                        {section.title}
                      </h2>
                    )}
                    <div className={styles.storyBody}>
                      {section.paragraphs.map((paragraph, index) => (
                        <p key={`${section.id}-paragraph-${index}`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </section>

                {royalFeature &&
                  royalFeature.afterSectionId === section.id && (
                  <aside
                    className={styles.royalFeature}
                    aria-labelledby="royal-feature-title"
                  >
                    <div
                      className={styles.royalSwatch}
                      style={{ backgroundColor: royalFeature.color }}
                      role="img"
                      aria-label={royalFeature.title}
                    />
                    <div className={styles.royalCopy}>
                      <p className={styles.royalLabel}>
                        {royalFeature.label}
                      </p>
                      <h2
                        className={styles.royalTitle}
                        id="royal-feature-title"
                      >
                        {royalFeature.title}
                      </h2>
                      <p className={styles.royalDescription}>
                        {royalFeature.description}
                      </p>
                      <a href={royalFeature.sourceHref}>
                        {royalFeature.sourceLinkText}
                      </a>
                    </div>
                  </aside>
                  )}
              </div>
            ))}
          </div>

          <section
            className={styles.sources}
            aria-labelledby="sources-title"
          >
            <h2 className={styles.sourcesTitle} id="sources-title">
              Sources and further reading
            </h2>
            <p className={styles.sourcesIntroduction}>
              {story.sourcesIntroduction}
            </p>
            <ol className={styles.sourceList}>
              {story.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href}>{source.title}</a>
                  <span className={styles.sourceMeta}>
                    {" "}
                    — {source.publisher}
                    {source.date ? `, ${source.date}` : ""}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </article>

        {relatedStories.length > 0 && (
          <nav className={styles.related} aria-labelledby="related-stories-title">
            <h2 className={styles.sourcesTitle} id="related-stories-title">
              Discover the colors another school wears
            </h2>
            <ul className={styles.relatedList}>
              {relatedStories.map((related) => (
                <li key={related.schoolSlug}>
                  <Link href={related.profileTeaser.href}>{related.title}</Link>
                </li>
              ))}
            </ul>
            <Link className={styles.directoryLink} href="/schools">
              Explore the schools directory <span aria-hidden="true">→</span>
            </Link>
          </nav>
        )}

        <p className={styles.bottomLink}>
          <Link href={`/schools/${slug}`}>
            Return to the {school.SchoolName} profile
          </Link>
        </p>
      </div>
    </main>
  );
}

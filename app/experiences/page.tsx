import Link from "next/link";
import type { Metadata } from "next";
import { fixtureTables } from "@/lib/preview/fixtures";
import { getSchoolColorPresentation, type StoredSchoolColors } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "../WelcomeHome.module.css";
import cardStyles from "./ExperienceDirectory.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Experience a Tradition | Celebrate The Game",
  description: "Explore game-day traditions, beloved treats, and unforgettable experiences from college campuses across the country.",
};

type RelatedSchool = StoredSchoolColors & { SchoolName?: string | null; SchoolSlug?: string | null };
type Experience = { slug: string; name: string; description: string; school: string; schoolSlug: string; colors: StoredSchoolColors };
function relatedSchool(value: RelatedSchool | RelatedSchool[] | null | undefined): RelatedSchool | null {
  return Array.isArray(value) ? value[0] ?? null : value ?? null;
}
async function getExperiences(): Promise<Experience[]> {
  if (process.env.CTG_PREVIEW_FIXTURES === "1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    return fixtureTables.experiences.map((item) => {
      const school = relatedSchool(item.schools);
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    });
  }
  try {
    const { supabase } = await import("@/lib/supabase");
    const { data, error } = await supabase
      .from("experiences")
      .select("experience_slug,experience_name,short_description,schools(SchoolName,SchoolSlug,PrimaryColor,SecondaryColor,SchoolColors)")
      .order("experience_name");
    if (error) throw error;
    return (data ?? []).filter((item) => item.experience_slug).map((item) => {
      const school = relatedSchool(item.schools as unknown as RelatedSchool | RelatedSchool[] | null);
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    });
  } catch (error) {
    console.error("Unable to load experiences", error);
    return [];
  }
}

export default async function ExperiencesPage() {
  const experiences = await getExperiences();
  return <main className={styles.page}>
    <header className={styles.aboutIntro}><div className={styles.shell}>
      <p className={styles.eyebrow}>Your collegiate field guide</p>
      <h1 className={styles.sectionHeading} style={{ maxWidth: 730, fontSize: "clamp(2.8rem,5vw,4.8rem)" }}>Step into a tradition.</h1>
      <p className={styles.intro}>From the first notes of a marching band to the favorite snack shared with family, every campus has moments worth experiencing. Wherever you are, you&apos;re invited.</p>
      <Link className={styles.backLink} href="/schools">Explore traditions by school ↗</Link>
    </div></header>
    <section className={styles.section}><div className={styles.shell}>
      <p className={styles.eyebrow}>The experiences</p><h2 className={styles.sectionHeading}>Find something wonderful.</h2>
      {experiences.length ? <div className={styles.doorGrid}>{experiences.map((experience) => {
        const palette = getSchoolColorPresentation(experience.schoolSlug, experience.colors).profile;
        const primary = palette.first.hex ?? "#234448";
        const secondary = palette.second.hex ?? "#D5A14A";
        return <Link href={`/experiences/${experience.slug}`} key={experience.slug} className={cardStyles.card}>
          <div className={cardStyles.schoolBanner} style={{ backgroundColor: primary, color: readableTextOn(primary) }}>
            <span className={cardStyles.bannerSchool}>{experience.school || "College tradition"}</span>
            <span className={cardStyles.secondaryTriangle} style={{ backgroundColor: secondary }} aria-hidden="true" />
            <span className={cardStyles.secondaryRule} style={{ backgroundColor: secondary }} aria-hidden="true" />
          </div>
          <div className={cardStyles.cardBody}>
            <h3>{experience.name}</h3>
            <p>{experience.description || "Discover the people and traditions that make this experience special."}</p>
            <span className={cardStyles.cardLink}>Experience this tradition ↗</span>
          </div>
        </Link>;
      })}</div> : <p className={styles.intro}>The experience collection is temporarily unavailable. In the meantime, <Link href="/schools">explore school traditions</Link>.</p>}
    </div></section>
  </main>;
}

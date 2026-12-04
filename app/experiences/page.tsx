import Link from "next/link";
import type { Metadata } from "next";
import { fixtureTables } from "@/lib/preview/fixtures";
import { getSchoolColorPresentation, type StoredSchoolColors } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "../WelcomeHome.module.css";
import ExperienceDirectory, { type ExperienceCard } from "./ExperienceDirectory";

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
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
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
  const cards: ExperienceCard[] = experiences.map((experience) => {
    const palette = getSchoolColorPresentation(experience.schoolSlug, experience.colors).profile;
    const primary = palette.first.hex ?? "#234448";
    return {
      slug: experience.slug,
      name: experience.name,
      description: experience.description,
      school: experience.school,
      schoolSlug: experience.schoolSlug,
      primary,
      secondary: palette.second.hex ?? "#D5A14A",
      foreground: readableTextOn(primary),
    };
  });
  return <main className={styles.page}>
    <header className={styles.aboutIntro}><div className={styles.shell}>
      <p className={styles.eyebrow}>Your collegiate field guide</p>
      <h1 className={styles.sectionHeading} style={{ maxWidth: 730, fontSize: "clamp(2.8rem,5vw,4.8rem)" }}>Step into a tradition.</h1>
      <p className={styles.intro}>From the first notes of a marching band to the favorite snack shared with family, every campus has moments worth experiencing. Wherever you are, you&apos;re invited.</p>
      <Link className={styles.backLink} href="/schools">Explore traditions by school ↗</Link>
    </div></header>
    <section className={styles.section}><div className={styles.shell}>
      <p className={styles.eyebrow}>The experiences</p>
      <h2 className={styles.sectionHeading}>Find something wonderful.</h2>
      {cards.length ? <ExperienceDirectory experiences={cards} /> :
        <p className={styles.intro}>The experience collection is temporarily unavailable. In the meantime, <Link href="/schools">explore school traditions</Link>.</p>}
    </div></section>
  </main>;
}

import Link from "next/link";
import type { Metadata } from "next";
import { getExperiences } from "@/lib/experiences/catalog";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "../../WelcomeHome.module.css";
import ExperienceDirectory, { type ExperienceCard } from "../ExperienceDirectory";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Search All Traditions | Celebrate The Game",
  description: "Explore game-day traditions, beloved treats, and unforgettable experiences from college campuses across the country.",
};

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
      <h1 className={styles.sectionHeading} style={{ maxWidth: 730, fontSize: "clamp(2.8rem,5vw,4.8rem)" }}>Search all traditions</h1>
      <p className={styles.intro}>From the first notes of a marching band to the favorite snack shared with family, every campus has moments worth experiencing. Wherever you are, you&apos;re invited.</p>
      <Link className={styles.backLink} href="/bucket-list">My Bucket List ↗</Link>{" " }
      <Link className={styles.backLink} href="/experiences">Explore traditions by school ↗</Link>
    </div></header>
    <section className={styles.section}><div className={styles.shell}>
      <p className={styles.eyebrow}>The experiences</p>
      <h2 className={styles.sectionHeading}>Find something wonderful.</h2>
      {cards.length ? <ExperienceDirectory experiences={cards} /> :
        <p className={styles.intro}>The experience collection is temporarily unavailable. In the meantime, <Link href="/schools">explore school traditions</Link>.</p>}
    </div></section>
  </main>;
}

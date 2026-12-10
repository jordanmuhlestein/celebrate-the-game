import Link from "next/link";
import type { Metadata } from "next";
import SchoolDirectory from "@/components/experiences/SchoolDirectory";
import SurpriseExperience from "@/components/experiences/SurpriseExperience";
import { getExperiences } from "@/lib/experiences/catalog";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import styles from "./[slug]/ExperiencePage.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "On Campus | Celebrate The Game",
  description: "Find your school and explore the game-day traditions that make its campus special.",
};

export default async function ExperiencesPage() {
  const experiences = (await getExperiences()).filter((story) => story.schoolSlug && story.school);
  const bySchool = new Map(experiences.map((story) => [story.schoolSlug, story]));
  const schools = [...bySchool.values()]
    .sort((a, b) => a.school.localeCompare(b.school))
    .map(({ schoolSlug, school, colors }) => {
      const { profile } = getSchoolColorPresentation(schoolSlug, colors);
      return {
        slug: schoolSlug,
        name: school,
        primary: profile.first.hex ?? "#234448",
        secondary: profile.second.hex ?? "#D5A14A",
      };
    });

  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>On Campus</h1>
          <p className={styles.standfirst}>Find a school and get to know the traditions that make game day there special.</p>
        </div>
      </header>
      <div className={styles.content}>
        {schools.length ? (
          <SchoolDirectory schools={schools} section="school-experiences-heading" actions={<>
            <SurpriseExperience slugs={[...new Set(experiences.map(({ slug }) => slug))]} />
            <Link href="/experiences/search">Search all traditions</Link>
          </>} />
        ) : <p>The tradition directory is temporarily unavailable. <Link href="/schools">Browse schools</Link>.</p>}
      </div>
    </main>
  );
}

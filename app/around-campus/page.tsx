import SchoolDirectory from "@/components/experiences/SchoolDirectory";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import { campusPlaces } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "Around Campus" };

export default function AroundCampusPage() {
  const names = new Map(
    [...Map.groupBy(campusPlaces, (place) => place.schoolSlug)]
      .filter(([, places]) => places.filter(({ kind }) => kind === "Site").length >= 2
        && places.filter(({ kind }) => kind === "Eat").length >= 2)
      .map(([slug, places]) => [slug, places[0].school] as const),
  );
  const schools = [...names].sort((a, b) => a[1].localeCompare(b[1])).map(([slug, name]) => {
    const { profile } = getSchoolColorPresentation(slug, {});
    return {
      slug,
      name,
      primary: profile.first.hex ?? "#234448",
      secondary: profile.second.hex ?? "#D5A14A",
    };
  });

  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>Around Campus</h1>
          <p className={styles.standfirst}>Find the places to see and things to eat that make a college town its own.</p>
        </div>
      </header>
      <div className={styles.content}>
        <SchoolDirectory schools={schools} section="school-off-campus" />
      </div>
    </main>
  );
}

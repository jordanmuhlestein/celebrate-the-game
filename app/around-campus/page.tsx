import SchoolFilter from "./SchoolFilter";
import CampusPlaces from "@/components/around-campus/CampusPlaces";
import { campusPlaces } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "Around Campus" };

export default function AroundCampusPage() {
  const names = new Map(campusPlaces.map(({ schoolSlug, school }) => [schoolSlug, school]));
  const schools = [...names].sort((a, b) => a[1].localeCompare(b[1])).map(([slug, name]) => ({
    slug,
    name,
    places: <CampusPlaces places={campusPlaces.filter((place) => place.schoolSlug === slug)} />,
  }));

  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>Around Campus</h1>
          <p className={styles.standfirst}>Find the places to see and things to eat that make a college town its own.</p>
        </div>
      </header>
      <div className={styles.content}>
        <SchoolFilter schools={schools} />
      </div>
    </main>
  );
}

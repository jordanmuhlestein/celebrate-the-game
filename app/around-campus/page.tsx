import Link from "next/link";
import CampusPlaces from "@/components/around-campus/CampusPlaces";
import { campusPlaces } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "Around Campus" };

export default function AroundCampusPage() {
  const schools = new Map(campusPlaces.map(({ schoolSlug, school }) => [schoolSlug, school]));

  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>Around Campus</h1>
          <p className={styles.standfirst}>Find the places to see and things to eat that make a college town its own.</p>
        </div>
      </header>
      <div className={styles.content}>
        <nav aria-label="Around Campus" className={styles.jumpLinks}>
          {[...schools].map(([slug, school]) => <a key={slug} href={`#${slug}`}>{school}</a>)}
          <Link href="/bucket-list">My bucket list</Link>
        </nav>
        {[...schools].map(([slug, school]) => (
          <section className={styles.more} key={slug} id={slug}>
            <h2>{school}</h2>
            <CampusPlaces places={campusPlaces.filter((place) => place.schoolSlug === slug)} />
          </section>
        ))}
      </div>
    </main>
  );
}

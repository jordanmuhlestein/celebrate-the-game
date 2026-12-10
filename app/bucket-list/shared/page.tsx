import Link from "next/link";
import { campusPlaceHref, campusPlaces } from "@/lib/around-campus";
import { getExperiences } from "@/lib/experiences/catalog";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "Shared Experiences", robots: { index: false } };

export default async function SharedBucketList({ searchParams }: PageProps<"/bucket-list/shared">) {
  const { pick, title } = await searchParams;
  const paths = [...new Set(Array.isArray(pick) ? pick : pick ? [pick] : [])].slice(0, 12);
  const entries = new Map(campusPlaces.map((place) => [campusPlaceHref(place), place.title]));
  if (paths.some((path) => path.startsWith("/experiences/"))) {
    for (const experience of await getExperiences()) entries.set(`/experiences/${experience.slug}`, experience.name);
  }
  const valid = paths.filter((path) => entries.has(path));

  return <main className={styles.page}>
    <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
      <div className={styles.heroText}><h1>{typeof title === "string" && title.trim().slice(0, 80) || "Shared Experiences"}</h1></div>
    </header>
    <section className={styles.content}>
      {valid.length ? <ul className="space-y-3">{valid.map((path) => <li key={path}>
        <Link className="font-bold underline" href={path}>{entries.get(path)}</Link>
      </li>)}</ul> : <p>No shared Experiences are available.</p>}
      <p className="mt-6"><Link className="underline" href="/experiences">Explore Experiences</Link></p>
    </section>
  </main>;
}

import Link from "next/link";
import { getExperiences } from "@/lib/experiences/catalog";
import BucketListAccount from "@/components/bucket-list/BucketListAccount";
import BucketList from "./BucketList";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "My bucket list" };

export default async function BucketListPage({ searchParams }: PageProps<"/bucket-list">) {
  const [{ view }, experiences] = await Promise.all([searchParams, getExperiences()]);
  const catalog = experiences.map(({ slug, name, description, school, schoolSlug, kind }) => ({ slug, name, description, school, schoolSlug, kind }));
  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>My bucket list</h1>
          <p className={styles.standfirst}>Save what you want to do and remember what you’ve done.</p>
        </div>
      </header>
      <div className={styles.content}>
        <nav className={styles.jumpLinks} aria-label="Find places to save">
          <Link href="/experiences">Explore Experiences</Link>
          <Link href="/around-campus">Explore Around Campus</Link>
        </nav>
        <div className="space-y-6 pt-6"><BucketListAccount /><BucketList initialDone={view === "done"} catalog={catalog} /></div>
      </div>
    </main>
  );
}

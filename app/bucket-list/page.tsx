import Link from "next/link";
import BucketList from "./BucketList";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export const metadata = { title: "My bucket list" };

export default function BucketListPage() {
  return (
    <main className={styles.page}>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <h1>My bucket list</h1>
          <p className={styles.standfirst}>Your picks are saved in this browser.</p>
        </div>
      </header>
      <div className={styles.content}>
        <nav className={styles.jumpLinks} aria-label="Find places to save">
          <Link href="/experiences">Explore Experiences</Link>
          <Link href="/around-campus">Explore Around Campus</Link>
        </nav>
        <div className="pt-6"><BucketList /></div>
      </div>
    </main>
  );
}

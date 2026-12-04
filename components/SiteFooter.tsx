"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteFooter.module.css";

/** Feedback remains available for bugs and feature ideas, with source-page context. */
export default function SiteFooter() {
  const pathname = usePathname();
  const feedbackUrl = "/feedback?page=" + encodeURIComponent(pathname || "/");

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.message}>
          <strong>Celebrate The Game</strong>
          <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
        </div>
        <nav className={styles.links} aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/contribute">Contribute</Link>
          <Link href={feedbackUrl}>Feedback</Link>
        </nav>
      </div>
      <p className={styles.note}>Have an idea for the website or found a problem? Use Feedback. To share a tradition, memory, or factual correction, visit Contribute.</p>
    </footer>
  );
}

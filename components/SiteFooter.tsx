"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteFooter.module.css";
import SocialLinks from "./SocialLinks";

/** Feedback remains available for bugs and feature ideas, with source-page context. */
export default function SiteFooter() {
  const pathname = usePathname();
  const feedbackUrl = "/feedback?page=" + encodeURIComponent(pathname || "/");

  return (
    <footer className={styles.footer}>
      {!pathname.startsWith("/pledge") && (
        <div className={styles.pledgeInvite} aria-label="Respectful Fan Pledge invitation">
          <div>
            <strong>A little more joy, together.</strong>
            <p>Cheer for your team. Welcome every fan. Everyone is invited to read our Respectful Fan Pledge.</p>
          </div>
          <Link href="/pledge" className={styles.pledgeLink}>Read the pledge</Link>
        </div>
      )}
      <div className={styles.inner}>
        <div className={styles.message}>
          <strong>Celebrate The Game</strong>
          <p>Cheer for your team. Respect your opponent. Celebrate the game.</p>
        </div>
        <nav className={styles.links} aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/pledge">The Pledge</Link>
          <Link href="/contribute">Contribute</Link>
          <Link href={feedbackUrl}>Feedback</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
      </div>
      <div className={styles.socialRow}>
        <SocialLinks placement="footer" />
      </div>
      <p className={styles.note}>Have an idea for the website or found a problem? Use Feedback. To share a tradition, memory, or factual correction, visit Contribute.</p>
    </footer>
  );
}

import styles from "./SocialLinks.module.css";

/** Official platform silhouettes, with CTG's brand palette and accessible labels. */
export default function SocialLinks({ placement = "footer" }: { placement?: "footer" | "about" }) {
  return (
    <nav className={`${styles.links} ${placement === "footer" ? styles.footer : styles.about}`} aria-label={placement === "footer" ? "Celebrate The Game social links in the footer" : "Follow Celebrate The Game"}>
      <a href="https://www.instagram.com/celebrategame/" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Instagram (opens in a new tab)">
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <rect x="2" y="2" width="20" height="20" rx="5.5" />
            <circle cx="12" cy="12" r="4.3" />
            <circle cx="18" cy="6" r="1.15" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span>Instagram</span>
      </a>
      <a href="https://x.com/CelebrateGame" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="X (opens in a new tab)">
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" focusable="false">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.585-6.64 7.585H.47l8.6-9.833L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.291 19.491h2.039L6.486 3.24H4.298L17.61 20.644Z" />
          </svg>
        </span>
        <span>X</span>
      </a>
    </nav>
  );
}

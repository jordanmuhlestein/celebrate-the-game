import type { Metadata } from "next";
import styles from "./Keepsake.module.css";

export const metadata: Metadata = {
  title: "Respectful Fan Pledge Keepsake | Celebrate The Game",
  robots: { index: false, follow: false },
};
const pledge = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
];
export default function PledgeKeepsake() {
  return (
    <main className={styles.page} data-pledge-keepsake>
      <section className={styles.paper} aria-label="Printable Respectful Fan Pledge">
        <p className={styles.brand}>Celebrate The Game</p>
        <div className={styles.rule} aria-hidden="true" />
        <h1>The Respectful Fan Pledge</h1>
        <div className={styles.pledge}>
          {pledge.map((line, i) => <p key={line} className={i === 3 ? styles.last : undefined}>{line}</p>)}
        </div>
        <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
      </section>
      <p className={styles.instructions}>Print this page using your browser’s Print command. You may also save it as a PDF.</p>
    </main>
  );
}

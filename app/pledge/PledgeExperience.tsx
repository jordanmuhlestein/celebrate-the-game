"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./PledgeExperience.module.css";

const pledge = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
] as const;

export default function PledgeExperience() {
  const [previewConfirmed, setPreviewConfirmed] = useState(false);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.frame}>
          <p className={styles.brand}>Celebrate The Game</p>
          <span className={styles.rule} aria-hidden="true" />
          <h1 className={styles.heading}>Take the Celebrate The Game Pledge</h1>
          <section className={styles.pledge} aria-label="The Respectful Fan Pledge">
            {pledge.map((sentence, index) => (
              <p key={sentence} className={index === pledge.length - 1 ? styles.closing : undefined}>
                {sentence}
              </p>
            ))}
          </section>
          {!previewConfirmed ? (
            <div className={styles.action}>
              <button type="button" className={styles.button} onClick={() => setPreviewConfirmed(true)}>
                I Take the Pledge
              </button>
              <p className={styles.note}>Free. Voluntary. No account required.</p>
              <p className={styles.previewNote}>Design preview only. This button does not record a pledge.</p>
            </div>
          ) : (
            <section className={styles.confirmation} role="status" aria-live="polite">
              <h2>Welcome to the team. Every team.</h2>
              <p>Thank you for celebrating the game with us.</p>
              <p className={styles.previewNote}>This is a preview of the confirmation experience. No pledge was recorded.</p>
              <div className={styles.links}>
                <Link href="/schools">Discover a school</Link>
                <Link href="/rivalries">Explore a rivalry</Link>
                <Link href="/experiences">Experience a tradition</Link>
              </div>
              <button type="button" className={styles.reset} onClick={() => setPreviewConfirmed(false)}>
                View the pledge again
              </button>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

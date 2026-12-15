import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContributionPreviewForm from "./ContributionPreviewForm";
import { requireIntakeConfiguration } from "@/lib/contributions/intake";
import styles from "./Contribute.module.css";

export const metadata: Metadata = {
  title: "Help Tell the Story | Celebrate The Game",
  description: "Share college traditions, firsthand memories, and helpful corrections. Tell the story truthfully and respectfully with Celebrate The Game.",
  robots: { index: true, follow: true },
};

export const dynamic = "force-dynamic";

export default function ContributePage() {
  let intakeEnabled = false;
  try { requireIntakeConfiguration(); intakeEnabled = true; } catch { /* fail-closed visual preview */ }
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Every fan has something to contribute</p>
              <h1 className={styles.heroTitle}>
                Every school has a story.<br />
                <em>Help us tell it.</em>
              </h1>
              <p className={styles.heroLead}>
                Maybe you know the history behind a beloved tradition.
                Maybe you remember a game-day moment that deserves to live on.
                Or maybe you spotted something we can get right.
              </p>
              <p className={styles.heroInvitation}>
                A campus tradition, a family memory, an archival discovery, or a thoughtful
                correction can help build a movement where fans celebrate the schools
                they love—and discover something wonderful about the ones they cheer against.
              </p>
            </div>
            <div className={styles.heroNote} aria-label="Our promise to contributors">
              <span className={styles.noteMark} aria-hidden="true">✦</span>
              <p>Cheer for your team.</p>
              <p>Respect your opponent.</p>
              <p>Celebrate the game.</p>
              <span className={styles.noteRule} aria-hidden="true" />
              <small>We&apos;re building a place where every school&apos;s best stories belong.</small>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.trustBand} aria-label="How contributing works">
        <div className={styles.shell}>
          <div className={styles.trustGrid}>
            <div><strong>01 · You share</strong><span>Stories, corrections and traditions, in your own words.</span></div>
            <div><strong>02 · We review</strong><span>People check accuracy, kindness, and permission.</span></div>
            <div><strong>03 · Fans discover</strong><span>Approved contributions may enrich CTG after editing.</span></div>
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={styles.shell}>
          <div className={styles.contentGrid}>
            <div>
              <div className={styles.sectionIntro}>
                <p className={styles.eyebrow}>A small story can mean a lot</p>
                <h2>What would you like to share?</h2>
                <p>Every fan can help build Celebrate The Game. Start with whatever you know—a firsthand memory, a tradition, a historical source, or a correction. You don&apos;t need to be a historian, a university employee, or even a season-ticket holder to contribute something meaningful.</p>
              </div>
              <aside className={styles.missionPromise} aria-labelledby="contribute-community-promise">
                <p className={styles.missionEyebrow}>The spirit of every CTG contribution</p>
                <h3 id="contribute-community-promise">Celebrate generously. Tell the truth. Respect everyone.</h3>
                <p>
                  We welcome joyful traditions, firsthand memories, helpful corrections, and honest
                  accounts of difficult history. Share what you know, include sources when you can,
                  and treat players, coaches, officials, fans, teams, schools, and conferences with
                  fairness and care.
                </p>
                <p>
                  Cheer for your school without tearing down another. Personal attacks, put-downs,
                  and deliberately misleading claims don&apos;t belong here. We&apos;re here to celebrate
                  what makes college sports special—and the people who make it so.
                </p>
              </aside>
              <div className={styles.previewNotice} role="status">
                <strong>{intakeEnabled ? "Stories and corrections are open" : "Story and correction submissions are temporarily unavailable"}</strong>
                <span>{intakeEnabled ? "Share a tradition, memory, or correction for private editorial review. Photograph uploads are not open yet; nothing publishes automatically." : "You may explore the story and correction form, but submissions are currently paused. Photo uploads are not open yet. Nothing you enter will be sent or saved."}</span>
              </div>
              <Suspense fallback={<p className={styles.loading}>Preparing the contribution form…</p>}>
                <ContributionPreviewForm intakeEnabled={intakeEnabled} />
              </Suspense>
            </div>
            <section aria-label="Contribution guidance" className={styles.sidebar}>
              <div className={styles.asideCard}>
                <p className={styles.eyebrow}>What helps us most</p>
                <h2>It&apos;s the details.</h2>
                <p>We love the little moments that help someone feel like they&apos;re there.</p>
                <ul>
                  <li>What happened—and where?</li>
                  <li>Who passed the story along?</li>
                  <li>When did the tradition begin?</li>
                  <li>Is there a source, program, or photograph?</li>
                  <li>Why do fans remember it?</li>
                </ul>
                <p className={styles.asideFoot}>Firsthand memories are welcome. We&apos;ll distinguish personal recollections from verified historical facts.</p>
              </div>
              <div className={styles.asideLight}>
                <h3>Every school is welcome.</h3>
                <p>From a packed rivalry stadium to a small family tradition, what matters is the joy and connection behind it.</p>
                <Link href="/schools">Explore the schools <span aria-hidden="true">↗</span></Link>
              </div>
            </section>
          </div>
        </div>
      </section>
      <section className={styles.endNote}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>A note about our community</p>
          <h2>Wonderful stories. Thoughtful stewardship.</h2>
          <p>Contributors keep ownership of their original work. We evaluate every submission for accuracy, kindness, and suitability for families. Photos will require separate, explicit permission and human safety review before we accept them. Sharing something never guarantees publication.</p>
        </div>
      </section>
    </main>
  );
}

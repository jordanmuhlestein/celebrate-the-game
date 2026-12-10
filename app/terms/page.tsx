import type { Metadata } from "next";
import Link from "next/link";
import styles from "../WelcomeHome.module.css";

export const metadata: Metadata = {
  title: "Terms of Service | Celebrate The Game",
  description: "Terms for browsing, using the bucket list, and contributing to Celebrate The Game.",
};

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.aboutIntro}>
        <div className={styles.shell}>
          <h1 className={styles.sectionHeading}>Terms of Service</h1>
          <p className={styles.intro}>
            These terms apply when you use Celebrate The Game, a site for exploring college sports traditions, rivalries, and experiences.
          </p>
        </div>
      </header>
      <div className={styles.shell}>
        <div className="mx-auto max-w-3xl space-y-8 py-12 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Using the site</h2>
            <p>
              You’re welcome to browse, use the site for personal purposes, and share links. Please respect other fans and schools. Do not use the site to harass anyone, submit unlawful or deceptive material, send spam, disrupt the service, or access another person’s account or private information. We may remove submissions or restrict access when someone misuses the site.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Your bucket list</h2>
            <p>
              You may save experiences in your browser or sign in with Google to sync your list across browsers. A list saved only in your browser may be lost if you clear the site’s data. Anyone with a share link can see the title and experiences selected for that link, so share it only with people you are comfortable sharing it with. Our <Link className="underline underline-offset-4" href="/privacy">Privacy Policy</Link> explains how we handle account information, lists, and private memories.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Contributions and permissions</h2>
            <p>
              Submit material only if you have permission to share it. You keep ownership of your original work. We may review or decline submissions, and submitting something does not guarantee publication. Any permission to publish or use a contribution is governed by the permissions you give us. Photos require separate, explicit permission before we accept them for publication.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Site content and planning a visit</h2>
            <p>
              CTG features schools and their traditions for informational purposes. School names, marks, photos, and other materials may belong to their respective owners. Appearance on CTG does not imply endorsement or give you permission to reuse those materials.
            </p>
            <p>
              We aim to keep information accurate, but schedules, access, prices, and traditions can change. Check with the school, venue, or organizer before making plans. If you spot an error, you’re welcome to <Link className="underline underline-offset-4" href="/feedback">send us feedback</Link>.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Updates and questions</h2>
            <p>
              We may update these terms as the site changes. The current version will be posted on this page. Questions about these terms can go to <a className="underline underline-offset-4" href="mailto:jordan@celebratethegame.org">jordan@celebratethegame.org</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

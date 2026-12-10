import type { Metadata } from "next";
import styles from "../WelcomeHome.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Celebrate The Game",
  description: "How Celebrate The Game handles information when you browse, use the bucket list, or contact us.",
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <header className={styles.aboutIntro}>
        <div className={styles.shell}>
          <h1 className={styles.sectionHeading}>Privacy Policy</h1>
          <p className={styles.intro}>
            Celebrate The Game is a website for exploring college sports traditions, rivalries, and experiences. You can browse without creating an account.
          </p>
        </div>
      </header>
      <div className={styles.shell}>
        <div className="mx-auto max-w-3xl space-y-8 py-12 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Bucket lists and Google sign-in</h2>
            <p>
              If you use the bucket list without signing in, your saved experiences, completion status, and any memories you add are stored in that browser. Clearing the site’s data may erase that list.
            </p>
            <p>
              If you choose to sign in with Google, Google handles authentication and sends basic account information, including your email address and profile details, to our authentication provider, Supabase. We use this information to identify your account, keep you signed in, and sync your list across browsers. This sign-in does not give us access to your Gmail, Drive, or calendars.
            </p>
            <p>
              Your synced list can include what you saved or completed, how you experienced it, and any dates or notes you chose to add. When you create a share link, anyone who has the link can see its title and the experiences you selected. The shared page leaves out private notes, dates, and completion details.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Feedback, contributions, and the pledge</h2>
            <p>
              When you send feedback, we receive your message, its category, and the page you came from when available. If you contribute a story, correction, or photo, we use what you submit to review your contribution and may use contact details you provide to follow up. We handle submitted photos according to the permissions you give us.
            </p>
            <p>
              The Respectful Fan Pledge uses a browser cookie and derived identifiers to recognize repeat submissions and limit abuse. The public scoreboard shows an aggregate count.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Site operation and service providers</h2>
            <p>
              We use Vercel to host the site and measure aggregate site usage, Supabase for authentication and data storage, and Resend for site-related notification emails. We use information for the purposes described here, including operating and improving the site, protecting it from abuse, and responding to requests. We do not sell personal information or use Google account data for advertising.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Your choices</h2>
            <p>
              You can remove saved items and edit or remove memories from your list. Signing out ends your session on that browser. To ask about information connected to your account, request its deletion, or ask a privacy question, email <a className="underline underline-offset-4" href="mailto:jordan@celebratethegame.org">jordan@celebratethegame.org</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

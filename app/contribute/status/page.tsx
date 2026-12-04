import type { Metadata } from "next";
import PrivateStatus from "./PrivateStatus";
import styles from "./status.module.css";

export const metadata: Metadata = {
  title: "Private Contribution Status | Celebrate The Game",
  robots: { index: false, follow: false },
};
export default function ContributionStatusPage() {
  return <main className={styles.page}>
    <div className={styles.shell}>
      <p className={styles.eyebrow}>Celebrate The Game · Private contribution</p>
      <h1>Thank you for helping tell the story.</h1>
      <p className={styles.intro}>Use your private link to follow your contribution through our editorial review process. You don&apos;t need an account.</p>
      <PrivateStatus />
    </div>
  </main>;
}

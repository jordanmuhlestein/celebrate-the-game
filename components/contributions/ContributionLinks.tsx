import Link from "next/link";
import styles from "./ContributionLinks.module.css";

type Props = {
  schoolName?: string | null;
  sourcePath: string;
  context?: "school" | "article";
};

function contributionUrl(kind: "story" | "correction", schoolName: string, sourcePath: string) {
  const params = new URLSearchParams({ type: kind });
  if (schoolName) params.set("school", schoolName);
  if (kind === "correction") params.set("article", "https://celebratethegame.org" + sourcePath);
  return "/contribute?" + params.toString();
}

export default function ContributionLinks({ schoolName, sourcePath, context = "article" }: Props) {
  // A fixture preview can display these without making any network calls.
  // Production stays hidden until the founder approves and enables the entry points.
  const visible = process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" ||
    process.env.CTG_CONTRIBUTE_LINKS_ENABLED === "1";
  if (!visible) return null;
  const name = schoolName ?? "";
  return (
    <aside className={styles.wrap} aria-label="Help improve Celebrate The Game">
      <div className={styles.copy}>
        <p className={styles.kicker}>Every fan knows something wonderful</p>
        <h2>{context === "school" ? "Know a tradition we should share?" : "Help us tell this story well."}</h2>
        <p>Your firsthand memories and thoughtful corrections can help fans appreciate every school.</p>
      </div>
      <div className={styles.links}>
        <Link href={contributionUrl("story", name, sourcePath)}>Share a tradition <span aria-hidden="true">↗</span></Link>
        <Link href={contributionUrl("correction", name, sourcePath)}>Suggest a correction <span aria-hidden="true">↗</span></Link>
      </div>
    </aside>
  );
}

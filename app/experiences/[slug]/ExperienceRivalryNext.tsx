import Link from "next/link";
import { getFullRivalryArticle } from "@/lib/rivalries/fullArticles";
import { getPilotRivalriesForSchool } from "@/lib/rivalries/verifiedPilots";
import styles from "./ExperiencePage.module.css";

export default function ExperienceRivalryNext({ schoolSlug }: { schoolSlug?: string }) {
  if (!schoolSlug) return null;

  const featuredRivalry = getPilotRivalriesForSchool(schoolSlug)
    .find(({ rivalry }) => getFullRivalryArticle(rivalry.id))?.rivalry;

  if (!featuredRivalry) return null;

  return (
    <section className={styles.rivalryNext} aria-label="Another story worth discovering">
      <div>
        <p className={styles.sectionEyebrow}>Keep celebrating</p>
        <h2>Discover another side of the story.</h2>
        <p>Get to know a rivalry through the communities on both sides.</p>
      </div>
      <Link href={`/rivalries/${featuredRivalry.id}`}>
        Explore {featuredRivalry.title} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

import Link from "next/link";
import { campusPlaceHref, type CampusPlace } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export default function CampusPlaces({ places }: { places: readonly CampusPlace[] }) {
  return (
    <div className={styles.relatedGrid}>
      {(["Site", "Eat"] as const).map((kind) => (
        <section key={kind} className={styles.relatedCard}>
          <div className={styles.relatedCopy}>
            <h3>{kind === "Site" ? "Sites" : "Eats"}</h3>
            <ul className="space-y-2">
              {places.filter((place) => place.kind === kind).map((place) => (
                <li key={place.slug}>
                  <Link className="underline underline-offset-4" href={campusPlaceHref(place)}>
                    {place.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}

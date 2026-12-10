import Image from "next/image";
import { featuredPhoto } from "@/lib/experiences/featuredPhoto";
import Link from "next/link";
import { campusPlaceHref, type CampusPlace } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

const groups = [
  { kind: "Site", name: "Sites", empty: "Local places to visit are coming." },
  { kind: "Eat", name: "Eats", empty: "Local food recommendations are coming." },
] as const;

export default function CampusPlaces({ places }: { places: readonly CampusPlace[] }) {
  return (
    <div className={styles.relatedGrid}>
      {groups.map(({ kind, name, empty }) => {
        const matching = places.filter((place) => place.kind === kind);

        return (
          <section key={kind} className={styles.relatedCard}>
            <div className={styles.relatedCopy}>
              <h4 className="my-2 font-serif text-xl">{name}</h4>
              {matching.length > 0 ? (
                <ul className="space-y-2">
                  {matching.map((place) => {
                    const cover = featuredPhoto(place.photos ?? [], place.featuredPhotoId);
                    return (
                      <li key={place.slug}>
                        <Link className={styles.campusPlaceLink} href={campusPlaceHref(place)}>
                          {cover && <Image className={styles.campusThumbnail} src={cover.thumb}
                            width={64} height={48} alt="" unoptimized />}
                          <span>{place.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : <p>{empty}</p>}
            </div>
          </section>
        );
      })}
    </div>
  );
}

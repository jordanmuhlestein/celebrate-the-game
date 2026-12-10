import { featuredPhoto } from "@/lib/experiences/featuredPhoto";
import Link from "next/link";
import Image from "next/image";
import { byuExperiencePilots } from "@/lib/experiences/byuPilots";
import styles from "./SchoolExperienceDiscovery.module.css";

export type SchoolExperienceItem = {
  experience_id: number | string;
  experience_slug: string;
  experience_name: string;
  experience_type?: string | null;
  short_description?: string | null;
};

export default function SchoolExperienceDiscovery({
  schoolName,
  experiences,
  photoCoverById = {},
}: {
  schoolName: string;
  experiences: SchoolExperienceItem[];
  photoCoverById?: Record<string, string>;
}) {
  if (!experiences.length) {
    return (
      <section aria-labelledby="school-experiences-heading">
        <h3 id="school-experiences-heading" className={styles.heading}>On Campus</h3>
        <p>We are still gathering the traditions that make this school special.</p>
      </section>
    );
  }
  return (
    <section aria-labelledby="school-experiences-heading">
      <h3 id="school-experiences-heading" className={styles.heading}>On Campus</h3>
      <p className={styles.intro}>
        Step into the sights, stories and customs that make {schoolName} distinctive.
      </p>
      <div className={styles.grid}>
        {experiences.map((experience) => {
          const pilot = byuExperiencePilots[experience.experience_slug];
          const photoSrc = featuredPhoto(pilot?.photos ?? [], pilot?.featuredPhotoId)?.src
            ?? photoCoverById[String(experience.experience_id)];
          return (
            <Link
              key={experience.experience_id}
              href={`/experiences/${experience.experience_slug}`}
              className={styles.card}
            >
              <div className={styles.image}>
                {photoSrc ? (
                  <Image src={photoSrc} alt="" fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 33vw" />
                ) : (
                  <span className={styles.placeholder}>A tradition worth discovering</span>
                )}
              </div>
              <div className={styles.copy}>
                <span>{experience.experience_type || "Campus tradition"}</span>
                <h4>{experience.experience_name}</h4>
                {experience.short_description && <p>{experience.short_description}</p>}
                <b className={styles.discover}>Explore the experience →</b>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

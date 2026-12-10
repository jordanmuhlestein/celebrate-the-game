import Link from "next/link";
import type { CSSProperties } from "react";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "./RivalrySchoolPanels.module.css";

type RivalrySchool = {
  slug: string;
  name: string;
  primary: string | null;
  secondary: string | null;
  href?: string;
  external?: boolean;
};

export default function RivalrySchoolPanels({
  schools,
  context = "rivalry",
}: {
  schools: readonly RivalrySchool[];
  context?: "homepage" | "rivalry";
}) {
  return (
    <div className={`${styles.featuredTeams} ${schools.length > 2 ? styles.featuredThree : ""}`}
      style={{ "--team-count": schools.length } as CSSProperties}
      role="group" aria-label="Schools in this rivalry">
      {schools.map((school) => {
        const primary = school.primary ?? "#234448";
        const secondary = school.secondary ?? "#EFE3C7";
        const name = school.external ? `${school.name} (external)` : school.name;
        return (
          <div key={school.slug} className={styles.featuredTeam} style={{
            backgroundColor: primary,
            color: readableTextOn(primary),
            "--stripe-color": secondary,
          } as CSSProperties}>
            <SchoolIdentityMark schoolSlug={school.slug} schoolName={school.name}
              primary={primary} secondary={secondary} context={context} variant="rivalry" fallback="none" />
            {school.href ? (
              <Link className={styles.featuredSchoolName} href={school.href}
                target={school.external ? "_blank" : undefined}
                rel={school.external ? "noopener noreferrer" : undefined}>{name}</Link>
            ) : <span className={styles.featuredSchoolName}>{name}</span>}
          </div>
        );
      })}
    </div>
  );
}

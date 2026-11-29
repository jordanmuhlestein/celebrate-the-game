import Link from "next/link";
import type { ColorSelection } from "@/lib/schoolColorPresentation";
import styles from "./SchoolColorsSection.module.css";

interface SchoolColorsSectionProps {
  palette: ColorSelection;
  storyTeaser?: {
    introduction: string;
    href: string;
    linkText: string;
  };
}

export default function SchoolColorsSection({
  palette,
  storyTeaser,
}: SchoolColorsSectionProps) {
  const primary = palette.first.hex ?? "";
  const secondary = palette.second.hex ?? "";
  const hasColorValues = Boolean(primary || secondary);
  const primaryName = palette.first.name;
  const secondaryName = palette.second.name;
  const teaserIntroduction = storyTeaser?.introduction.trim();

  return (
    <section
      className={styles.section}
      aria-labelledby="school-colors-title"
    >
      <p className={styles.eyebrow}>A shared school identity</p>
      <h2 className={styles.title} id="school-colors-title">
        The Colors We Wear
      </h2>

      {hasColorValues ? (
        <>
          <div className={styles.colorShowcase} aria-hidden="true">
            <div
              className={styles.colorRegion}
              style={{
                backgroundColor: primary || "var(--ctg-warm-ivory)",
              }}
            />
            <div
              className={styles.colorRegion}
              style={{
                backgroundColor: secondary || "var(--ctg-warm-ivory)",
              }}
            />
          </div>

          <div className={styles.colorNames}>
            <div
              className={styles.colorNameItem}
              role="group"
              aria-label={`First displayed school color: ${primaryName}`}
            >
              <p className={styles.colorName}>{primaryName}</p>
            </div>
            <div
              className={styles.colorNameItem}
              role="group"
              aria-label={`Second displayed school color: ${secondaryName}`}
            >
              <p className={styles.colorName}>{secondaryName}</p>
            </div>
          </div>

          <div className={styles.paletteContext}>
            <p className={styles.paletteContextTitle}>{palette.context}</p>
            <p className={styles.paletteExplanation}>
              {palette.explanation}{" "}
              {palette.source && (
                <a href={palette.source.href} className={styles.paletteSource}>
                  Official color reference
                </a>
              )}
            </p>
          </div>

          {storyTeaser && (
            <div className={styles.storyTeaser}>
              {teaserIntroduction && (
                <p className={styles.introduction}>{teaserIntroduction}</p>
              )}
              <Link
                className={styles.storyLink}
                href={storyTeaser.href}
              >
                {storyTeaser.linkText}
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          )}
        </>
      ) : (
        <p className={styles.emptyState}>
          {palette.verification === "site-record-unverified"
            ? palette.explanation
            : "School color values are not currently available."}
        </p>
      )}
    </section>
  );
}

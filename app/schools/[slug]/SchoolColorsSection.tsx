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
  const displayedColors = [palette.first, palette.second, ...(palette.additionalColors ?? [])];
  const hasColorValues = displayedColors.some((color) => Boolean(color.hex));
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
          <div
            className={styles.colorShowcase}
            aria-hidden="true"
            style={{ gridTemplateColumns: `repeat(${displayedColors.length}, minmax(0, 1fr))` }}
          >
            {displayedColors.map((color) => (
              <div
                className={styles.colorRegion}
                key={color.name}
                style={{ backgroundColor: color.hex || "var(--ctg-warm-ivory)" }}
              />
            ))}
          </div>

          <div
            className={styles.colorNames}
            style={{ gridTemplateColumns: `repeat(${displayedColors.length}, minmax(0, 1fr))` }}
          >
            {displayedColors.map((color, index) => (
              <div
                className={styles.colorNameItem}
                role="group"
                aria-label={`Color ${index + 1}: ${color.name}`}
                key={color.name}
              >
                <p className={styles.colorName}>{color.name}</p>
              </div>
            ))}
          </div>

          <div className={styles.paletteContext}>
            <p className={styles.paletteContextTitle}>{palette.context}</p>
            <p className={styles.paletteExplanation}>
              {palette.explanation}{" "}
              {palette.source && (
                <a href={palette.source.href} className={styles.paletteSource}>
                  {palette.source.label ?? "Official color reference"}
                </a>
              )}
              {palette.supportingSources?.map((source) => (
                <a key={source.href} href={source.href} className={styles.paletteSource}>
                  {source.title}
                </a>
              ))}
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

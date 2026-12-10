import Link from "next/link";
import type { ColorSelection } from "@/lib/schoolColorPresentation";
import { getColorFeaturePilot } from "@/lib/colorFeaturePilots";
import styles from "./SchoolColorsSection.module.css";

interface SchoolColorsSectionProps {
  palette: ColorSelection;
  schoolSlug?: string;
  storyTeaser?: {
    introduction: string;
    href: string;
    linkText: string;
  };
}

function ColorRibbon({
  colors,
  compact = false,
}: {
  colors: readonly (readonly [string, string])[];
  compact?: boolean;
}) {
  return (
    <div className={compact ? styles.scrollableRibbonGroup : styles.ribbonGroup}>
      <div
        className={compact ? styles.supportingRibbon : styles.primaryRibbon}
        style={compact ? { minWidth: `${colors.length * 90}px` } : undefined}
        role="img"
        aria-label={colors.map(([name]) => name).join(", ")}
      >
        {colors.map(([name, hex]) => (
          <span
            key={name}
            className={styles.ribbonColor}
            style={{ backgroundColor: hex }}
            title={name}
          />
        ))}
      </div>
      <div className={compact ? styles.supportingLabels : styles.primaryLabels}
        style={compact ? { minWidth: `${colors.length * 90}px` } : undefined}>
        {colors.map(([name]) => (
          <span key={name} className={styles.ribbonLabel}>{name}</span>
        ))}
      </div>
    </div>
  );
}

export default function SchoolColorsSection({
  palette,
  schoolSlug,
  storyTeaser,
}: SchoolColorsSectionProps) {
  // The ten-school pilot intentionally leaves every other school unchanged.
  const pilot = schoolSlug ? getColorFeaturePilot(schoolSlug) : null;

  if (pilot) {
    return (
      <section className={styles.section} aria-labelledby="school-colors-title">
        <p className={styles.eyebrow}>A shared school identity</p>
        <h2 className={styles.title} id="school-colors-title">The Colors We Wear</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureGallery}>
            <p className={styles.groupHeading}>The primary colors</p>
            <ColorRibbon colors={pilot.primary} />
            {pilot.additional && pilot.additional.length > 0 && (
              <div className={styles.additionalGroup}>
                <p className={styles.groupHeading}>{pilot.additionalLabel ?? "Additional official brand colors"}</p>
                <ColorRibbon colors={pilot.additional} compact />
              </div>
            )}
          </div>
          <div className={styles.featureStory}>
            <h3 className={styles.featureHeadline}>{pilot.headline}</h3>
            <p className={styles.featureIntroduction}>{pilot.introduction}</p>
            {storyTeaser && (
              <Link className={styles.featureStoryLink} href={storyTeaser.href}>
                {storyTeaser.linkText}<span aria-hidden="true"> →</span>
              </Link>
            )}
          </div>
        </div>
        <details className={styles.aboutColors}>
          <summary>About these colors</summary>
          <div className={styles.aboutContent}>
            <p className={styles.aboutContext}>{pilot.context}</p>
            <p>{pilot.note}</p>
            <p>
              <strong>Official source:</strong>{" "}
              <a href={pilot.source.href} target="_blank" rel="noopener noreferrer">
                {pilot.source.title}
              </a>
            </p>
            <p>Source reviewed {pilot.checkedOn}. Digital HEX values:</p>
            <ul className={styles.colorData}>
              {[...pilot.primary, ...(pilot.additional ?? [])].map(([name, hex]) => (
                <li key={name}><span>{name}</span> <code>{hex}</code></li>
              ))}
            </ul>
          </div>
        </details>
      </section>
    );
  }

  const displayedColors = [palette.first, palette.second, ...(palette.additionalColors ?? [])];
  const hasColorValues = displayedColors.some((color) => Boolean(color.hex));
  const teaserIntroduction = storyTeaser?.introduction.trim();

  return (
    <section className={styles.section} aria-labelledby="school-colors-title">
      <p className={styles.eyebrow}>A shared school identity</p>
      <h2 className={styles.title} id="school-colors-title">The Colors We Wear</h2>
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
              <div className={styles.colorNameItem} role="group" aria-label={`Color ${index + 1}: ${color.name}`} key={color.name}>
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
              {teaserIntroduction && <p className={styles.introduction}>{teaserIntroduction}</p>}
              <Link className={styles.storyLink} href={storyTeaser.href}>
                {storyTeaser.linkText}<span aria-hidden="true"> →</span>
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

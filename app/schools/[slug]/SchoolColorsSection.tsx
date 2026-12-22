import StoryDisclosure from "./StoryDisclosure";
import { getSchoolColorStory } from "@/lib/schoolColorStories";
import Link from "next/link";
import type { ColorSelection } from "@/lib/schoolColorPresentation";
import { getColorFeaturePilot, type PilotSwatch } from "@/lib/colorFeaturePilots";
import verifiedAthleticColorPalettes from "@/lib/verifiedAthleticColorPalettes.json";
import styles from "./SchoolColorsSection.module.css";

interface SchoolColorsSectionProps {
  palette: ColorSelection;
  schoolSlug: string;
  storyTeaser?: {
    headline?: string;
    introduction: string;
    href: string;
    linkText: string;
  };
}

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(value)) return 0;
  const channels = [0, 2, 4].map((offset) => {
    const c = parseInt(value.slice(offset, offset + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function needsIvoryOutline(hex: string): boolean {
  const lightness = luminance(hex);
  const ivory = luminance("#FAF8F2");
  return (Math.max(lightness, ivory) + 0.05) / (Math.min(lightness, ivory) + 0.05) < 1.5;
}

/** Prefer the darkest *signature* school color, so white and cream remain
 * visible without introducing separators between the touching swatches. */
export function chooseOutlineColor(colors: readonly PilotSwatch[]): string {
  const darkest = [...colors].sort((a, b) => luminance(a[1]) - luminance(b[1]))[0]?.[1];
  return darkest && luminance(darkest) < 0.22 ? darkest : "#234448";
}

export function ColorRibbon({
  colors,
  compact = false,
  outlineColor,
}: {
  colors: readonly PilotSwatch[];
  compact?: boolean;
  outlineColor: string;
}) {
  // Longer athletic palettes scroll as one group with labels aligned to
  // swatches; a one- or two-color supporting ribbon fills the available width.
  const ribbonMinWidth = compact && colors.length > 4 ? `${colors.length * 100}px` : "100%";

  return (
    <div className={compact ? styles.scrollableRibbonGroup : styles.ribbonGroup}>
      <div
        className={compact ? styles.supportingRibbon : styles.primaryRibbon}
        style={{ minWidth: ribbonMinWidth }}
        role="img"
        aria-label={colors.map(([name]) => name).join(", ")}
      >
        {colors.map(([name, hex]) => (
          <span
            key={name}
            className={styles.ribbonColor}
            style={{
              backgroundColor: hex,
              boxShadow: needsIvoryOutline(hex) ? `inset 0 0 0 2px ${outlineColor}` : undefined,
            }}
            title={name}
          />
        ))}
      </div>
      <div
        className={compact ? styles.supportingLabels : styles.primaryLabels}
        style={{ minWidth: ribbonMinWidth }}
      >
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
  const story = getSchoolColorStory(schoolSlug);
  const pilot = getColorFeaturePilot(schoolSlug);
  const athletic = Object.hasOwn(verifiedAthleticColorPalettes, schoolSlug)
    ? verifiedAthleticColorPalettes[schoolSlug as keyof typeof verifiedAthleticColorPalettes]
    : undefined;
  // The source-reviewed registry contains the signature *pair* for all
  // schools. It is not evidence that arbitrary brand accent colors appear
  // in competition; do not automatically promote institutional extras.
  const signatureColors: readonly PilotSwatch[] = athletic?.primary.map(({ name, hex }) => [name, hex]) ?? pilot?.primary ?? [
    ...(palette.first.hex ? [[palette.first.name, palette.first.hex] as const] : []),
    ...(palette.second.hex ? [[palette.second.name, palette.second.hex] as const] : []),
  ];
  // The only currently audited additional registry swatch outside the
  // ten-school pilot is Army Gray, documented with the Army athletics palette.
  const reviewedArmyAdditional: readonly PilotSwatch[] =
    schoolSlug === "army" && palette.verification === "founder-approved-secondary-source"
      ? (palette.additionalColors ?? [])
          .filter((color): color is { name: string; hex: string } => Boolean(color.hex))
          .map((color) => [color.name, color.hex] as const)
      : [];
  const additionalColors: readonly PilotSwatch[] = athletic?.additional.map(({ name, hex }) => [name, hex]) ?? pilot?.additional ?? reviewedArmyAdditional;
  const approved = Boolean(athletic || pilot) || palette.verification !== "site-record-unverified";
  const source = pilot?.source ?? palette.source;
  const supportingSources = Array.from(new Map(
    [
      ...(pilot?.supportingSources ?? palette.supportingSources ?? []),
      ...(athletic?.useSources ?? []),
      ...(athletic?.digitalSources ?? []),
      ...(athletic?.supportingSources ?? []),
    ].filter((reference) => reference.href !== source?.href)
      .map((reference) => [reference.href, reference]),
  ).values());
  const checkedOn = athletic?.checkedOn ?? pilot?.checkedOn ?? palette.source?.checkedOn;
  const headline = pilot?.headline ?? storyTeaser?.headline ?? "A little color goes a long way.";
  const introduction = pilot?.introduction ?? storyTeaser?.introduction.trim();
  const outlineColor = chooseOutlineColor(signatureColors);
  const sourceDescription = athletic?.context ?? pilot?.context ?? palette.context;
  const researchNote = athletic?.note ?? pilot?.note ?? palette.explanation;

  return (
    <section className={styles.section} aria-labelledby="school-colors-title">
      <p className={styles.eyebrow}>A shared school identity</p>
      <h2 className={styles.title} id="school-colors-title">The Colors We Wear</h2>

      {approved && signatureColors.length >= 2 ? (
        <>
          <div className={styles.featureGrid}>
            <div className={styles.featureGallery}>
              <p className={styles.groupHeading}>
                {pilot ? "The primary colors" : "The signature colors"}
              </p>
              <ColorRibbon colors={signatureColors} outlineColor={outlineColor} />
              {additionalColors.length > 0 && (
                <div className={styles.additionalGroup}>
                  <p className={styles.groupHeading}>Other colors seen in athletics</p>
                  <ColorRibbon colors={additionalColors} compact outlineColor={outlineColor} />
                </div>
              )}
            </div>
            <div className={styles.featureStory}>
              <h3 className={styles.featureHeadline}>{headline}</h3>
              {introduction && <p className={styles.featureIntroduction}>{introduction}</p>}
              {!story && storyTeaser && (
                <Link className={styles.featureStoryLink} href={storyTeaser.href}>
                  {storyTeaser.linkText}<span aria-hidden="true"> →</span>
                </Link>
              )}
            </div>
          </div>
          {story && (
            <StoryDisclosure id="colors-story" label="The Colors We Wear">
              {story.sections.map((section) => (
                <div key={section.id}>
                  {section.title && <h3>{section.title}</h3>}
                  {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  {story.royalFeature?.afterSectionId === section.id && (
                    <aside>
                      <h3>{story.royalFeature.title}</h3>
                      <p>{story.royalFeature.description}</p>
                    </aside>
                  )}
                </div>
              ))}
              <h3>Sources</h3>
              <p>{story.sourcesIntroduction}</p>
              <ol>{story.sources.map((source) => (
                <li key={source.href}><a href={source.href}>{source.title}</a> — {source.publisher}{source.date && `, ${source.date}`}</li>
              ))}</ol>
              <Link className={styles.featureStoryLink} href={story.profileTeaser.href}>
                {story.profileTeaser.linkText} <span aria-hidden="true">→</span>
              </Link>
            </StoryDisclosure>
          )}
          <details className={styles.aboutColors}>
            <summary>About these colors</summary>
            <div className={styles.aboutContent}>
              <p className={styles.aboutContext}>{sourceDescription}</p>
              <p>{researchNote}</p>
              {source && (
                <p>
                  <strong>{palette.verification === "founder-approved-secondary-source" && !pilot
                    ? "Founder-approved secondary reference:"
                    : "Color research source:"}</strong>{" "}
                  <a href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.title}
                  </a>
                </p>
              )}
              {supportingSources && supportingSources.length > 0 && (
                <div className={styles.supportingSources}>
                  <p><strong>Additional references:</strong></p>
                  <ul>
                    {supportingSources.map((reference) => (
                      <li key={reference.href}>
                        <a href={reference.href} target="_blank" rel="noopener noreferrer">
                          {reference.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {checkedOn && <p>Source reviewed {checkedOn}. Digital HEX values:</p>}
              <ul className={styles.colorData}>
                {[...signatureColors, ...additionalColors].map(([name, hex]) => (
                  <li key={name}><span>{name}</span> <code>{hex}</code></li>
                ))}
              </ul>
            </div>
          </details>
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

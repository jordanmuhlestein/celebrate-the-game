import { getSchoolColorPresentation, validColorHex, type StoredSchoolColors } from "./schoolColorPresentation";

/**
 * School-card colors are presentation choices, never authoritative database edits.
 * The primary field supplies the background; readable lettering is computed
 * independently rather than assuming the other school color has enough contrast.
 */
function channel(value: number): number {
  const scaled = value / 255;
  return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const normalized = validColorHex(hex);
  if (!normalized) return 0;
  const full = normalized.length === 4
    ? `#${normalized.slice(1).split("").map((part) => part + part).join("")}`
    : normalized;
  const values = [1, 3, 5].map((at) => channel(parseInt(full.slice(at, at + 2), 16)));
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}

export function contrastRatio(first: string, second: string): number {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function readableTextOn(background: string): string {
  const white = "#FFFFFF";
  const dark = "#000000";
  return contrastRatio(background, white) >= contrastRatio(background, dark) ? white : dark;
}

export function getSchoolCardTheme(slug: string, stored: StoredSchoolColors) {
  const { profile } = getSchoolColorPresentation(slug, stored);
  const backgroundColor = profile.first.hex ?? profile.second.hex ?? "#234448";
  const accent = profile.second.hex ?? profile.first.hex ?? "#D5A14A";
  return {
    backgroundColor,
    color: readableTextOn(backgroundColor),
    borderBottom: `5px solid ${accent}`,
  };
}

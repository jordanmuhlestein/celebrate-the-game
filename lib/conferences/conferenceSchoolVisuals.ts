import type { CSSProperties } from "react";
import { historySchoolColors } from "./historySchoolColors";

/**
 * Only add a logo here after receiving and documenting permission to use the
 * specific asset and its permitted display treatment. Empty until licensed.
 * The color treatment works for every school whether a logo is present or not.
 */
// Compatibility alias: conference and all other surfaces share one registry.
export { approvedSchoolLogos as approvedConferenceSchoolLogos } from "@/lib/schoolIdentity";
import { getApprovedSchoolLogo } from "@/lib/schoolIdentity";

const hex6 = /^#[0-9a-f]{6}$/i;
const BASE = "#FFFEFA";
const valid = (value: string | null | undefined, fallback: string): string =>
  value && hex6.test(value) ? value : fallback;

function blendedWash(primary: string, secondary: string): string {
  // School colors remain fully saturated in the stripes; the card body is a
  // restrained ivory tint that leaves dark text and status labels readable.
  const weightPrimary = 0.075;
  const weightSecondary = 0.035;
  const weightBase = 1 - weightPrimary - weightSecondary;
  const channel = (hex: string, at: number) => Number.parseInt(hex.slice(at, at + 2), 16);
  return `#${[1, 3, 5].map(at => Math.round(
    channel(BASE, at) * weightBase +
    channel(primary, at) * weightPrimary +
    channel(secondary, at) * weightSecondary
  ).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

export function getConferenceSchoolAppearance(schoolId: string, historical = false, colors?: { primary: string; secondary: string }): {
  style: CSSProperties;
  hasApprovedLogo: boolean;
} {
  const school = colors ?? historySchoolColors[schoolId];
  const primary = valid(school?.primary, "#28545A");
  const secondary = valid(school?.secondary, "#C69647");
  return {
    style: {
      "--school-ink": primary,
      "--school-accent": secondary,
      "--school-wash": blendedWash(primary, secondary),
    } as CSSProperties,
    hasApprovedLogo: !historical && Boolean(getApprovedSchoolLogo(schoolId, "conference")),
  };
}

/** Current-conference membership links already contain the stable school slug. */
export function schoolIdFromConferenceHref(href: string): string {
  const slug = /^\/schools\/([^/?#]+)/.exec(href)?.[1];
  if (!slug) return "";
  try { return decodeURIComponent(slug); } catch { return ""; }
}

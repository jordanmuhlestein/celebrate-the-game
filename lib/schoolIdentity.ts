import { getSchoolColorPresentation, type StoredSchoolColors } from "./schoolColorPresentation";

/**
 * School marks are opt-in. Having an asset in the repository NEVER grants the
 * right to render it. Every approved use is checked at the point of display.
 *
 * New licenses are added here only after the founder verifies the underlying
 * written permission, asset provenance and any university brand requirements.
 * No school marks are approved in this initial release.
 */
export type SchoolLogoUse = "directory" | "profile" | "conference" | "rivalry" | "experience" | "homepage";
export type SchoolLogoBackground = "primary" | "ivory" | "custom";
export type SchoolLogoVariant = "primary" | "reversed" | "alternative";

export type SchoolLogoAsset = {
  variant: SchoolLogoVariant;
  /** Raster files only; SVGs require a separate security review. */
  src: `/approved-school-logos/${string}`;
  assetSource: string;
  assetApprovalReference: string;
  permittedUses: readonly SchoolLogoUse[];
  background: SchoolLogoBackground;
  /** Exact university-authorized background, when background is custom. */
  customBackground?: `#${string}`;
  restrictions?: string;
};

export type SchoolLogoLicense = {
  schoolSlug: string;
  schoolName: string;
  status: "pending" | "approved" | "expired" | "revoked";
  licensor: string;
  licenseReference: string;
  approvedAt: string; // YYYY-MM-DD
  effectiveAt?: string;
  expiresAt?: string;
  brandGuidelines?: string;
  restrictions?: string;
  permittedUses: readonly SchoolLogoUse[];
  assets: readonly SchoolLogoAsset[];
};


/**
 * A handful of institutions need a familiar short text label because the
 * first two words of their formal name are ambiguous ("United States...").
 * Text-only identifiers; these are not recreated university logo artwork.
 */
export const schoolFallbackLabels: Readonly<Record<string, string>> = Object.freeze({
  "air-force": "AF",
  "army": "ARMY",
  "navy": "NAVY",
  "brigham-young": "BYU",
  "utah": "UTAH",
});

export function schoolFallbackName(schoolSlug: string, original: string): string {
  return schoolFallbackLabels[schoolSlug] ?? original;
}

/** Intentionally empty. Do not add entries or image files without permission. */
export const approvedSchoolLogos: Readonly<Record<string, SchoolLogoLicense>> = Object.freeze({});

const datePattern = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const hexPattern = /^#[0-9a-fA-F]{6}$/;

function dayStart(date: string): number | null {
  if (!datePattern.test(date)) return null;
  const time = Date.parse(date + "T00:00:00.000Z");
  // Reject rollover dates such as February 30, not merely invalid syntax.
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date ? time : null;
}
function dayEnd(date: string): number | null {
  const start = dayStart(date);
  return start == null ? null : start + 86_400_000 - 1;
}

export type ResolvedSchoolLogo = {
  src: SchoolLogoAsset["src"];
  variant: SchoolLogoVariant;
  background: SchoolLogoBackground;
  customBackground?: string;
};

/**
 * Deny by default, including for malformed records, unknown usage contexts,
 * expired permission and assets outside the local, per-school approved path.
 * A school can have multiple variants with distinct permitted website uses.
 */
export function getApprovedSchoolLogo(
  schoolSlug: string,
  use: SchoolLogoUse,
  now: Date = new Date(),
  registry: Readonly<Record<string, SchoolLogoLicense>> = approvedSchoolLogos,
): ResolvedSchoolLogo | null {
  const websiteUses: readonly SchoolLogoUse[] = ["directory", "profile", "conference", "rivalry", "experience", "homepage"];
  if (!websiteUses.includes(use) || !/^[a-z0-9-]+$/.test(schoolSlug) || !Number.isFinite(now.getTime())) return null;
  const record = registry[schoolSlug];
  if (!record || record.status !== "approved" || record.schoolSlug !== schoolSlug) return null;
  if (!record.schoolName?.trim() || !record.licensor?.trim() ||
      !record.licenseReference?.trim() || !record.permittedUses?.includes(use)) return null;
  const approved = dayStart(record.approvedAt);
  const effective = dayStart(record.effectiveAt ?? record.approvedAt);
  if (approved == null || effective == null || now.getTime() < approved || now.getTime() < effective) return null;
  if (record.expiresAt !== undefined) {
    const expires = dayEnd(record.expiresAt);
    if (expires == null || now.getTime() > expires) return null;
  }
  const prefix = "/approved-school-logos/" + schoolSlug + "/";
  for (const asset of record.assets ?? []) {
    if (!asset.permittedUses?.includes(use) ||
        !asset.assetSource?.trim() || !asset.assetApprovalReference?.trim() ||
        typeof asset.src !== "string" || !asset.src.startsWith(prefix)) continue;
    const filename = asset.src.slice(prefix.length);
    // No remote assets, traversal, unsafe XML/SVG, query strings or executable formats.
    if (!/^[a-zA-Z0-9_-]+\.(png|webp|avif)$/i.test(filename)) continue;
    if (!["primary", "reversed", "alternative"].includes(asset.variant)) continue;
    if (!["primary", "ivory", "custom"].includes(asset.background)) continue;
    if (asset.background === "custom" && !hexPattern.test(asset.customBackground ?? "")) continue;
    return {
      src: asset.src,
      variant: asset.variant,
      background: asset.background,
      customBackground: asset.background === "custom" ? asset.customBackground : undefined,
    };
  }
  return null;
}

/**
 * Single read-model for a school's identity. Reuse existing canonical school
 * records and sourced palettes rather than migrating or duplicating 138 colors.
 * License data is joined by stable slug only at the presentation boundary.
 */
export type ResolvedSchoolIdentity = {
  schoolId?: number;
  slug: string;
  officialName: string;
  primaryColor: string | null;
  secondaryColor: string | null;
  logo: ResolvedSchoolLogo | null;
};

export function resolveSchoolIdentity(
  school: {
    schoolId?: number;
    slug: string;
    officialName: string;
    colors?: StoredSchoolColors;
  },
  use: SchoolLogoUse,
  now: Date = new Date(),
): ResolvedSchoolIdentity {
  const palette = getSchoolColorPresentation(school.slug, school.colors ?? {}).profile;
  return {
    schoolId: school.schoolId,
    slug: school.slug,
    officialName: school.officialName,
    primaryColor: palette.first.hex,
    secondaryColor: palette.second.hex,
    logo: getApprovedSchoolLogo(school.slug, use, now),
  };
}

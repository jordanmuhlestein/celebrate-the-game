import { getSchoolColorPresentation, type StoredSchoolColors } from "./schoolColorPresentation";

/**
 * School marks are opt-in. Having an asset in the repository NEVER grants the
 * right to render it. Every approved use is checked at the point of display.
 *
 * New licenses are added here only after the founder verifies the underlying
 * written permission, asset provenance and any university brand requirements.
 * No school marks are approved in this initial release.
 */
export type SchoolLogoUse = "directory" | "profile" | "conference" | "rivalry" | "experience" | "homepage" | "kyo";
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


/** Familiar text marks keyed by school slug, shared by every identity slot.
 * Full school names accompany these marks, so shorthand can repeat. */
export const schoolFallbackLabels: Readonly<Record<string, string>> = Object.freeze({
  "air-force": "AF",
  "akron": "AKR",
  "alabama": "BAMA",
  "appalachian-state": "APP",
  "arizona": "UA",
  "arizona-state": "ASU",
  "arkansas": "ARK",
  "arkansas-state": "A-STATE",
  "army": "ARMY",
  "auburn": "AU",
  "ball-state": "BSU",
  "baylor": "BU",
  "boise-state": "BSU",
  "boston-college": "BC",
  "bowling-green": "BGSU",
  "brigham-young": "BYU",
  "buffalo": "UB",
  "cal": "CAL",
  "central-michigan": "CMU",
  "charlotte": "CLT",
  "cincinnati": "UC",
  "clemson": "CLEM",
  "coastal-carolina": "CCU",
  "colorado": "CU",
  "colorado-state": "CSU",
  "delaware": "UD",
  "duke": "DUKE",
  "east-carolina": "ECU",
  "eastern-michigan": "EMU",
  "florida": "UF",
  "florida-atlantic": "FAU",
  "florida-international": "FIU",
  "florida-state": "FSU",
  "fresno-state": "FRES",
  "georgia": "UGA",
  "georgia-institute-of-technology": "GT",
  "georgia-southern": "GASO",
  "georgia-state": "GSU",
  "hawaii": "UH",
  "houston": "UH",
  "illinois": "ILL",
  "indiana": "IU",
  "iowa": "IOWA",
  "iowa-state": "ISU",
  "jacksonville-state": "JAX ST",
  "james-madison": "JMU",
  "kansas": "KU",
  "kansas-state": "KSU",
  "kennesaw-state": "KSU",
  "kent-state": "KENT",
  "kentucky": "UK",
  "liberty": "LU",
  "louisiana": "UL",
  "louisiana-monroe": "ULM",
  "louisiana-tech": "LA TECH",
  "louisville": "UofL",
  "lsu": "LSU",
  "marshall": "MU",
  "maryland": "UMD",
  "memphis": "MEM",
  "miami": "UM",
  "michigan": "UM",
  "michigan-state": "MSU",
  "middle-tennessee-state": "MTSU",
  "minnesota": "MINN",
  "mississippi-state": "MSU",
  "missouri": "MIZZOU",
  "missouri-state": "MO STATE",
  "navy": "NAVY",
  "nebraska": "NEB",
  "nevada---las-vegas": "UNLV",
  "nevada-reno": "NEV",
  "new-mexico": "UNM",
  "new-mexico-state": "NMSU",
  "north-carolina": "UNC",
  "north-carolina-state": "NC ST",
  "north-dakota-state": "NDSU",
  "north-texas": "UNT",
  "northern-illinois": "NIU",
  "northwestern": "NU",
  "notre-dame": "ND",
  "ohio": "OHIO",
  "ohio-state": "OSU",
  "oklahoma": "OU",
  "oklahoma-state": "OSU",
  "old-dominion": "ODU",
  "ole-miss": "OLE MISS",
  "oregon": "O",
  "oregon-state": "OSU",
  "penn-state": "PSU",
  "pittsburgh": "PITT",
  "purdue": "PUR",
  "rice": "RICE",
  "rutgers": "RU",
  "sacramento-state": "SAC ST",
  "sam-houston-state": "SHSU",
  "san-diego-state": "SDSU",
  "san-jose-state-": "SJSU",
  "smu": "SMU",
  "south-alabama": "USA",
  "south-carolina": "SC",
  "southern-mississippi": "USM",
  "stanford": "STAN",
  "syracuse": "SYR",
  "tcu": "TCU",
  "temple": "TU",
  "tennessee": "UT",
  "texas": "UT",
  "texas-am": "A&M",
  "texas-state": "TXST",
  "texas-tech": "TTU",
  "toledo": "UT",
  "troy": "TROY",
  "tulane": "TU",
  "tulsa": "TU",
  "uab": "UAB",
  "ucf": "UCF",
  "ucla": "UCLA",
  "uconn": "UConn",
  "umass": "UMass",
  "usc": "USC",
  "usf": "USF",
  "utah": "UTAH",
  "utah-state": "USU",
  "utep": "UTEP",
  "utsa": "UTSA",
  "vanderbilt": "VANDY",
  "virginia": "UVA",
  "virginia-tech": "VT",
  "wake-forest": "WAKE",
  "washington": "UW",
  "washington-state": "WSU",
  "west-virginia": "WVU",
  "western-kentucky": "WKU",
  "western-michigan": "WMU",
  "wisconsin": "UW",
  "wyoming": "UW",
});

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
  const websiteUses: readonly SchoolLogoUse[] = ["directory", "profile", "conference", "rivalry", "experience", "homepage", "kyo"];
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

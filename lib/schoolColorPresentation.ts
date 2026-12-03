import { parseSchoolColorNames } from "./schoolColorNames";
import verifiedPalettes from "./verifiedSchoolColorPalettes.json";

/**
 * School records in Supabase retain the original colors supplied to CTG.
 * Verified, source-linked presentation choices live in the registry above.
 * "Profile" and "story" are intentionally separate contexts: a story may
 * spotlight a different authentic pairing without changing institutional data.
 */
export type DisplayColor = { name: string; hex: string | null };
export type ColorSource = {
  title: string;
  href: string;
  checkedOn: string;
  label?: string;
  authority?: "institutional" | "secondary";
};
export type ColorSelection = {
  context: string;
  first: DisplayColor;
  second: DisplayColor;
  additionalColors?: DisplayColor[];
  explanation: string;
  source: ColorSource | null;
  supportingSources?: { title: string; href: string }[];
  verification:
    | "institutional-source"
    | "founder-approved-secondary-source"
    | "site-record-unverified";
};

type VerifiedSelection = Omit<ColorSelection, "verification"> & {
  source: ColorSource;
  first: { name: string; hex: string };
  second: { name: string; hex: string };
  additionalColors?: { name: string; hex: string }[];
};
type ReviewedSchool = {
  profile: VerifiedSelection;
  story?: VerifiedSelection;
};

// Clear label/value conflicts whose current exact digital swatches are still
// being verified. Avoid presenting obviously reversed imports as school colors.
// Remove a slug only after it has a documented registry entry.
export const COLOR_REVIEW_HOLDS = [] as const;
const colorReviewHoldSlugs = new Set<string>(COLOR_REVIEW_HOLDS);

function pendingVerification(): ColorSelection {
  return {
    context: "School colors are undergoing source verification",
    first: { name: "Not yet verified", hex: null },
    second: { name: "Not yet verified", hex: null },
    explanation:
      "The stored names and numeric colors conflict. We have temporarily withheld these swatches rather than showing an inaccurately labeled university color.",
    source: null,
    verification: "site-record-unverified",
  };
}

// A single source of truth for both the profile and the article display.
const reviewed = verifiedPalettes as unknown as Record<string, ReviewedSchool>;

export type StoredSchoolColors = {
  PrimaryColor?: string | null;
  SecondaryColor?: string | null;
  SchoolColors?: string | null;
};

export function validColorHex(value: string | null | undefined): string | null {
  const hex = value?.trim();
  return hex && /^#(?:[\da-fA-F]{3}|[\da-fA-F]{6})$/.test(hex)
    ? hex.toUpperCase()
    : null;
}

function asSelection(value: VerifiedSelection): ColorSelection {
  return {
    ...value,
    first: { ...value.first, hex: validColorHex(value.first.hex) },
    second: { ...value.second, hex: validColorHex(value.second.hex) },
    additionalColors: value.additionalColors?.map((color) => ({
      ...color,
      hex: validColorHex(color.hex),
    })),
    verification:
      value.source.authority === "secondary"
        ? "founder-approved-secondary-source"
        : "institutional-source",
  };
}

export function isReviewedColorSelection(selection: ColorSelection): boolean {
  return (
    selection.verification === "institutional-source" ||
    selection.verification === "founder-approved-secondary-source"
  );
}

function fromStoredRecord(stored: StoredSchoolColors): ColorSelection {
  const names = parseSchoolColorNames(stored.SchoolColors);
  const firstHex = validColorHex(stored.PrimaryColor);
  const secondHex = validColorHex(stored.SecondaryColor);
  return {
    context: "Existing school record — source verification pending",
    first: {
      name: names?.primary ?? (firstHex ? "Name not verified" : "Value not available"),
      hex: firstHex,
    },
    second: {
      name: names?.secondary ?? (secondHex ? "Name not verified" : "Value not available"),
      hex: secondHex,
    },
    explanation:
      "These display colors come from Celebrate The Game's current school record. University source verification remains pending; they are not certified as an exclusive official palette.",
    source: null,
    verification: "site-record-unverified",
  };
}

export function getSchoolColorPresentation(
  slug: string,
  stored: StoredSchoolColors,
): { profile: ColorSelection; story: ColorSelection } {
  const school = reviewed[slug];
  if (!school) {
    if (colorReviewHoldSlugs.has(slug)) {
      const pending = pendingVerification();
      return { profile: pending, story: pending };
    }
    const fallback = fromStoredRecord(stored);
    return { profile: fallback, story: fallback };
  }
  const profile = asSelection(school.profile);
  const story = school.story ? asSelection(school.story) : profile;
  return { profile, story };
}

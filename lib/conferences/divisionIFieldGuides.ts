import { getExpansionConferences, getExpansionSchools } from "@/lib/division-i/catalog";
import { pledgeSchoolCatalog } from "@/lib/pledge/schoolCatalog";
import athleticColors from "@/lib/verifiedAthleticColorPalettes.json";
import { getAtlantic10FieldGuide } from "./atlantic10";
import { divisionIConferenceData, outsideProfiles, schoolPaletteOverrides } from "./divisionIConferenceData";
import type { ConferenceInstitution, ConferencePilot, MembershipKind } from "./pilotMemberships";

type Palette = NonNullable<ConferenceInstitution["colors"]>;
type SchoolReference = { name?: string; slug: string; scope?: string; kind?: MembershipKind };

const compareNames = (a: ConferenceInstitution, b: ConferenceInstitution) =>
  a.name.localeCompare(b.name, "en-US", { sensitivity: "base" });

const athleticPalettes: Partial<Record<string, { primary: Array<{ hex: string }> }>> = athleticColors;
const expansionSchools = new Map(getExpansionSchools().map((school) => [school.slug, school]));
const expansionConferences = getExpansionConferences();
const publishedNames = new Map(pledgeSchoolCatalog.map(({ slug, name }) => [slug, name]));

function paletteFor(slug: string): Palette | undefined {
  const configured = schoolPaletteOverrides[slug] ?? outsideProfiles[slug]?.colors;
  if (configured) return configured;

  const [primary, secondary] = expansionSchools.get(slug)?.profile?.colors ??
    athleticPalettes[slug]?.primary ?? [];
  return primary?.hex && secondary?.hex ? { primary: primary.hex, secondary: secondary.hex } : undefined;
}

function institution(
  entry: SchoolReference,
  kind: MembershipKind,
  scope: string,
): ConferenceInstitution {
  const external = outsideProfiles[entry.slug];
  const school = expansionSchools.get(entry.slug);

  return {
    name: entry.name ?? school?.name ?? external?.name ?? publishedNames.get(entry.slug) ?? entry.slug,
    href: external?.href ?? `/schools/${entry.slug}`,
    kind: entry.kind ?? kind,
    scope: entry.scope ?? scope,
    colors: paletteFor(entry.slug),
  };
}

export function getDivisionIFieldGuide(slug: string): ConferencePilot | undefined {
  if (slug === "atlantic-10") return getAtlantic10FieldGuide();

  const details = divisionIConferenceData[slug];
  if (!details) return undefined;

  const current = expansionConferences.get(slug);
  const roster = details.roster ?? current?.schools.map((school) => ({ slug: school.slug })) ?? [];
  const fullMembers = [...roster, ...(details.additions ?? [])]
    .map((entry) => institution(entry, "full", details.memberScope ?? "Conference-sponsored sports"))
    .sort(compareNames);
  const affiliates = (details.affiliates ?? [])
    .map((entry) => institution(entry, "affiliate", entry.scope))
    .sort(compareNames);

  return {
    slug,
    name: details.name ?? current?.name ?? details.shortName,
    shortName: details.shortName,
    introduction: details.introduction,
    directorySummary: details.introduction,
    membershipNote: details.membershipNote ?? "",
    membershipSource: details.membershipSource,
    historySource: details.historySource,
    colors: details.colors,
    colorsVerified: details.colorsVerified ?? false,
    colorSource: details.colorSource,
    colorNote: details.colorNote ?? (details.colorsVerified
      ? "The conference’s brand guidelines specify these digital colors."
      : "These approximate web colors are based on the conference’s official visual identity."),
    programCountLabel: details.programCountLabel,
    stories: [],
    fullMembers,
    affiliates,
  };
}

export const divisionIFieldGuideSlugs = ["atlantic-10", ...Object.keys(divisionIConferenceData)];

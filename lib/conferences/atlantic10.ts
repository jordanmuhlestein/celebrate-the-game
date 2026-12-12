import { getExpansionConferences, getExpansionSchools } from "@/lib/division-i/catalog";
import athleticColors from "@/lib/verifiedAthleticColorPalettes.json";
import type { ConferenceInstitution, ConferencePilot } from "./pilotMemberships";

const historySource = "https://atlantic10.com/sports/2024/8/11/A10_0810240654.aspx";
const slug = "atlantic-10";

function expansionMember(
  school: ReturnType<typeof getExpansionSchools>[number],
  kind: "full" | "affiliate",
  scope: string,
): ConferenceInstitution {
  const [primary, secondary] = school.profile?.colors ?? [];
  return {
    name: school.name,
    href: `/schools/${school.slug}`,
    kind,
    scope,
    colors: primary?.hex && secondary?.hex ? { primary: primary.hex, secondary: secondary.hex } : undefined,
  };
}

export function getAtlantic10FieldGuide(): ConferencePilot {
  const fullMembers = (getExpansionConferences().get(slug)?.schools ?? [])
    .map((school) => expansionMember(school, "full", "Conference-sponsored sports"));
  const highPoint = getExpansionSchools().find((school) => school.slug === "high-point-university");
  const lacrosse = "Men’s lacrosse";

  return {
    slug,
    name: "Atlantic 10 Conference",
    shortName: "A-10",
    colors: { primary: "#CC092F", secondary: "#212121" },
    colorsVerified: true,
    colorNote: "The Atlantic 10 identity guide specifies red and black as its web colors.",
    colorSource: "https://static.atlantic10.com/custompages/pdfs/membersonly/a10_id_guidelines.pdf#page=5",
    historySource,
    membershipSource: historySource,
    introduction: "Get to know the A-10 through its 14 campuses, from Rhode Island to Saint Louis. Men’s and women’s basketball are conference-wide fixtures, and the league brings schools together for championships from field hockey to women’s golf.",
    membershipNote: "The 2026–27 roster includes 14 full members and sport affiliates in field hockey and men’s lacrosse.",
    stories: [],
    fullMembers,
    affiliates: [
      {
        name: "Delaware", href: "/schools/delaware", kind: "affiliate", scope: lacrosse,
        colors: { primary: athleticColors.delaware.primary[0].hex, secondary: athleticColors.delaware.primary[1].hex },
      },
      ...(highPoint ? [expansionMember(highPoint, "affiliate", lacrosse)] : []),
      {
        name: "Hobart", href: "https://hwsathletics.com/sports/mens-lacrosse", kind: "affiliate", scope: lacrosse,
        // Hobart Statesmen Brand Guidelines, p. 57 (web values).
        colors: { primary: "#472663", secondary: "#FF6418" },
      },
      {
        name: "Lock Haven", href: "https://lockhavenathletics.com/sports/field-hockey", kind: "affiliate", scope: "Field hockey",
        // Commonwealth University Style Guide, p. 29 (Lock Haven Crimson).
        colors: { primary: "#8A1538", secondary: "#FFFFFF" },
      },
      {
        name: "UMass", href: "/schools/umass", kind: "affiliate", scope: lacrosse,
        colors: { primary: athleticColors.umass.primary[0].hex, secondary: athleticColors.umass.primary[1].hex },
      },
    ],
  };
}

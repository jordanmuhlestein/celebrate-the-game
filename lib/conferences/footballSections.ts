import { hasBasketballCoverage } from "@/lib/basketball/pilot";
import { footballPilots } from "@/lib/basketball/football";
import { returningFootball } from "@/lib/basketball/lineup";
import { getExpansionSchools } from "@/lib/division-i/catalog";
import { getSchoolSportSections } from "@/components/basketball/BasketballSections";
import type { SchoolExperienceItem } from "@/components/experiences/SchoolExperienceDiscovery";
import { getSupabase } from "@/lib/supabase";

// A football program alone is not evidence of a published #football target.
// Use the same section builder as school profiles, and the exact feature rows
// for returning football stories, fetched once for the whole conference.
export async function getConferenceFootballSections(schoolIds: readonly string[]) {
  const expansion = new Set(getExpansionSchools().map(({ slug }) => slug));
  const candidates = [...new Set(schoolIds)].filter(hasBasketballCoverage);
  const result = new Set(candidates.filter(slug =>
    getSchoolSportSections(slug, []).some(section => section.id === "football")));
  const returning = candidates.filter(slug => !expansion.has(slug) && !footballPilots[slug] && returningFootball[slug]);
  if (!returning.length) return result;
  const features = returning.map(slug => returningFootball[slug].feature);
  const { data, error } = await getSupabase().from("experiences")
    .select("experience_id,experience_slug,experience_name,short_description,schools(SchoolSlug)")
    .in("experience_slug", features);
  // If the feature cannot be confirmed, omit the link rather than expose a dead anchor.
  if (error || !data) return result;
  for (const slug of returning) {
    const experiences = data.filter(row => {
      const school = Array.isArray(row.schools) ? row.schools[0] : row.schools;
      return school?.SchoolSlug === slug && row.experience_slug === returningFootball[slug].feature;
    }) as unknown as SchoolExperienceItem[];
    if (getSchoolSportSections(slug, experiences).some(section => section.id === "football")) result.add(slug);
  }
  return result;
}

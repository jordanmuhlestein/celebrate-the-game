import { fixtureTables } from "@/lib/preview/fixtures";
import type { StoredSchoolColors } from "@/lib/schoolColorPresentation";

type RelatedSchool = StoredSchoolColors & { SchoolName?: string | null; SchoolSlug?: string | null };
type Experience = { slug: string; name: string; description: string; school: string; schoolSlug: string; kind: string; colors: StoredSchoolColors };
function relatedSchool(value: RelatedSchool | RelatedSchool[] | null | undefined): RelatedSchool | null {
  return Array.isArray(value) ? value[0] ?? null : value ?? null;
}
export async function getExperiences(): Promise<Experience[]> {
  if (process.env.CTG_PREVIEW_FIXTURES === "1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    return fixtureTables.experiences.map((item) => {
      const school = relatedSchool(item.schools);
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        kind: item.experience_type ?? "",
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    });
  }
  try {
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("experiences")
      .select("experience_slug,experience_name,short_description,experience_type,schools(SchoolName,SchoolSlug,PrimaryColor,SecondaryColor,SchoolColors)")
      .order("experience_name");
    if (error) throw error;
    return (data ?? []).filter((item) => item.experience_slug).map((item) => {
      const school = relatedSchool(item.schools as unknown as RelatedSchool | RelatedSchool[] | null);
      return {
        slug: item.experience_slug,
        name: item.experience_name,
        description: item.short_description ?? "",
        kind: item.experience_type ?? "",
        school: school?.SchoolName ?? "",
        schoolSlug: school?.SchoolSlug ?? "",
        colors: {
          PrimaryColor: school?.PrimaryColor,
          SecondaryColor: school?.SecondaryColor,
          SchoolColors: school?.SchoolColors,
        },
      };
    });
  } catch (error) {
    console.error("Unable to load experiences", error);
    return [];
  }
}


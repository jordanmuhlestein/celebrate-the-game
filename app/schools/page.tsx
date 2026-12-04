import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import DirectoryIntro from "@/components/DirectoryIntro";
import pageStyles from "@/components/DirectoryPage.module.css";
import SchoolsDirectory from "./SchoolsDirectory";

export const dynamic = "force-dynamic";

export default async function SchoolsPage() {
  const supabase = getSupabase();
  const { data: schools, error } = await supabase
    .from("schools")
    .select(`
      SchoolID,
      SchoolName,
      Nickname,
      City,
      State,
      FoundingYear,
      SchoolSlug,
      PrimaryColor,
      SecondaryColor,
      SchoolColors,
      conferences (
        ConferenceAbbreviation,
        ConferenceName,
        ConferencePrimaryColor,
        ConferenceSecondaryColor
      ),
      school_aliases (
        alias,
        alias_type
      )
    `)
    .order("SchoolName");

  if (error) {
    return <main className={pageStyles.error} role="alert">Unable to load the schools directory. Please try again soon.</main>;
  }

  const schoolList = schools ?? [];
  const conferenceNames = new Set(
    schoolList.flatMap((school) => {
      // Supabase may return a many-to-one relation as an object, not an array.
      const relation = school.conferences;
      const related = Array.isArray(relation) ? relation : relation ? [relation] : [];
      return related.map((conference) => conference.ConferenceAbbreviation).filter(Boolean);
    }),
  );

  return (
    <main className={pageStyles.page}>
      <div className={pageStyles.shell}>
        <DirectoryIntro
          edition="School directory"
          titleLead="Explore the"
          titleAccent="schools."
          description="Every campus has traditions worth discovering. Start with your own team, then get to know the one across the field."
          primaryCount={schoolList.length}
          primaryLabel="Schools to discover"
          secondaryCount={conferenceNames.size}
          secondaryLabel="Conferences represented"
          alternateHref="/conferences"
          alternateLabel="Browse by conference"
        />
        <SchoolsDirectory schools={schoolList} />
        <p className={pageStyles.feedback}>
          Know a story or detail we should improve?{" "}
          <Link href="/feedback?page=/schools">Suggest a correction or addition</Link>
        </p>
      </div>
    </main>
  );
}

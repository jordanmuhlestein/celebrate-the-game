import { directoryMemberships } from "@/lib/conferences/sportMemberships";
import { expansionDirectorySchool, getExpansionSchools } from "@/lib/division-i/catalog";
import { getAdditionalBasketballSchool } from "@/lib/basketball/additional-schools";
import { basketballPreviewEnabled, hasBasketballCoverage } from "@/lib/basketball/pilot";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import DirectoryIntro from "@/components/DirectoryIntro";
import pageStyles from "@/components/DirectoryPage.module.css";
import footballClassifications from "@/lib/footballClassifications.json";
import type { FootballClassification } from "@/lib/schoolDirectory";
import SchoolsDirectory from "./SchoolsDirectory";

export const dynamic = "force-dynamic";

export default async function SchoolsPage({ searchParams }: { searchParams: Promise<{ sport?: string }> }) {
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

  const basketball = basketballPreviewEnabled() && (await searchParams).sport === "basketball";
  const gonzaga = getAdditionalBasketballSchool("gonzaga");
  const directory = schools ?? [];
  const withAdditional = gonzaga && !directory.some((school) => school.SchoolSlug === gonzaga.SchoolSlug)
    ? [...directory, gonzaga].sort((a, b) => a.SchoolName.localeCompare(b.SchoolName))
    : directory;
  const classificationBySlug: Readonly<Partial<Record<string, FootballClassification>>> = footballClassifications as Record<
    keyof typeof footballClassifications, FootballClassification
  >;
  const existing = withAdditional
    .filter((school) => !basketball || hasBasketballCoverage(school.SchoolSlug))
    .map((school) => ({ ...school, footballClassification: classificationBySlug[school.SchoolSlug] }));
  const existingSlugs = new Set(existing.map((school) => school.SchoolSlug));
  const additions = getExpansionSchools()
    .filter((school) => !basketball || hasBasketballCoverage(school.slug))
    .filter((school) => !existingSlugs.has(school.slug))
    .map(expansionDirectorySchool);
  const schoolList = [...existing, ...additions].map(school => directoryMemberships(school, basketball)).sort((a, b) => a.SchoolName.localeCompare(b.SchoolName));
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
          titleLead={basketball ? "Explore" : "Explore the"}
          titleAccent={basketball ? "basketball schools." : "schools."}
          description="Every campus has traditions worth discovering. Start with your own team, then get to know the one across the field."
          primaryCount={schoolList.length}
          primaryLabel="Schools to discover"
          secondaryCount={conferenceNames.size}
          secondaryLabel="Conferences represented"
          alternateHref="/conferences"
          alternateLabel="Browse by conference"
        />
        {basketball && <p><Link href="/schools">See all schools →</Link></p>}
        <SchoolsDirectory schools={schoolList} />
        <p className={pageStyles.feedback}>
          Know a story or detail we should improve?{" "}
          <Link href="/feedback?page=/schools">Suggest a correction or addition</Link>
        </p>
      </div>
    </main>
  );
}

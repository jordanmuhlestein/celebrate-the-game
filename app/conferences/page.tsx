import { divisionIFieldGuideSlugs, getDivisionIFieldGuide } from "@/lib/conferences/divisionIFieldGuides";
import { getAdditionalBasketballSchool } from "@/lib/basketball/additional-schools";
import { getExpansionConferences } from "@/lib/division-i/catalog";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import DirectoryIntro from "@/components/DirectoryIntro";
import pageStyles from "@/components/DirectoryPage.module.css";
import ConferencesDirectory from "./ConferencesDirectory";

export const dynamic = "force-dynamic";

export default async function ConferencesPage() {
  const supabase = getSupabase();
  const { data: conferences, error } = await supabase
    .from("conferences")
    .select("ConferenceID, ConferenceName, ConferenceAbbreviation, ConferenceSlug, ConferencePrimaryColor, ConferenceSecondaryColor, FoundedYear, ConferenceDescription")
    .order("ConferenceName");

  const { data: schools } = await supabase
    .from("schools")
    .select("ConferenceID, SchoolSlug");

  if (error) {
    return <main className={pageStyles.error} role="alert">Unable to load the conferences directory. Please try again soon.</main>;
  }

  const schoolCounts = (schools ?? []).reduce<Record<number, number>>((counts, school) => {
    if (school.ConferenceID != null) {
      counts[school.ConferenceID] = (counts[school.ConferenceID] ?? 0) + 1;
    }
    return counts;
  }, {});

  const schoolSlugs = new Set((schools ?? []).map((school) => school.SchoolSlug));
  const gonzaga = getAdditionalBasketballSchool("gonzaga");
  if (gonzaga) schoolSlugs.add(gonzaga.SchoolSlug);
  const conferenceList = [...(conferences ?? [])];
  let nextId = -100000;
  for (const [ConferenceSlug, group] of getExpansionConferences()) {
    for (const school of group.schools) schoolSlugs.add(school.slug);
    const existing = conferenceList.find((conference) => conference.ConferenceSlug === ConferenceSlug);
    if (existing) {
      schoolCounts[existing.ConferenceID] = (schoolCounts[existing.ConferenceID] ?? 0) + group.schools.length;
    } else {
      const ConferenceID = nextId--;
      conferenceList.push({
        ConferenceID, ConferenceSlug, ConferenceName: group.name, ConferenceAbbreviation: group.name,
        ConferencePrimaryColor: null, ConferenceSecondaryColor: null, FoundedYear: null, ConferenceDescription: null,
      });
      schoolCounts[ConferenceID] = group.schools.length || group.footballAffiliates.length;
    }
  }

  for (const slug of divisionIFieldGuideSlugs) {
    if (conferenceList.some((conference) => conference.ConferenceSlug === slug)) continue;
    const guide = getDivisionIFieldGuide(slug);
    if (!guide) continue;
    conferenceList.push({
      ConferenceID: nextId--, ConferenceSlug: slug, ConferenceName: guide.name,
      ConferenceAbbreviation: guide.shortName, ConferencePrimaryColor: null,
      ConferenceSecondaryColor: null, FoundedYear: null, ConferenceDescription: null,
    });
  }

  return (
    <main className={pageStyles.page}>
      <div className={pageStyles.shell}>
        <DirectoryIntro
          edition="Conference directory"
          titleLead="Explore the"
          titleAccent="conferences."
          description="The leagues bring schools together. Explore their histories and the campuses, communities, and traditions that make each one distinct."
          primaryCount={conferenceList.length}
          primaryLabel="Leagues and categories"
          secondaryCount={schoolSlugs.size}
          secondaryLabel="Schools in our guide"
          alternateHref="/schools"
          alternateLabel="Browse every school"
        />
        <ConferencesDirectory conferences={conferenceList} schoolCounts={schoolCounts} />
        <p className={pageStyles.feedback}><Link href="/conferences/history">Explore the historical conference library — including leagues that no longer exist →</Link></p>
        <p className={pageStyles.feedback}>
          Spot a conference detail that needs an update?{" "}
          <Link href="/feedback?page=/conferences">Suggest a correction or addition</Link>
        </p>
      </div>
    </main>
  );
}

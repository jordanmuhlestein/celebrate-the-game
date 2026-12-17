import { getExpansionConferences, getExpansionSchools, expansionDirectorySchool } from "@/lib/division-i/catalog";
import pageStyles from "@/components/DirectoryPage.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchoolCardTheme } from "@/lib/schoolCardTheme";
import ConferencePilotPage from "./ConferencePilotPage";
import { getDivisionIFieldGuide } from "@/lib/conferences/divisionIFieldGuides";
import { getConferencePilot } from "@/lib/conferences/pilotMemberships";

export default async function ConferencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
const { slug } = await params;

const fieldGuide = getDivisionIFieldGuide(slug);
if (fieldGuide) {
  return <ConferencePilotPage conference={fieldGuide} compact />;
}

const expansion = getExpansionConferences().get(slug);
const pilot = getConferencePilot(slug);
if (pilot) {
  const bySlug = new Map(getExpansionSchools().map((school) => [school.slug, school]));
  const previewLinks: Record<string, string> = {
    "https://www.wichita.edu/": "wichita-state",
    "https://calbaptist.edu/": "california-baptist-university",
    "https://www.calpoly.edu/": "california-polytechnic-state-university",
    "https://www.ucr.edu/": "university-of-california-riverside",
    "https://ucsd.edu/": "university-of-california-san-diego",
    "https://www.suu.edu/": "southern-utah-university",
    "https://www.unco.edu/": "university-of-northern-colorado",
    "https://www.sdstate.edu/": "south-dakota-state-university",
    "https://www.gcu.edu/": "grand-canyon",
    "https://www.ucdavis.edu/": "uc-davis",
    "https://utahtech.edu/": "utah-tech-university",
  };
  const linkMembers = (members: typeof pilot.fullMembers) => members.map((member) => {
    const school = bySlug.get(previewLinks[member.href]);
    return school ? { ...member, href: `/schools/${school.slug}` } : member;
  });
  return <ConferencePilotPage conference={{ ...pilot, fullMembers: linkMembers(pilot.fullMembers), affiliates: linkMembers(pilot.affiliates) }} />;
}

const { getSupabase } = await import("@/lib/supabase");
const supabase = getSupabase();
const { data } = await supabase
  .from("conferences")
  .select("*")
  .eq("ConferenceSlug", slug)
  .single();

if (!data) {
  if (!expansion) notFound();
  const affiliates = expansion.footballAffiliates;
  return (
    <main className={pageStyles.page}>
      <div className={pageStyles.shell}>
        <p><Link href="/conferences">All Division I conferences</Link></p>
        <h1 className="mt-5 font-serif text-4xl font-bold">{expansion.name}</h1>
        {expansion.schools.length > 0 && <>
          <h2 className="mt-6 font-serif text-2xl font-bold">Member schools</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {expansion.schools.map((school) => <li key={school.id}><Link href={`/schools/${school.slug}`}>{school.name}</Link></li>)}
          </ul>
        </>}
        {affiliates.length > 0 && <>
          <h2 className="mt-6 font-serif text-2xl font-bold">Football affiliates</h2>
          <ul className="mt-3 list-disc pl-5">
            {affiliates.map((school) => <li key={school.id}><Link href={`/schools/${school.slug}`}>{school.name}</Link></li>)}
          </ul>
        </>}
      </div>
    </main>
  );
}

  const { data: schools } = await supabase
    .from("schools")
    .select(`
  SchoolID,
  SchoolName,
  SchoolSlug,
  Nickname,
  PrimaryColor,
  SecondaryColor,
  SchoolColors
`)
    .eq("ConferenceID", data.ConferenceID)
    .order("SchoolName");

  const existingSlugs = new Set((schools ?? []).map((school) => school.SchoolSlug));
  const members = [...(schools ?? []), ...(expansion?.schools ?? [])
    .filter((school) => !existingSlugs.has(school.slug)).map(expansionDirectorySchool)];
  return (
    <main style={{ padding: "20px" }}>
      <p>
        <Link href="/conferences">
          ← Back to Conferences Directory
        </Link>
      </p>

      <div
  style={{
    backgroundColor: data.ConferencePrimaryColor,
    color: data.ConferenceSecondaryColor,
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    marginBottom: "20px",
  }}
>
  <div
    style={{
      fontSize: "3rem",
      fontWeight: "bold",
    }}
  >
    {data.ConferenceAbbreviation}
  </div>

  <div
    style={{
      fontSize: "1.3rem",
      marginTop: "8px",
    }}
  >
    {data.ConferenceName}
  </div>
</div>

      <p
  style={{
    fontSize: "1.25rem",
    fontWeight: "bold",
  }}
>
  {members.length} Member Schools
</p>

      

      <p>
        <strong>Founded:</strong>{" "}
        {data.FoundedYear}
      </p>

      <h2>About the Conference</h2>

      <p>{data.ConferenceDescription}</p>

      <p>
        <strong>Website:</strong>{" "}
        <a
          href={data.Website}
          target="_blank"
          rel="noopener noreferrer"
        >
          {data.Website}
        </a>
      </p>

      <h2>
  Member Schools ({members.length})
</h2>

<div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "16px",
    marginTop: "20px",
  }}
>
  {members.map((school) => (
    <Link
      key={school.SchoolID}
      href={`/schools/${school.SchoolSlug}`}
      style={{
        textDecoration: "none",
      }}
    >
      <div
        style={{
          ...getSchoolCardTheme(school.SchoolSlug, school),
          borderRadius: "12px",
          padding: "16px",
          textAlign: "center",
          fontWeight: "bold",
          minHeight: "90px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div>{school.SchoolName}</div>

        {school.Nickname && (
          <div
            style={{
              fontSize: ".85rem",
              marginTop: "6px",
              opacity: 0.9,
            }}
          >
            {school.Nickname}
          </div>
        )}
      </div>
    </Link>
  ))}
  
</div>
{expansion && expansion.footballAffiliates.length > 0 && <>
  <h2>Football affiliates</h2>
  <ul>
    {expansion.footballAffiliates.map((school) => <li key={school.id}><Link href={`/schools/${school.slug}`}>{school.name}</Link></li>)}
  </ul>
</>}
<Link
  href={`/feedback?page=${encodeURIComponent(
    `/conferences/${slug}`
  )}`}
>
  Suggest a correction or improvement
</Link>
    </main>
  );
}

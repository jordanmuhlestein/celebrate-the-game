import Link from "next/link";
import type { getExpansionSchools } from "@/lib/division-i/catalog";
import styles from "@/components/DirectoryPage.module.css";

export default function ExpansionSchoolProfile({ school }: { school: ReturnType<typeof getExpansionSchools>[number] }) {
  const { profile } = school;
  const footballConference = profile?.footballConference;
  const facts = profile ? [
    ["Location", [profile.city, profile.state].join(", ")],
    ["Founded", profile.foundingYear],
    ["University type", profile.universityType],
    ["Enrollment", `${profile.enrollment.toLocaleString("en-US")} (${profile.enrollmentPeriod})`],
    ["Motto", profile.motto],
  ] : [];
  const primary = profile?.colors[0]?.hex ?? "#234448";

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <p><Link href="/schools">All Division I schools</Link></p>
        <h1 className="mt-5 font-serif text-4xl font-bold">{school.name}</h1>
        {profile && <p className="mt-2 text-xl">{profile.nickname}</p>}
        <p className="mt-4"><strong>{footballConference ? "Primary conference" : "Conference"}</strong>{" "}
          <Link href={`/conferences/${school.conference}`}>{school.conferenceName}</Link>
        </p>
        {footballConference && <p><strong>Football conference</strong>{" "}
          <Link href={`/conferences/${footballConference.slug}`}>{footballConference.name}</Link>
        </p>}
        <p>{school.football === "fcs" ? "FCS football" : "No Division I football"}</p>
        {profile ? (
          <>
            <p className="mt-6 max-w-prose">{profile.intro}</p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {facts.map(([label, value]) => value && <div key={label}><dt className="font-bold">{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <h2 className="mt-8 font-serif text-2xl font-bold">Athletic colors</h2>
            <ul className="mt-3 flex flex-wrap gap-4">
              {profile.colors.map(({ name, hex, approximate }) => (
                <li key={name} className="flex items-center gap-2">
                  {hex && <span aria-hidden="true" className="inline-block h-5 w-5 rounded-sm border" style={{ backgroundColor: hex, borderColor: primary }} />}
                  {name}{hex && ` · ${hex}`}{approximate && " (approximate)"}
                </li>
              ))}
            </ul>
          </>
        ) : <p className="mt-6">Profile research in progress.</p>}
        <h2 className="mt-8 font-serif text-2xl font-bold">Sources</h2>
        <ul className="mt-3 list-disc pl-5">
          <li><a href={school.source}>NCAA member profile</a></li>
          {profile?.sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
        </ul>
      </div>
    </main>
  );
}

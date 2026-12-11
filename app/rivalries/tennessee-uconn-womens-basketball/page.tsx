import Link from "next/link";
import { notFound } from "next/navigation";
import RivalrySchoolPanels from "@/components/rivalries/RivalrySchoolPanels";
import { basketballPreviewEnabled, basketballSchools } from "@/lib/basketball/pilot";
import { tennesseeUconnRivalry as rivalry } from "@/lib/basketball/rivalry-stories";
import { getSchoolColorPresentation } from "@/lib/schoolColorPresentation";
import styles from "../[id]/page.module.css";

export default function TennesseeUconnRivalryPage() {
  if (!basketballPreviewEnabled()) notFound();
  const schools = ["tennessee", "uconn"].map((slug) => {
    const { profile } = getSchoolColorPresentation(slug, {});
    return { slug, name: basketballSchools[slug].label,
      primary: profile.first.hex ?? basketballSchools[slug].color, secondary: profile.second.hex ?? "#FFFFFF" };
  });
  return <main className={styles.page}>
    <div className={styles.breadcrumb}><Link href="/rivalries">← Explore rivalries</Link></div>
    <header className={styles.hero}>
      <h1>{rivalry.title}</h1>
      <p className={styles.deck}>{rivalry.deck}</p>
      <p className={styles.sport}>Women’s Basketball</p>
    </header>
    <RivalrySchoolPanels schools={schools} />
    <article id="basketball-women" className={styles.story}>
      {rivalry.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <nav className="flex flex-wrap gap-4" aria-label="Explore both teams">
        {schools.map((school) => <Link className="underline" key={school.slug} href={`/schools/${school.slug}#basketball-women`}>{school.name} Women’s Basketball →</Link>)}
      </nav>
    </article>
    <aside className={styles.notes}>
      <h2>Sources</h2>
      <ul>{rivalry.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul>
    </aside>
  </main>;
}

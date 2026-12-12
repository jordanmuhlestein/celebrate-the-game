import Link from "next/link";
import { readableTextOn } from "@/lib/schoolCardTheme";
import { basketballSources } from "@/lib/basketball/pilot";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

export default function PilotStory({ school, label, title, deck, body, refs, sources = basketballSources(refs ?? []), experience = false, children }: {
  school: { href: string; name: string; color: string };
  label: string;
  title: string;
  deck: string;
  body: readonly string[];
  refs?: readonly string[];
  sources?: { label: string; href: string }[];
  experience?: boolean;
  children?: React.ReactNode;
}) {
  const ink = readableTextOn(school.color);
  return <main className={styles.page}>
    {experience ? (
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={school.href}>← {school.name}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/experiences">On Campus</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
    ) : (
      <p className={styles.breadcrumb}><Link href={school.href}>← {school.name}</Link></p>
    )}
    <header className={`${styles.hero} ${styles.heroNoPhoto}`} style={{ background: school.color }}>
      <div className={styles.heroText} style={{ color: ink, textShadow: "none" }}>
        <p className={styles.heroEyebrow} style={{ color: ink }}>{label}</p>
        <h1>{title}</h1>
        <p className={styles.standfirst}>{deck}</p>
      </div>
    </header>
    <article className={styles.content}>
      <div className="max-w-[68ch] space-y-5 py-8 leading-relaxed">{body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      {children}
      <section className="mt-6 space-y-2 border-t border-current/20 pt-4" aria-labelledby="basketball-sources">
        <h2 id="basketball-sources">Sources</h2>
        <ul>{sources.map(({ label, href }) => <li key={href}><a className="underline" href={href}>{label}</a></li>)}</ul>
      </section>
    </article>
  </main>;
}

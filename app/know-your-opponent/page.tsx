import Link from "next/link";
import { kyoSchools, kyoHref, hasSwimmingGuide } from "@/lib/kyo/shared";
import { getVerifiedSchoolFacts } from "@/lib/schoolFacts/pilot";
import { GuidePicker } from "./KyoControls";
import styles from "./Kyo.module.css";
export const metadata = { title: "Know Your Opponent | Celebrate The Game", description: "Discover the stories and traditions of the school across the court, field or pool." };
export default function KyoHub() {
  return <main className={styles.page}><div className={styles.shell}>
    <header className={styles.hero}>
      <p className={styles.kicker}>Celebrate The Game</p>
      <h1>Know Your Opponent</h1>
      <p>Get to know the other side before your next game. Start with a quick introduction, then explore the full school stories.</p>
    </header>
    <GuidePicker />
    <section className={styles.panel} aria-labelledby="pilot-schools">
      <h2 id="pilot-schools">Explore opponent guides</h2>
      <ul className={styles.schoolList}>{kyoSchools.map(s => {
        const conference = getVerifiedSchoolFacts(s.slug)?.conference.name;
        return <li key={s.slug}><Link href={kyoHref(s.slug,s.slug==="arizona" ? "swim" : "all")}>
          <strong>{s.name} {s.nickname}</strong>
          <span>{s.location}</span>
          {hasSwimmingGuide(s.slug) && <span>Swimming &amp; diving</span>}
          <span className={styles.schoolCardMeta}>
            {conference && <span className={styles.schoolConference}>{conference}</span>}
            <span aria-hidden="true">→</span>
          </span>
        </Link></li>;
      })}</ul>
      <p className={styles.note}>This is the first collection of guides. More schools and sports will follow.</p>
    </section>
  </div></main>;
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kyoHref, kyoSchools, kyoSports, type KyoSport } from "@/lib/kyo/shared";
import styles from "./Kyo.module.css";

export function GuidePicker() {
  const [school, setSchool] = useState("");
  const [sport, setSport] = useState<KyoSport>("all");
  const router = useRouter();
  return <div className={styles.picker}>
    <label htmlFor="kyo-school">Who are you playing?</label>
    <select id="kyo-school" value={school} onChange={e => setSchool(e.target.value)}>
      <option value="">Choose a school</option>
      {kyoSchools.map(s => <option key={s.slug} value={s.slug}>{s.name} {s.nickname}</option>)}
    </select>
    <label htmlFor="kyo-sport">Sport</label>
    <select id="kyo-sport" value={sport} onChange={e => setSport(e.target.value as KyoSport)}>
      {kyoSports.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select>
    <button type="button" disabled={!school} onClick={() => router.push(kyoHref(school, sport))}>Discover your opponent</button>
  </div>;
}
export function GuideActions() {
  const [status, setStatus] = useState("");
  return <div className={styles.actions}>
    <button type="button" onClick={async () => {
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: location.href });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); setStatus("Link copied."); }
        else setStatus("Copy the address from your browser to share.");
      } catch { setStatus("Share the address from your browser."); }
    }}>Share guide</button>
    <button type="button" onClick={() => window.print()}>Print one-page guide</button>
    <span role="status">{status}</span>
  </div>;
}

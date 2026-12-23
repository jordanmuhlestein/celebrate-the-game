"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kyoHref, kyoSchools, sportsForSchool, readKyoSport, type KyoSport } from "@/lib/kyo/shared";
import styles from "./Kyo.module.css";

export function GuidePicker() {
  const [school, setSchool] = useState("");
  const [sport, setSport] = useState<KyoSport>("all");
  const router = useRouter();
  return <div className={styles.picker}>
    <label htmlFor="kyo-school">Who are you playing?</label>
    <select id="kyo-school" value={school} onChange={e => { const slug=e.target.value; setSchool(slug); setSport(slug==="arizona" ? "swim" : readKyoSport(sport,slug)); }}>
      <option value="">Choose a school</option>
      {kyoSchools.map(s => <option key={s.slug} value={s.slug}>{s.name} {s.nickname}</option>)}
    </select>
    <label htmlFor="kyo-sport">Sport</label>
    <select id="kyo-sport" value={sport} onChange={e => setSport(e.target.value as KyoSport)}>
      {sportsForSchool(school).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select>
    <button type="button" disabled={!school} onClick={() => router.push(kyoHref(school, sport))}>Discover your opponent</button>
  </div>;
}
export function GuideActions({ guideHref }: { guideHref: string }) {
  const [status, setStatus] = useState("");
  const [manualLink, setManualLink] = useState("");
  const guideUrl = () => new URL(guideHref, window.location.origin).href;

  async function copyLink() {
    const url = guideUrl();
    setStatus("");
    setManualLink("");
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url);
      setStatus("Guide link copied.");
    } catch {
      setManualLink(url);
      setStatus("Select and copy the guide link below.");
    }
  }

  async function shareGuide() {
    setStatus("");
    setManualLink("");
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: document.title, url: guideUrl() });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  return <div className={styles.actions}>
    <button type="button" onClick={shareGuide}>Share guide</button>
    <button type="button" onClick={copyLink}>Copy guide link</button>
    <button type="button" onClick={() => window.print()}>Print one-page guide</button>
    <span role="status">{status}</span>
    {manualLink && <div className={styles.manualLink}>
      <label htmlFor="kyo-copy-url">Guide link</label>
      <input id="kyo-copy-url" value={manualLink} readOnly onFocus={e => e.target.select()} />
    </div>}
  </div>;
}

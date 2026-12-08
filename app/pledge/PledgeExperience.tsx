"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import PledgeScoreboard from "./PledgeScoreboard";
import styles from "./PledgeExperience.module.css";

const pledge = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
] as const;

type SchoolOption = { slug: string; name: string };
export default function PledgeExperience({ schools, developmentEnabled, productionCountEnabled, productionRecordingEnabled }: { schools: SchoolOption[]; developmentEnabled: boolean; productionCountEnabled: boolean; productionRecordingEnabled: boolean }) {
  const recordingEnabled = developmentEnabled || productionRecordingEnabled;
  const [confirmed, setConfirmed] = useState(false);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const countRef = useRef<number | null>(null);
  const [pulseNonce, setPulseNonce] = useState(0);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [teamStatus, setTeamStatus] = useState("");
  const [teamSaving, setTeamSaving] = useState(false);
  const updateCount = useCallback((next: unknown, illuminate: boolean) => {
    if (typeof next !== "number" || !Number.isSafeInteger(next) || next < 0) return;
    const previous = countRef.current;
    countRef.current = next;
    setCount(next);
    if (illuminate && (previous === null || next > previous)) {
      setPulseNonce(value => value + 1);
    }
  }, []);

  useEffect(() => {
    if (!developmentEnabled && !productionCountEnabled) return;
    let active = true;
    function clearUnavailableCount() {
      if (!active) return;
      // An unavailable service must never leave a stale total labelled "live".
      countRef.current = null;
      setCount(null);
    }
    async function refresh() {
      try {
        const response = await fetch(developmentEnabled ? "/api/pledge" : "/api/pledge/count", { cache: "no-store" });
        if (!response.ok) { clearUnavailableCount(); return; }
        const data: { count?: number } = await response.json();
        if (typeof data.count !== "number" || !Number.isSafeInteger(data.count) || data.count < 0) {
          clearUnavailableCount();
          return;
        }
        if (active) updateCount(data.count, countRef.current !== null);
      } catch { clearUnavailableCount(); }
    }
    void refresh();
    const interval = window.setInterval(() => void refresh(), 45_000);
    return () => { active = false; window.clearInterval(interval); };
  }, [developmentEnabled, productionCountEnabled, updateCount]);

  // After a successful pledge, move focus to the new confirmation heading.
  // Otherwise keyboard and screen-reader users lose the button that held focus.
  useEffect(() => {
    if (confirmed) confirmationHeadingRef.current?.focus();
  }, [confirmed]);

  async function affirm() {
    if (!recordingEnabled) { setConfirmed(true); return; } // read-only design preview: no pledge recorded
    if (saving) return;
    setSaving(true); setProblem("");
    try {
      const response = await fetch("/api/pledge", { method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" } });
      const result = await response.json();
      if (!response.ok || !["recorded", "already_recorded"].includes(result.status)) throw new Error(result.error || "Please try again.");
      updateCount(result.count, result.status === "recorded");
      setConfirmed(true);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Unable to record your pledge. Please try again.");
    } finally { setSaving(false); }
  }
  async function saveTeams() {
    if (teamSaving || !recordingEnabled) return;
    setTeamSaving(true); setTeamStatus("");
    try {
      const r = await fetch("/api/pledge/teams", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slugs: selected }) });
      if (!r.ok) throw new Error("Could not save your favorite teams.");
      setTeamStatus("Your favorite teams were saved.");
    } catch (error) { setTeamStatus(error instanceof Error ? error.message : "Please try again."); }
    finally { setTeamSaving(false); }
  }
  const matches = schools.filter(s => !selected.includes(s.slug) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.slug.includes(search.toLowerCase()))).slice(0, 12);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.frame}>
          <p className={styles.brand}>Celebrate The Game</p>
          <span className={styles.rule} aria-hidden="true" />
          <h1 className={styles.heading}>The Respectful Fan Pledge</h1>
          <section className={styles.pledge} aria-label="The Respectful Fan Pledge">
            {pledge.map((sentence, index) => (
              <p key={sentence} className={index === pledge.length - 1 ? styles.closing : undefined}>
                {sentence}
              </p>
            ))}
          </section>
          {!confirmed ? (
            <>
            <div className={styles.action}>
              <button type="button" className={styles.button} onClick={() => void affirm()} disabled={saving}>
                {saving ? "Recording..." : "I Take the Pledge"}
              </button>
              <p className={styles.note}>Free. Voluntary. No name, email, or account required.</p>
              {!recordingEnabled && <p className={styles.previewNote}>Design preview only. This button does not record a pledge.</p>}
              {problem && <p role="alert" className={styles.error}>{problem}</p>}
            </div>
            <PledgeScoreboard count={count} pulseNonce={pulseNonce} preview={!developmentEnabled && !productionCountEnabled} />
            </>
          ) : (
            <section className={styles.confirmation} aria-labelledby="pledge-confirmed-heading">
              <h2 id="pledge-confirmed-heading" tabIndex={-1} ref={confirmationHeadingRef}>Welcome to the team. Every team.</h2>
              <p role="status" aria-live="polite">Thank you for celebrating the game with us.</p>
              {!recordingEnabled && <p className={styles.previewNote}>This is a preview of the confirmation experience. No pledge was recorded.</p>}
              <PledgeScoreboard count={count} pulseNonce={pulseNonce} preview={!developmentEnabled && !productionCountEnabled} />
              {schools.length > 0 && (
                <div className={styles.teams}>
                  <h3>Favorite teams <span>(optional)</span></h3>
                  <p>Every fan belongs. Choose as many as you like, up to twelve.</p>
                  <label htmlFor="pledge-team-search">Find a school</label>
                  <input id="pledge-team-search" ref={searchRef} value={search} onChange={e => setSearch(e.target.value)} placeholder="Search schools" autoComplete="off" />
                  <div className={styles.selected} role="group" aria-label="Selected favorite teams">
                    {selected.map(slug => (
                      <button type="button" key={slug} aria-label={`Remove ${schools.find(s => s.slug === slug)?.name ?? slug} from favorite teams`} onClick={() => { setSelected(v => v.filter(s => s !== slug)); setTeamStatus(""); searchRef.current?.focus(); }}>
                        {schools.find(s => s.slug === slug)?.name ?? slug} ×
                      </button>
                    ))}
                  </div>
                  {selected.length < 12 && <div className={styles.results} role="group" aria-label="Available schools">
                    {matches.map(s => <button type="button" key={s.slug} aria-label={`Add ${s.name} to favorite teams`} onClick={() => { setSelected(v => [...v, s.slug]); setSearch(""); setTeamStatus(""); searchRef.current?.focus(); }}>+ {s.name}</button>)}
                  </div>}
                  {recordingEnabled && <button type="button" className={styles.teamSave} onClick={() => void saveTeams()} disabled={teamSaving}>{teamSaving ? "Saving..." : "Save favorite teams"}</button>}
                  {!recordingEnabled && <p className={styles.previewNote}>Team choices in this preview are not saved.</p>}
                  {teamStatus && <p role="status">{teamStatus}</p>}
                </div>
              )}
              <div className={styles.links}>
                <Link href="/schools">Discover a school</Link>
                <Link href="/rivalries">Explore a rivalry</Link>
                <Link href="/experiences">Experience a tradition</Link>
              </div>
              <p><Link href="/pledge/print" target="_blank" rel="noopener noreferrer">Print or save the pledge</Link></p>
              <p><a href="/pledge/share-card" download="celebrate-the-game-pledge.png">Download a shareable pledge card</a></p>
              {!recordingEnabled && <button type="button" className={styles.reset} onClick={() => { setConfirmed(false); setSelected([]); }}>View the pledge again</button>}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

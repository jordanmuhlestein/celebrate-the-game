"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./PledgeExperience.module.css";

const pledge = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
] as const;

type SchoolOption = { slug: string; name: string };
export default function PledgeExperience({ schools, developmentEnabled }: { schools: SchoolOption[]; developmentEnabled: boolean }) {
  const [confirmed, setConfirmed] = useState(false);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [teamStatus, setTeamStatus] = useState("");
  const [teamSaving, setTeamSaving] = useState(false);
  const [privateName, setPrivateName] = useState("");
  const [nameSaving, setNameSaving] = useState(false);
  const [nameStatus, setNameStatus] = useState("");
  const [nameSaved, setNameSaved] = useState(false);
  useEffect(() => {
    if (!developmentEnabled) return;
    let active = true;
    void fetch("/api/pledge", { cache: "no-store" })
      .then(async r => { if (!r.ok) throw new Error("Counter unavailable"); return r.json(); })
      .then((result: { count?: number }) => { if (active && typeof result.count === "number") setCount(result.count); })
      .catch(() => { /* Do not show a made-up public count. */ });
    return () => { active = false; };
  }, [developmentEnabled]);

  // After a successful pledge, move focus to the new confirmation heading.
  // Otherwise keyboard and screen-reader users lose the button that held focus.
  useEffect(() => {
    if (confirmed) confirmationHeadingRef.current?.focus();
  }, [confirmed]);

  async function affirm() {
    if (!developmentEnabled) { setConfirmed(true); return; } // fixture: illustration only
    if (saving) return;
    setSaving(true); setProblem("");
    try {
      const response = await fetch("/api/pledge", { method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" } });
      const result = await response.json();
      if (!response.ok || !["recorded", "already_recorded"].includes(result.status)) throw new Error(result.error || "Please try again.");
      if (typeof result.count === "number") setCount(result.count);
      setConfirmed(true);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Unable to record your pledge. Please try again.");
    } finally { setSaving(false); }
  }
  async function saveTeams() {
    if (teamSaving || !developmentEnabled) return;
    setTeamSaving(true); setTeamStatus("");
    try {
      const r = await fetch("/api/pledge/teams", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slugs: selected }) });
      if (!r.ok) throw new Error("Could not save your favorite teams.");
      setTeamStatus("Your favorite teams were saved.");
    } catch (error) { setTeamStatus(error instanceof Error ? error.message : "Please try again."); }
    finally { setTeamSaving(false); }
  }
  async function savePrivateName(name: string) {
    if (!developmentEnabled || nameSaving) return;
    setNameStatus("");
    setNameSaving(true);
    try {
      const response = await fetch("/api/pledge/name", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName: name }),
      });
      const result = await response.json();
      if (!response.ok || result.saved !== true) {
        throw new Error("We couldn't save your name. Please try again.");
      }
      const hasName = result.hasName === true;
      setNameSaved(hasName);
      if (!hasName) setPrivateName("");
      setNameStatus(hasName
        ? "Your name is saved privately for the Celebrate The Game founder. Thank you!"
        : "Your name has been removed. Your pledge still counts.");
    } catch {
      setNameStatus("We couldn't update your name right now. Please try again.");
    } finally {
      setNameSaving(false);
    }
  }

  const matches = schools.filter(s => !selected.includes(s.slug) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.slug.includes(search.toLowerCase()))).slice(0, 12);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.frame}>
          <p className={styles.brand}>Celebrate The Game</p>
          <span className={styles.rule} aria-hidden="true" />
          <h1 className={styles.heading}>Take the Celebrate The Game Pledge</h1>
          <section className={styles.pledge} aria-label="The Respectful Fan Pledge">
            {pledge.map((sentence, index) => (
              <p key={sentence} className={index === pledge.length - 1 ? styles.closing : undefined}>
                {sentence}
              </p>
            ))}
          </section>
          {!confirmed ? (
            <div className={styles.action}>
              <button type="button" className={styles.button} onClick={() => void affirm()} disabled={saving}>
                {saving ? "Recording..." : "I Take the Pledge"}
              </button>
              <p className={styles.note}>Free. Voluntary. No account required.</p>
              {!developmentEnabled && <p className={styles.previewNote}>Design preview only. This button does not record a pledge.</p>}
              {problem && <p role="alert" className={styles.error}>{problem}</p>}
            </div>
          ) : (
            <section className={styles.confirmation} aria-labelledby="pledge-confirmed-heading">
              <h2 id="pledge-confirmed-heading" tabIndex={-1} ref={confirmationHeadingRef}>Welcome to the team. Every team.</h2>
              <p role="status" aria-live="polite">Thank you for celebrating the game with us.</p>
              {!developmentEnabled && <p className={styles.previewNote}>This is a preview of the confirmation experience. No pledge was recorded.</p>}
              <div className={styles.privateName}>
                <h3>Want to share your name? <span>(optional)</span></h3>
                <p id="pledge-name-help">You can take the pledge anonymously. If you choose to add your name, only the Celebrate The Game founder will see it. Your name will not appear publicly, and no email address is needed.</p>
                <label htmlFor="pledge-private-name">Your name</label>
                <input
                  id="pledge-private-name"
                  type="text"
                  value={privateName}
                  onChange={e => { setPrivateName(e.target.value); setNameStatus(""); }}
                  maxLength={80}
                  autoComplete="name"
                  aria-describedby="pledge-name-help"
                  placeholder="Leave blank to stay anonymous"
                />
                {developmentEnabled ? (
                  <div className={styles.privateNameActions}>
                    <button type="button" onClick={() => void savePrivateName(privateName)} disabled={nameSaving || privateName.trim().length === 0}>
                      {nameSaving ? "Saving..." : "Save my name privately"}
                    </button>
                    {nameSaved && (
                      <button type="button" className={styles.privateNameRemove} onClick={() => void savePrivateName("")} disabled={nameSaving}>
                        Remove my name
                      </button>
                    )}
                  </div>
                ) : <p className={styles.previewNote}>Preview only. Names are not stored.</p>}
                {nameStatus && <p role="status" aria-live="polite">{nameStatus}</p>}
              </div>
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
                  {developmentEnabled && <button type="button" className={styles.teamSave} onClick={() => void saveTeams()} disabled={teamSaving}>{teamSaving ? "Saving..." : "Save favorite teams"}</button>}
                  {!developmentEnabled && <p className={styles.previewNote}>Team choices in this preview are not saved.</p>}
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
              {!developmentEnabled && <button type="button" className={styles.reset} onClick={() => { setConfirmed(false); setSelected([]); }}>View the pledge again</button>}
            </section>
          )}
          {count !== null && <p className={styles.counter}>{count.toLocaleString()} online pledges recorded (development testing)</p>}
        </div>
      </div>
    </main>
  );
}

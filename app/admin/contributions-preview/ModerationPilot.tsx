"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { pilotSubmissions, type PilotSubmission, type SubmissionStatus } from "@/lib/contributions/pilotData";
import styles from "@/app/contribute/ContributorPilot.module.css";

const choices = ["All", "Ready for review", "Needs review", "Needs information"] as const;
type Filter = (typeof choices)[number];

export default function ModerationPilot() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [localStates, setLocalStates] = useState<Record<string, SubmissionStatus | "Approved for editorial draft" | "Declined" | "Clarification requested">>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const submissions = useMemo(() => pilotSubmissions.filter((item) => {
    const state = localStates[item.id] || item.status;
    return filter === "All" || state === filter;
  }), [filter, localStates]);
  const selected = pilotSubmissions.find((item) => item.id === selectedId);

  function decide(id: string, state: "Approved for editorial draft" | "Declined" | "Clarification requested") {
    setLocalStates((previous) => ({ ...previous, [id]: state }));
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.eyebrow}>CTG · PRIVATE WORKFLOW CONCEPT</span>
        <h1>Contributor <em>Review</em></h1>
        <p>A quiet, focused weekly workspace for reviewing the best stories our community shares.</p>
        <p className={styles.motto}>Protect editorial quality. Protect the founder's time.</p>
      </header>
      <div className={styles.previewNotice} role="status">
        <strong>Synthetic preview — not a secure editor login.</strong> The three entries below are fictional. Decisions are only held in this browser session and are never published or stored. This route returns 404 outside read-only fixture mode.
      </div>

      <div className={styles.stats}>
        <div><strong>3</strong><span>Sample contributions</span></div>
        <div><strong>{Object.values(localStates).filter((s) => s === "Approved for editorial draft").length}</strong><span>Marked for draft</span></div>
        <div><strong>{Object.values(localStates).filter((s) => s === "Clarification requested").length}</strong><span>Clarifications</span></div>
      </div>

      <section className={styles.panel}>
        <div className={styles.sectionTitle}><span className={styles.step}>01</span><div><h2>Weekly editorial digest</h2><p>Examples of the summary a future research assistant could prepare.</p></div></div>
        <p>There is one potential correction with a source, a photo group needing a rights check, and a firsthand tradition that needs corroboration. None is ready for automatic publication.</p>
        <div className={styles.hint}>The actual dashboard will show research evidence, license history, public status changes and audit records. AI only proposes; the founder decides.</div>
      </section>

      <section className={styles.panel}>
        <div className={styles.sectionTitle}><span className={styles.step}>02</span><div><h2>Review queue</h2><p>Organized by editorial readiness, not by raw submission volume.</p></div></div>
        <div className={styles.filters} role="group" aria-label="Filter sample submissions">
          {choices.map((option) => <button key={option} type="button" className={styles.filter} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
        </div>
        <div className={styles.queue}>
          {submissions.length === 0 && <p>No sample items in this view.</p>}
          {submissions.map((item) => (
            <button className={styles.queueItem} type="button" key={item.id} aria-expanded={selectedId === item.id} onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}>
              <span><strong>{item.title}</strong><small>{item.school} · {item.kind === "story" ? "Story / tradition" : item.kind === "photo" ? "Photograph" : "Correction"}</small></span>
              <span className={styles.status}>{localStates[item.id] || item.status}</span>
            </button>
          ))}
        </div>
        {selected && (
          <article className={styles.reviewDetail}>
            <div className={styles.sectionTitle}><span className={styles.step}>03</span><div><h2>{selected.title}</h2><p>{selected.id} · Simulated item</p></div></div>
            <p>{selected.detail}</p>
            <p><strong>Evidence:</strong> {selected.source}</p>
            {selected.kind === "photo" && <p><strong>Permission review:</strong> {selected.rights}. Photo licensing must be verified before publication.</p>}
            <label className={styles.field}>Private editorial notes (not saved)
              <textarea rows={3} maxLength={1000} value={notes[selected.id] || ""} onChange={(event) => setNotes((old) => ({...old, [selected.id]: event.target.value}))} placeholder="Source concerns, follow-up questions, rights checks..." />
            </label>
            <div className={styles.actions}>
              <button type="button" className={styles.primaryButton} onClick={() => decide(selected.id, "Approved for editorial draft")}>Mark for editorial draft</button>
              <button type="button" className={styles.secondaryButton} onClick={() => decide(selected.id, "Clarification requested")}>Needs information</button>
              <button type="button" className={styles.secondaryButton} onClick={() => decide(selected.id, "Declined")}>Decline</button>
              <button type="button" className={styles.secondaryButton} onClick={() => setLocalStates((old) => { const next={...old}; delete next[selected.id]; return next; })}>Undo</button>
            </div>
            <p className={styles.hint}>“Mark for editorial draft” does not approve or publish content. A separate licensed, reviewed publishing step is required in the live system.</p>
          </article>
        )}
      </section>
      <div className={styles.footerLink}><Link href="/contribute">← View the contributor-side prototype</Link></div>
    </main>
  );
}

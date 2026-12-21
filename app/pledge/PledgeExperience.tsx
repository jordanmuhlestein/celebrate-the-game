"use client";

import Link from "next/link";
import Image from "next/image";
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
  const [receiptState, setReceiptState] = useState<"checking" | "ready" | "pledged" | "error">(
    productionRecordingEnabled ? "checking" : "ready",
  );
  const [statusRetry, setStatusRetry] = useState(0);
  const pledgeSubmitRef = useRef(false);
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
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawMessage, setWithdrawMessage] = useState("");
  const withdrawStatusRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (withdrawMessage) withdrawStatusRef.current?.focus(); }, [withdrawMessage]);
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

  // A secure, server-side receipt check prevents a returning fan from seeing
  // a second enabled "Take the Pledge" button after a browser refresh.
  useEffect(() => {
    if (!productionRecordingEnabled) return;
    let active = true;
    async function checkReceipt() {
      try {
        const response = await fetch("/api/pledge/status", { cache: "no-store" });
        if (!response.ok) throw new Error("Status unavailable");
        const result: { pledged?: unknown } = await response.json();
        if (typeof result.pledged !== "boolean") throw new Error("Invalid status");
        if (active) setReceiptState(result.pledged ? "pledged" : "ready");
      } catch {
        if (active) setReceiptState("error");
      }
    }
    void checkReceipt();
    return () => { active = false; };
  }, [productionRecordingEnabled, statusRetry]);

  // After a successful pledge, move focus to the new confirmation heading.
  // Otherwise keyboard and screen-reader users lose the button that held focus.
  useEffect(() => {
    if (confirmed) confirmationHeadingRef.current?.focus();
  }, [confirmed]);

  async function affirm() {
    if (!recordingEnabled) { setConfirmed(true); return; } // read-only design preview: no pledge recorded
    if (saving || pledgeSubmitRef.current ||
        (productionRecordingEnabled && receiptState !== "ready")) return;
    // A ref closes the gap before React commits disabled={saving}.
    pledgeSubmitRef.current = true;
    setSaving(true); setProblem("");
    try {
      const submit = async () => {
        if (productionRecordingEnabled) {
          // Recheck *inside* a same-origin Web Lock. Two open tabs that start
          // without a receipt must not both create one during first signup.
          const check = await fetch("/api/pledge/status", { cache: "no-store" });
          if (!check.ok) throw new Error("We couldn't verify your pledge yet. Please try again.");
          const current: { pledged?: unknown } = await check.json();
          if (typeof current.pledged !== "boolean") throw new Error("Unable to verify pledge status");
          if (current.pledged) {
            setReceiptState("pledged");
            return;
          }
        }
        const response = await fetch("/api/pledge", {
          method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" },
        });
        const result = await response.json();
        if (!response.ok || !["recorded", "already_recorded"].includes(result.status)) {
          throw new Error(result.error || "Please try again.");
        }
        updateCount(result.count, result.status === "recorded");
        setReceiptState("pledged");
        setConfirmed(true);
      };
      // Progressive enhancement. The secure browser Web Locks API serializes
      // first-time submissions across tabs, without persistent fingerprints.
      // On older browsers, the receipt's SQL uniqueness still prevents retries.
      if (productionRecordingEnabled && navigator.locks) {
        await navigator.locks.request("ctg-pledge-submit", { mode: "exclusive" }, submit);
      } else {
        await submit();
      }
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Unable to record your pledge. Please try again.");
    } finally { pledgeSubmitRef.current = false; setSaving(false); }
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
  async function withdrawPledge() {
    if (!productionRecordingEnabled || withdrawing) return;
    setWithdrawing(true);
    setWithdrawMessage("");
    try {
      const response = await fetch("/api/pledge/withdraw", {
        method: "POST", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (response.status === 401) {
        setWithdrawMessage("No pledge receipt was found in this browser. Nothing was changed.");
        return;
      }
      const result: { withdrawn?: boolean; count?: number; error?: string } = await response.json();
      if (!response.ok || typeof result.withdrawn !== "boolean" ||
          typeof result.count !== "number" || !Number.isSafeInteger(result.count) || result.count < 0) {
        throw new Error(result.error || "We couldn't withdraw the pledge. Please try again.");
      }
      updateCount(result.count, false);
      setConfirmed(false);
      setReceiptState("ready");
      setSelected([]);
      setTeamStatus("");
      setWithdrawOpen(false);
      setWithdrawMessage(result.withdrawn
        ? "Your pledge has been withdrawn, and its optional favorite teams were removed. You're always welcome here."
        : "No active pledge was found for this browser receipt. The old receipt was cleared.");
    } catch (error) {
      setWithdrawMessage(error instanceof Error ? error.message : "Unable to withdraw. Please try again.");
    } finally {
      setWithdrawing(false);
    }
  }
  const matches = schools.filter(s => !selected.includes(s.slug) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.slug.includes(search.toLowerCase()))).slice(0, 12);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.frame}>
          <div className={styles.emblem}>
            <Image
              src="/brand/ctg-pledge-badge.png"
              alt="I Will Celebrate The Game — CTG pennant pledge badge"
              width={622}
              height={620}
              sizes="(max-width: 480px) 152px, 196px"
              className={styles.badge}
              preload
            />
          </div>
          <p className={styles.brand}>Celebrate The Game</p>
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
              <button type="button" className={styles.button} onClick={() => void affirm()}
                disabled={saving || (productionRecordingEnabled && receiptState !== "ready")}>
                {saving ? "Recording..."
                  : productionRecordingEnabled && receiptState === "checking" ? "Checking your pledge..."
                  : productionRecordingEnabled && receiptState === "pledged" ? "Already counted in this browser"
                  : productionRecordingEnabled && receiptState === "error" ? "Pledge check unavailable"
                  : "I Take the Pledge"}
              </button>
              {productionRecordingEnabled && receiptState === "pledged" && (
                <p role="status" className={styles.note}>
                  Your pledge is already counted. Returning to this page will not add another.
                  {" "}<Link href="/pledge/print">Print or save your pledge</Link>
                </p>
              )}
              {productionRecordingEnabled && receiptState === "error" && (
                <p role="alert" className={styles.note}>
                  We could not check this browser&apos;s pledge. No new pledge can be recorded until the check works.
                  {" "}<button type="button" className={styles.reset} onClick={() => {
                    setReceiptState("checking");
                    setStatusRetry(value => value + 1);
                  }}>Try checking again</button>
                </p>
              )}
              <p className={styles.note}>Free. Voluntary. No name, email, or account required.</p>
              {productionRecordingEnabled && (
                <details className={styles.receiptDetails}>
                  <summary>How pledges are counted</summary>
                  <p>One active pledge is counted for each secure browser receipt, not each verified person. Your anonymous pledge stays counted until you withdraw it. This browser can recognize and withdraw it while its receipt remains (up to 180 days). If that receipt is lost, we cannot identify your record.</p>
                </details>
              )}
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
          {productionRecordingEnabled && (
            <section className={styles.withdrawSection} aria-label="Manage a pledge recorded in this browser">
              <button type="button" className={styles.withdrawLink}
                onClick={() => { setWithdrawOpen(value => !value); setWithdrawMessage(""); }}
                aria-expanded={withdrawOpen}>
                Withdraw a pledge recorded in this browser
              </button>
              {withdrawOpen && (
                <div className={styles.withdrawDetails}>
                  <p>If you took the pledge here, you can remove that record and its favorite teams. No name or email is needed. This only works while this browser still has the original receipt.</p>
                  <button type="button" className={styles.withdrawConfirm}
                    onClick={() => void withdrawPledge()} disabled={withdrawing}>
                    {withdrawing ? "Withdrawing..." : "Yes, withdraw this pledge"}
                  </button>
                  <button type="button" className={styles.withdrawCancel}
                    onClick={() => setWithdrawOpen(false)} disabled={withdrawing}>Cancel</button>
                </div>
              )}
              {withdrawMessage && <p role="status" tabIndex={-1} ref={withdrawStatusRef} className={styles.withdrawStatus}>{withdrawMessage}</p>}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

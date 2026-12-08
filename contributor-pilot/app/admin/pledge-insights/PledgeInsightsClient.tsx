"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import styles from "./pledge-insights.module.css";

type PledgeReport = {
  source: "fictional-preview";
  notice: string;
  asOf: string;
  timezone: "UTC";
  total: number;
  last7Days: number;
  last30Days: number;
  privateNamesCount: number;
  representedSchools: number;
  pledgesWithFavoriteSchools: number;
  daily: { date: string; count: number }[];
  topSchools: { slug: string; count: number }[];
  namedParticipants: { name: string; pledgedAt: string }[];
};
type View = "overview" | "names";

function aggregatedCsv(report: PledgeReport): string {
  const rows = [
    ["type", "label", "count"],
    ["summary", "total", String(report.total)],
    ["summary", "last_7_days", String(report.last7Days)],
    ["summary", "last_30_days", String(report.last30Days)],
    ["summary", "schools_represented", String(report.representedSchools)],
    ["summary", "pledges_with_favorites", String(report.pledgesWithFavoriteSchools)],
    ...report.daily.map(x => ["daily", x.date, String(x.count)]),
    ...report.topSchools.map(x => ["school", x.slug, String(x.count)]),
  ];
  return rows.map(row => row.map(v => '"' + v.replace(/"/g, '""') + '"').join(",")).join("\r\n") + "\r\n";
}

export default function PledgeInsightsClient() {
  const [token, setToken] = useState("");
  const [report, setReport] = useState<PledgeReport | null>(null);
  const [view, setView] = useState<View>("overview");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const url = process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY;
  const client = useMemo(() => url && key
    ? createClient(url, key, { auth: { detectSessionInUrl: true, flowType: "pkce" } })
    : null, [url, key]);

  useEffect(() => {
    if (!client) return;
    let active = true;
    void client.auth.getSession().then(({ data }) => {
      if (active) setToken(data.session?.access_token || "");
    });
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      if (active) setToken(session?.access_token || "");
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, [client]);

  const loadReport = useCallback(async (jwt: string, signal?: AbortSignal) => {
    if (!jwt) return;
    setLoading(true); setError(""); setReport(null);
    try {
      const response = await fetch("/api/editor/pledge-insights", {
        headers: { Authorization: `Bearer ${jwt}` },
        cache: "no-store", signal,
      });
      const data: PledgeReport & { error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || "Pledge Insights is unavailable.");
      if (data.source !== "fictional-preview") throw new Error("Unexpected report source.");
      if (!signal?.aborted) setReport(data);
    } catch (cause) {
      if (!signal?.aborted) setError(cause instanceof Error ? cause.message : "Unable to load Pledge Insights.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    queueMicrotask(() => { void loadReport(token, controller.signal); });
    return () => controller.abort();
  }, [token, loadReport]);

  async function signIn() {
    if (!client) return;
    setError("");
    const { error: problem } = await client.auth.signInWithOAuth({
      provider: "google",
      // Reuse the existing explicitly allowlisted founder editor redirect.
      options: { redirectTo: window.location.origin + "/admin" },
    });
    if (problem) setError(problem.message);
  }
  function downloadCsv() {
    if (!report || report.source !== "fictional-preview") return;
    // This export intentionally excludes signer names and identifiers.
    const file = new Blob([aggregatedCsv(report)], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    const href = URL.createObjectURL(file);
    link.href = href; link.download = "ctg-pledge-insights-FICTIONAL-PREVIEW.csv";
    document.body.appendChild(link); link.click(); link.remove();
    URL.revokeObjectURL(href);
  }
  const maximum = Math.max(1, ...(report?.daily.map(x => x.count) ?? []));
  return <main className={styles.page}>
    <div className={styles.masthead}>
      <div><div className={styles.eyebrow}>CELEBRATE THE GAME · FOUNDER ONLY</div>
        <h1>Pledge <em>Insights</em></h1>
        <p>How our community is choosing to celebrate the game, one commitment at a time.</p>
      </div>
      <Link href="/admin" className={styles.backLink}>Editorial review</Link>
    </div>
    <div className={styles.banner} role="status">
      <strong>PREVIEW ONLY · NO LIVE PLEDGE DATA</strong>
      <p>This editor feature is under review. No names, pledges or favorite schools from the real site are loaded.</p>
    </div>
    {!client && <section className={styles.panel}><h2>Founder sign-in unavailable</h2>
      <p>The existing protected editorial authentication is not configured in this environment.</p></section>}
    {client && !token && <section className={styles.panel}><h2>Founder sign-in required</h2>
      <p>Sign in with the approved Google account. Every data request is checked by the editor server.</p>
      <button className={styles.primary} onClick={() => void signIn()}>Continue with Google</button>
    </section>}
    {token && <div className={styles.toolbar}>
      <div className={styles.tabs} role="group" aria-label="Pledge Insights sections">
        <button type="button" onClick={() => setView("overview")} aria-pressed={view === "overview"}>Overview</button>
        <button type="button" onClick={() => setView("names")} aria-pressed={view === "names"}>Private names</button>
      </div>
      <button type="button" className={styles.secondary} onClick={() => void loadReport(token)} disabled={loading}>Refresh</button>
    </div>}
    {loading && <p role="status" className={styles.note}>Loading your private preview…</p>}
    {error && <p role="alert" className={styles.error}>{error}</p>}
    {token && report && <>
      <p className={styles.fixtureNotice}><strong>{report.notice}</strong> Pledges are anonymous by default; names are shared only when someone chooses to provide one. UTC reporting days.</p>
      {view === "overview" ? <>
        <div className={styles.stats}>
          {[
            {label:"Recorded commitments",value:report.total},
            {label:"Last 7 days",value:report.last7Days},
            {label:"Last 30 days",value:report.last30Days},
            {label:"Schools represented",value:report.representedSchools},
          ].map(item => <div className={styles.stat} key={item.label}>
            <span>{item.label}</span><strong>{item.value.toLocaleString()}</strong>
          </div>)}
        </div>
        <div className={styles.columns}>
          <section className={styles.panel}><h2>Daily pledge commitments</h2>
            <p>Recorded pledges are commitments, not verified unique people.</p>
            <div className={styles.bars} role="img" aria-label="Fictional daily pledge counts over the last 30 UTC days">
              {report.daily.map(point =>
                <div className={styles.bar} key={point.date}
                  title={point.date + ": " + point.count + " pledges"}
                  style={{height:(8 + point.count / maximum * 90) + "%"}} />)}
            </div>
            <p className={styles.note}>Last 30 UTC calendar days · Illustrative values only</p>
          </section>
          <section className={styles.panel}><h2>Voluntary school favorites</h2>
            <p>{report.pledgesWithFavoriteSchools} sample pledges include at least one school. Selection does not imply enrollment or alumni status.</p>
            {report.topSchools.length ? <ol className={styles.schools}>
              {report.topSchools.map(item => <li key={item.slug}>
                <span>{item.slug.replace(/-/g," ")}</span><strong>{item.count}</strong>
              </li>)}
            </ol> : <p>There are no favorite-school selections yet.</p>}
          </section>
        </div>
        <section className={styles.panel}><h2>Export a private summary</h2>
          <p>CSV includes aggregated daily counts and school totals only. Individual names and receipts are never exported.</p>
          <button type="button" className={styles.secondary} onClick={downloadCsv}>Download sample aggregate CSV</button>
        </section>
      </> : <section className={styles.panel}>
        <h2>People who chose to share their names</h2>
        <p>This is a <strong>private founder view</strong>. Giving a name is optional and never affects whether a pledge counts. Do not publish this roster.</p>
        <p className={styles.note}>{report.privateNamesCount} fictional signers opted to provide a name in this sample.</p>
        {report.namedParticipants.length ? <table className={styles.namesTable}>
          <thead><tr><th scope="col">Name</th><th scope="col">Pledge date (UTC)</th></tr></thead>
          <tbody>{report.namedParticipants.map((item,index) =>
            <tr key={index}><td>{item.name}</td><td>{new Date(item.pledgedAt).toLocaleDateString("en-US",{timeZone:"UTC",year:"numeric",month:"short",day:"numeric"})}</td></tr>)}</tbody>
        </table> : <p>No one has chosen to share a name yet.</p>}
      </section>}
      <p className={styles.note}>As of {new Date(report.asOf).toLocaleString("en-US",{timeZone:"UTC"})} UTC. This preview has no connection to live Pledge records.</p>
    </>}
  </main>;
}

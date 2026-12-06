"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import styles from "./analytics.module.css";

type Count = { label: string; value: number; change: string };
type Ranked = { name: string; views: number };
type Share = { name: string; share: number };
type Demo = {
  source: "sample"; notice: string; days: number; summary: Count[];
  traffic: number[]; schools: Ranked[]; rivalries: Ranked[];
  channels: Share[]; devices: Share[];
  discovery: { multiSchoolShare: number; rivalryToSchoolShare: number; articleToRelatedShare: number; path: string[] };
};
type Section = "overview" | "audience" | "content" | "engagement";
const sections: { key: Section; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "audience", label: "Audience" },
  { key: "content", label: "Schools & Content" },
  { key: "engagement", label: "Engagement" },
];

function LineChart({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  const points = values.map((value, index) =>
    `${20 + index * 660 / Math.max(1, values.length - 1)},${180 - (value / max) * 140}`).join(" ");
  return <div className={styles.chart} role="img" aria-label="Illustrative traffic trend: twelve points rising overall">
    <svg viewBox="0 0 700 205" aria-hidden="true" preserveAspectRatio="none">
      {[40, 85, 130, 175].map(y => <line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#dfe8e5" strokeDasharray="4 7"/>)}
      <polyline fill="none" stroke="#177d75" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" points={points} />
      {values.map((v, index) => <circle key={index} cx={20 + index * 660 / Math.max(1, values.length - 1)} cy={180 - (v / max) * 140} r="4" fill="#177d75" />)}
    </svg>
    <div className={styles.chartAxis}><span>Earlier</span><span>Later</span></div>
  </div>;
}
function RankedList({ items }: { items: Ranked[] }) {
  const max = Math.max(1, ...items.map(i => i.views));
  return <div className={styles.rankedList}>{items.map((item, i) => <div key={item.name} className={styles.rankedItem}>
    <div className={styles.row}><span><small>{i + 1}.</small> {item.name}</span><strong>{item.views.toLocaleString()} views</strong></div>
    <div className={styles.track}><div className={styles.fill} style={{width: `${Math.round(item.views / max * 100)}%`}}/></div>
  </div>)}</div>;
}
function ShareList({ items }: { items: Share[] }) {
  return <div className={styles.rankedList}>{items.map(item => <div key={item.name} className={styles.rankedItem}>
    <div className={styles.row}><span>{item.name}</span><strong>{item.share}%</strong></div>
    <div className={styles.track}><div className={styles.fill} style={{width: `${item.share}%`}}/></div>
  </div>)}</div>;
}

// Preview-only static data: no Supabase client, token, API call, or persistence.
function visualFixture(days: 7 | 30 | 90): Demo {
  const multiplier = days === 7 ? 0.26 : days === 90 ? 2.74 : 1;
  const round = (value: number) => Math.round(value * multiplier);
  return {
    source: "sample",
    notice: "VISUAL-ONLY PREVIEW. All statistics are fictional.",
    days,
    summary: [
      { label: "Unique visitors", value: round(2846), change: "+18%" },
      { label: "Page views", value: round(9472), change: "+24%" },
      { label: "Schools explored", value: 126, change: "of 138" },
      { label: "Pages per visit", value: 3.3, change: "illustrative" },
    ],
    traffic: [280, 330, 310, 395, 360, 445, 400, 485, 465, 570, 520, 635].map(round),
    schools: [
      { name: "BYU", views: round(704) }, { name: "Ohio State", views: round(592) },
      { name: "Alabama", views: round(478) }, { name: "Oregon", views: round(391) },
      { name: "Notre Dame", views: round(340) },
    ],
    rivalries: [
      { name: "Holy War", views: round(438) }, { name: "Iron Bowl", views: round(371) },
      { name: "The Game", views: round(309) }, { name: "Red River Rivalry", views: round(276) },
    ],
    channels: [
      { name: "Search engines", share: 44 }, { name: "Direct", share: 32 },
      { name: "Social", share: 16 }, { name: "Other", share: 8 },
    ],
    devices: [
      { name: "Mobile", share: 61 }, { name: "Desktop", share: 35 },
      { name: "Tablet", share: 4 },
    ],
    discovery: {
      multiSchoolShare: 41, rivalryToSchoolShare: 28, articleToRelatedShare: 19,
      path: ["Homepage", "BYU", "Utah", "Holy War"],
    },
  };
}

export default function FounderAnalyticsClient({ demoOnly }: { demoOnly: boolean }) {
  const [tab, setTab] = useState<Section>("overview");
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [jwt, setJwt] = useState("");
  const [data, setData] = useState<Demo | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const url = process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY;
  const client = useMemo(() => !demoOnly && url && key ? createClient(url, key, { auth: { detectSessionInUrl: true, flowType: "pkce" } }) : null, [demoOnly, url, key]);
  const displayData = useMemo(() => demoOnly ? visualFixture(days) : data, [demoOnly, days, data]);

  useEffect(() => {
    if (!client) return;
    let active = true;
    void client.auth.getSession().then(({data: session}) => {
      if (active) setJwt(session.session?.access_token || "");
    });
    const {data: listener} = client.auth.onAuthStateChange((_event, session) => {
      if (active) setJwt(session?.access_token || "");
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, [client]);

  useEffect(() => {
    if (!jwt || demoOnly) { return; }
    const controller = new AbortController();
    void (async () => {
      setLoading(true); setStatus(""); setData(null);
      try {
        const response = await fetch(`/api/editor/analytics-preview?days=${days}`, {
          headers: {Authorization: `Bearer ${jwt}`},
          cache: "no-store",
          signal: controller.signal
        });
        const result: Demo & {error?: string} = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to load sample analytics.");
        if (!controller.signal.aborted) setData(result);
      } catch(error) {
        if (!controller.signal.aborted) setStatus(error instanceof Error ? error.message : "Unable to load analytics.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [days, jwt, demoOnly]);

  async function signIn() {
    if (!client) return;
    setStatus("");
    const {error} = await client.auth.signInWithOAuth({
      provider: "google", options: {redirectTo: window.location.origin + "/admin"}
    });
    if (error) setStatus(error.message);
  }

  return <main className={styles.page}>
    <div className={styles.masthead}>
      <div><div className={styles.kicker}>CELEBRATE THE GAME · FOUNDER</div><h1>Website <em>Analytics</em></h1>
        <p>How fans discover schools, traditions, and one another.</p></div>
      <Link className={styles.back} href="/admin">← Editorial review</Link>
    </div>
    <div className={styles.demoBanner} role="status"><strong>DESIGN PREVIEW · SAMPLE DATA</strong><span>All numbers on this page are fictional. No visitors are being tracked by this prototype.</span>{demoOnly && <span>Visual-only mode: no Google login or private analytics API call is attempted. Founder authorization still requires separate testing.</span>}</div>
    {!demoOnly && !client && <section className={styles.panel}><h2>Private sign-in not configured</h2><p>Use the existing protected editorial environment. No analytics are available without the founder authentication configuration.</p></section>}
    {!demoOnly && client && !jwt && <section className={styles.panel}><h2>Founder sign-in required</h2><p>Only the allowlisted founder can access this analytics preview. Sign in with your approved Google account.</p><button className={styles.action} onClick={signIn}>Continue with Google</button></section>}
    {(jwt || demoOnly) && <>
      <div className={styles.toolbar}>
        <nav className={styles.tabs} aria-label="Analytics sections">
          {sections.map(section => <button key={section.key} type="button" aria-current={tab === section.key ? "page" : undefined} aria-pressed={tab === section.key} onClick={() => setTab(section.key)}>{section.label}</button>)}
        </nav>
        <label className={styles.range}>Reporting period
          <select value={days} onChange={event => setDays(Number(event.target.value) as 7 | 30 | 90)}>
            <option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option>
          </select>
        </label>
      </div>
      {loading && <p className={styles.loading} role="status">Loading protected sample data…</p>}
      {status && <div className={styles.error} role="alert">{status}</div>}
      {displayData && <>
        <div className={styles.sectionHeading}><h2>{sections.find(s => s.key === tab)?.label}</h2><p>Illustrative figures · Last {displayData.days} days</p></div>
        {tab === "overview" && <>
          <div className={styles.kpis}>{displayData.summary.map(s => <div key={s.label} className={styles.kpi}><span>{s.label}</span><strong>{s.value.toLocaleString()}</strong><small>{s.change}</small></div>)}</div>
          <div className={styles.twoWide}><section className={styles.panel}><h3>Visitor activity</h3><p>Sample traffic trend</p><LineChart values={displayData.traffic}/></section>
            <section className={styles.panel}><h3>Top schools</h3><p>Most explored school pages</p><RankedList items={displayData.schools}/></section></div>
          <div className={styles.twoWide}><section className={styles.panel}><h3>Top rivalries</h3><RankedList items={displayData.rivalries}/></section>
            <section className={styles.panel}><h3>Mission snapshot</h3><div className={styles.highlight}>{displayData.discovery.multiSchoolShare}%</div><p>Illustrative share of sessions exploring more than one school.</p><Link href="/admin/analytics" className={styles.note}>Founder-only dashboard prototype</Link></section></div>
        </>}
        {tab === "audience" && <div className={styles.twoWide}>
          <section className={styles.panel}><h3>Where visits originate</h3><p>Illustrative acquisition mix</p><ShareList items={displayData.channels}/></section>
          <section className={styles.panel}><h3>Devices</h3><p>Illustrative device mix</p><ShareList items={displayData.devices}/></section>
          <section className={styles.panel}><h3>Geography</h3><p>Country and region reporting will be connected when actual traffic data is available.</p><div className={styles.placeholder}>No geographic data collected yet</div></section>
          <section className={styles.panel}><h3>Returning visitors</h3><p>Session continuity will use privacy-conscious measurement after a separate review.</p><div className={styles.placeholder}>Not tracked in prototype</div></section>
        </div>}
        {tab === "content" && <div className={styles.twoWide}>
          <section className={styles.panel}><h3>Most explored schools</h3><RankedList items={displayData.schools}/></section>
          <section className={styles.panel}><h3>Most explored rivalries</h3><RankedList items={displayData.rivalries}/></section>
          <section className={styles.panel}><h3>Experiences & traditions</h3><div className={styles.placeholder}>Article reporting will be connected in Phase 1</div></section>
          <section className={styles.panel}><h3>School search</h3><div className={styles.placeholder}>Privacy-safe search metrics are planned for Phase 2</div></section>
        </div>}
        {tab === "engagement" && <div className={styles.twoWide}>
          <section className={styles.panel}><h3>Cross-school discovery</h3><div className={styles.highlight}>{displayData.discovery.multiSchoolShare}%</div><p>Illustrative sessions that explored at least two schools.</p></section>
          <section className={styles.panel}><h3>Rivalry to school journeys</h3><div className={styles.highlight}>{displayData.discovery.rivalryToSchoolShare}%</div><p>Illustrative transition rate from rivalries to school pages.</p></section>
          <section className={styles.panel}><h3>Related-story discovery</h3><div className={styles.highlight}>{displayData.discovery.articleToRelatedShare}%</div><p>Illustrative visitors following related content.</p></section>
          <section className={styles.panel}><h3>Example fan journey</h3><div className={styles.journey}>{displayData.discovery.path.map((part, index) => <span key={part}>{index > 0 && <b aria-hidden="true">→</b>}{part}</span>)}</div><p>Example only; no personal journey data is stored.</p></section>
        </div>}
      </>}
    </>}
  </main>;
}

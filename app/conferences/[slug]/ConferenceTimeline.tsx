"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { ConferenceHistory, HistoryMember } from "@/lib/conferences/membershipHistory";
import { getHistorySnapshot, archivedInstitutionUrls } from "@/lib/conferences/membershipHistory";
import { historySchoolColors } from "@/lib/conferences/historySchoolColors";
import { readableTextOn } from "@/lib/schoolCardTheme";
import styles from "./ConferenceTimeline.module.css";

const conferenceNames: Record<string, string> = {
  acc:"ACC", "big-ten":"Big Ten", sec:"SEC", "big-12":"Big 12",
  "pac-12":"Pac-12", "mountain-west":"Mountain West", cusa:"Conference USA",
  aac:"American", mac:"MAC", "sun-belt":"Sun Belt", wac:"WAC / United Athletic", horizon:"Horizon League",
  "big-eight":"Big Six / Big Seven / Big Eight", "big-east":"Big East", "missouri-valley":"Missouri Valley",
  "southern-conference":"Southern Conference", pcc:"Pacific Coast Conference", swc:"Southwest Conference",
  caa:"Coastal Athletic Association", a10:"Atlantic 10"
};
const historicalDestinations = new Set(["wac", "big-eight", "big-east", "missouri-valley", "southern-conference", "pcc", "swc"]);
const externalDestinations: Record<string, string> = {
  horizon: "https://horizonleague.org/",
  caa: "https://caasports.com/",
  a10: "https://atlantic10.com/"
};
function ConferenceDestinationLink({slug, year}:{slug:string;year:number}) {
  // Conference destinations show the period-appropriate name while their links
  // remain directed to the existing CTG history or current conference page.
  let label = conferenceNames[slug] ?? slug;
  if(slug==="pac-12" && year>=1978 && year<2011) label="Pac-10 (later Pac-12)";
  if(slug==="pac-12" && year>=1968 && year<1978) label="Pac-8 (later Pac-12)";
  if(slug==="wac" && year<2026) label="Western Athletic Conference (now UAC)";
  if(slug==="big-eight") label=year<1948 ? "Big Six" : year<1958 ? "Big Seven" : "Big Eight";
  if(slug==="aac" && year<2025) label="American Athletic Conference";
  if(slug==="caa" && year<2023) label="Colonial Athletic Association (now Coastal)";
  if (historicalDestinations.has(slug)) return <Link href={`/conferences/history/${slug}`}>{label}</Link>;
  if (externalDestinations[slug]) return <a href={externalDestinations[slug]} target="_blank" rel="noopener noreferrer">{label}</a>;
  return <Link href={`/conferences/${slug}`}>{label}</Link>;
}

function SchoolPill({ member, recent }: {member: HistoryMember; recent: boolean}) {
  const profile = historySchoolColors[member.id];
  const color = /^#[0-9a-f]{6}$/i.test(profile?.primary ?? "") ? profile.primary! : "#255459";
  const secondary = /^#[0-9a-f]{6}$/i.test(profile?.secondary ?? "") ? profile.secondary! : "#C69647";
  const inner = (
    <span className={`${styles.school} ${recent ? styles.schoolNew : ""}`}
      style={{ "--school-ink":color, "--school-label":readableTextOn(color), "--school-accent":secondary } as CSSProperties}>
      <span className={styles.schoolStripe} aria-hidden="true" />
      <span>{member.name}</span>
      {member.football === "independent" && <span className={styles.schoolRole}>Football independent</span>}
      {member.football === "none" && <span className={styles.schoolRole}>No football</span>}
      {recent && <span className={styles.newTag}>New</span>}
    </span>
  );
  return profile ? <Link className={styles.schoolLink} href={`/schools/${member.id}`} title={`Explore ${member.name}`}>{inner}</Link> : member.href ? <a className={styles.schoolLink} href={member.href} target="_blank" rel="noopener noreferrer" title={`Learn about ${member.name}`}>{inner}</a> : <span className={styles.schoolLink}>{inner}</span>;
}

function HistoricalSchoolLink({id,name}:{id:string;name:string}) {
  if (historySchoolColors[id]) return <Link href={`/schools/${id}`}>{name}</Link>;
  const url=archivedInstitutionUrls[id];
  return url ? <a href={url} target="_blank" rel="noopener noreferrer">{name}</a> : <>{name}</>;
}

export default function ConferenceTimeline({ history }: {history: ConferenceHistory}) {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const pointer = useRef<{x:number;left:number;dragged:boolean}|null>(null);
  const last = history.events.length-1;
  const ended = new Set(["pcc", "swc", "big-eight"]).has(history.slug);
  const goTo = useCallback((next:number) => {
    const index=Math.max(0,Math.min(last,next));
    setActive(index);
    const el=scroller.current?.children.item(index) as HTMLElement|null;
    el?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",inline:"start",block:"nearest"});
  },[last]);
  function onScroll() {
    const node=scroller.current;
    if(!node) return;
    const children=Array.from(node.children) as HTMLElement[];
    let nearest=0, distance=Infinity;
    children.forEach((child,i)=> {
      const delta=Math.abs(child.offsetLeft-node.offsetLeft-node.scrollLeft);
      if(delta<distance){distance=delta;nearest=i;}
    });
    setActive(nearest);
  }
  return (
    <section className={styles.section} aria-labelledby="conference-timeline-heading">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>A living conference history</p>
          <h2 id="conference-timeline-heading">Through the Years</h2>
          <p className={styles.lead}>{history.subtitle}. {ended ? "Explore the milestones from the founding years through the final chapter." : "Explore the milestones that shaped this conference across generations."}</p>
        </div>
        <div className={styles.controls} aria-label="Timeline controls">
          <button type="button" onClick={()=>goTo(active-1)} disabled={active===0} aria-label="Previous membership change">←</button>
          <button type="button" onClick={()=>goTo(active+1)} disabled={active===last} aria-label="Next membership change">→</button>
        </div>
      </div>
      <div className={styles.nav}>
        <label htmlFor="conference-timeline-year">Jump to a change</label>
        <select id="conference-timeline-year" value={active} onChange={(e)=>goTo(Number(e.target.value))}>
          {history.events.map((event,index)=><option key={index} value={index}>{event.year} · {event.title}</option>)}
        </select>
        <span className={styles.position} aria-live="polite">{active+1} / {history.events.length}</span>
      </div>
      <div
        ref={scroller}
        className={styles.rail}
        onScroll={onScroll}
        onPointerDown={(e)=>{
          if(e.pointerType!=="mouse" || (e.target as HTMLElement).closest("a,button,select,input"))return;
          pointer.current={x:e.clientX,left:e.currentTarget.scrollLeft,dragged:false};
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.style.userSelect="none";
        }}
        onPointerMove={e=>{
          if(!pointer.current)return;
          const diff=e.clientX-pointer.current.x;
          if(Math.abs(diff)>6)pointer.current.dragged=true;
          if(pointer.current.dragged){
            if(e.cancelable)e.preventDefault();
            e.currentTarget.scrollLeft=pointer.current.left-diff;
          }
        }}
        onPointerUp={e=>{
          pointer.current=null;
          e.currentTarget.style.userSelect="";
          if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={e=>{pointer.current=null;e.currentTarget.style.userSelect="";if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
        aria-label={`${history.title} conference membership chronology. Swipe on touchscreens or use the navigation controls.`}>
        {history.events.map((event,index)=>{
          const roster=getHistorySnapshot(history,index);
          const incoming=new Set(event.added?.map(s=>s.id)??[]);
          const closedThisYear=roster.length===0 && index>0;
          const shownRoster=closedThisYear ? getHistorySnapshot(history,index-1) : roster;
          return <article className={styles.card} key={`${event.year}-${index}`} aria-label={`${event.year}: ${event.title}`}>
            <div className={styles.cardTop}>
              <div><span className={styles.era}>Membership snapshot</span><div className={styles.year}>{event.year}</div>{event.date&&<span className={styles.date}>{event.date}</span>}</div>
              <span className={styles.memberCount}>{closedThisYear ? "Conference concluded" : `${roster.length} ${roster.length===1 ? "member" : "members"}`}</span>
            </div>
            <h3>{event.title}</h3>
            <p className={styles.note}>{event.note}</p>
            {(event.added?.length||event.removed?.length) ? <div className={styles.changes}>
              {!!event.added?.length&&<p><strong>Joined:</strong> {event.added.map((s,i)=><span key={s.id}>{i>0?", ":""}<HistoricalSchoolLink id={s.id} name={s.name}/></span>)}</p>}
              {!!event.removed?.length&&<p><strong>Departed:</strong> {event.removed.map((s,i)=><span key={s.id}>{i>0?", ":""}<HistoricalSchoolLink id={s.id} name={s.name}/>{s.to ? <> → <ConferenceDestinationLink slug={s.to} year={event.year}/></> : null}</span>)}</p>}
            </div> : null}
            <div className={styles.rosterTitle}>{closedThisYear ? "Final members before the conference closed" : `Conference membership in ${event.year}`}</div>
            {closedThisYear && <p className={styles.closureNote}>These schools belonged to the conference immediately before its final departure or dissolution. The links above follow their next chapters.</p>}
            <div className={styles.schools}>{shownRoster.map(member=><SchoolPill key={member.id} member={member} recent={!closedThisYear && incoming.has(member.id)}/>)}</div>
            <div className={styles.source}>Historical source: <a href={event.source.url} target="_blank" rel="noopener noreferrer">{event.source.label} ↗</a></div>
          </article>;
        })}
      </div>
      <div className={styles.progressRow}>
        <span>{history.events[0].year}</span>
        <input type="range" min={0} max={last} value={active} step={1} onChange={(e)=>goTo(Number(e.target.value))}
          aria-label="Move along historical membership changes" />
        <span>{history.events[last].year}</span>
      </div>
      <p className={styles.footnote}>{history.foundingNote} Membership changes reflect official effective dates where available; sport-specific exceptions are noted rather than silently included in the full-member count. School colors are today&#39;s CTG presentation colors, not necessarily historical school palettes.</p>
    </section>
  );
}

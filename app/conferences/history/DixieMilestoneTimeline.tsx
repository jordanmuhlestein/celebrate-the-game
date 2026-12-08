"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { getConferenceSchoolAppearance } from "@/lib/conferences/conferenceSchoolVisuals";
import SchoolColorAccent from "@/components/conferences/SchoolColorAccent";
import { dixieHistories, type DixieInstitution, type DixieHistory } from "@/lib/conferences/dixieMilestones";
import { archivedInstitutionUrls } from "@/lib/conferences/membershipHistory";
import { historySchoolColors } from "@/lib/conferences/historySchoolColors";
import styles from "../[slug]/ConferenceTimeline.module.css";

function HistoricalSchool({ school }: {school:DixieInstitution}) {
  const profile=historySchoolColors[school.id];
  const appearance = getConferenceSchoolAppearance(school.id, true);
  const href=profile ? `/schools/${school.id}` : school.href ?? archivedInstitutionUrls[school.id];
  const inner=<span className={`${styles.school} ${appearance.hasApprovedLogo ? styles.schoolWithLogo : ""}`} style={appearance.style}>
    <SchoolColorAccent schoolId={school.id} historical/><span>{school.name}</span>
  </span>;
  if(!href) return <span className={styles.schoolLink}>{inner}</span>;
  return href.startsWith("https://")
    ? <a className={styles.schoolLink} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link className={styles.schoolLink} href={href}>{inner}</Link>;
}

export default function DixieMilestoneTimeline({kind}:{kind:DixieHistory["slug"]}) {
  const history=dixieHistories[kind];
  const [active,setActive]=useState(0);
  const rail=useRef<HTMLDivElement>(null);
  const pointer=useRef<{x:number;left:number;dragged:boolean}|null>(null);
  const last=history.events.length-1;

  const goTo=useCallback((next:number)=>{
    const index=Math.max(0,Math.min(last,next));
    setActive(index);
    (rail.current?.children.item(index) as HTMLElement|null)
      ?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",inline:"start",block:"nearest"});
  },[last]);

  function onScroll(){
    const current=rail.current;
    if(!current)return;
    let best=0,distance=Infinity;
    [...current.children].forEach((child,i)=>{
      const el=child as HTMLElement;
      const gap=Math.abs(el.offsetLeft-current.offsetLeft-current.scrollLeft);
      if(gap<distance){best=i;distance=gap;}
    });
    setActive(best);
  }

  return <section className={styles.section} aria-labelledby="dixie-history-heading">
    <div className={styles.heading}>
      <div>
        <p className={styles.eyebrow}>College sports from the archives</p>
        <h2 id="dixie-history-heading">Through the Years</h2>
        <p className={styles.lead}>{history.subtitle}. Every card has its own historical source.</p>
      </div>
      <div className={styles.controls} aria-label="Timeline navigation">
        <button type="button" disabled={active===0} aria-label="Previous milestone" onClick={()=>goTo(active-1)}>←</button>
        <button type="button" disabled={active===last} aria-label="Next milestone" onClick={()=>goTo(active+1)}>→</button>
      </div>
    </div>
    <p className={styles.footnote}><strong>About the roster:</strong> The 1948 founding list of nine schools is documented. Other cards show participating institutions or examples associated with an event, not an invented complete membership count. The two Dixie Conferences were separately organized.</p>
    <div className={styles.nav}>
      <label htmlFor="dixie-history-year">Jump to a milestone</label>
      <select id="dixie-history-year" value={active} onChange={e=>goTo(Number(e.target.value))}>
        {history.events.map((event,i)=><option key={i} value={i}>{event.year} · {event.title}</option>)}
      </select>
      <span className={styles.position} aria-live="polite">{active+1} / {history.events.length}</span>
    </div>
    <div className={styles.rail} ref={rail} onScroll={onScroll}
      onPointerDown={e=>{
        if(e.pointerType!=="mouse"||(e.target as HTMLElement).closest("a,button,select,input"))return;
        pointer.current={x:e.clientX,left:e.currentTarget.scrollLeft,dragged:false};
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.style.userSelect="none";
      }}
      onPointerMove={e=>{
        if(!pointer.current)return;
        const diff=e.clientX-pointer.current.x;
        if(Math.abs(diff)>6)pointer.current.dragged=true;
        if(pointer.current.dragged){if(e.cancelable)e.preventDefault();e.currentTarget.scrollLeft=pointer.current.left-diff;}
      }}
      onPointerUp={e=>{pointer.current=null;e.currentTarget.style.userSelect="";if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
      onPointerCancel={e=>{pointer.current=null;e.currentTarget.style.userSelect="";if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
      aria-label={`${history.title}, historical milestones, swipe or use the navigation buttons`}>
      {history.events.map((event,index)=><article key={event.year+"-"+index} className={styles.card} aria-label={`${event.year}: ${event.title}`}>
        <div className={styles.cardTop}>
          <div>
            <span className={styles.era}>Documented milestone</span>
            <div className={styles.year}>{event.year}</div>
          </div>
          <span className={styles.memberCount}>Historical record</span>
        </div>
        <h3>{event.title}</h3>
        <p className={styles.note}>{event.note}</p>
        {!!event.schools?.length&&<>
          <div className={styles.rosterTitle}>{event.schoolsLabel ?? "Institutions named in this event"}</div>
          <div className={styles.schools}>{event.schools.map(s=><HistoricalSchool key={s.id} school={s}/>)}</div>
        </>}
        <div className={styles.source}>
          Historical sources: {event.sources.map((source,j)=><span key={source.url}>
            {j>0?" · ":""}<a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>
          </span>)}
        </div>
      </article>)}
    </div>
    <div className={styles.progressRow}>
      <span>{history.events[0].year}</span>
      <input type="range" min={0} max={last} value={active} step={1}
        aria-label="Move across Dixie Conference historical events"
        onChange={e=>goTo(Number(e.target.value))}/>
      <span>{history.events[last].year}</span>
    </div>
    <p className={styles.footnote}>
      The historical name is reproduced for accuracy. School-color accents use modern identities; they do not recreate historical uniforms. Admission and competition dates can differ, and some early records remain incomplete.
    </p>
  </section>;
}

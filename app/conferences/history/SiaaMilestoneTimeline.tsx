"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { siaaMilestones, type SiaaSchool } from "@/lib/conferences/siaaMilestones";
import { archivedInstitutionUrls } from "@/lib/conferences/membershipHistory";
import { historySchoolColors } from "@/lib/conferences/historySchoolColors";
import styles from "../[slug]/ConferenceTimeline.module.css";

function RelatedSchool({ school }: {school:SiaaSchool}) {
  const profile=historySchoolColors[school.id];
  const url=profile ? `/schools/${school.id}` : school.href ?? archivedInstitutionUrls[school.id];
  const ink=/^#[0-9a-f]{6}$/i.test(profile?.primary ?? "") ? profile!.primary! : "#26545a";
  const accent=/^#[0-9a-f]{6}$/i.test(profile?.secondary ?? "") ? profile!.secondary! : "#c69647";
  const chip=<span className={styles.school} style={{"--school-ink":ink,"--school-accent":accent} as CSSProperties}>
    <span className={styles.schoolStripe} aria-hidden="true"/>
    <span>{school.name}</span>
  </span>;
  if(!url) return <span className={styles.schoolLink}>{chip}</span>;
  if(url.startsWith("http")) return <a className={styles.schoolLink} href={url} target="_blank" rel="noopener noreferrer">{chip}</a>;
  return <Link className={styles.schoolLink} href={url}>{chip}</Link>;
}

export default function SiaaMilestoneTimeline() {
  const [active,setActive]=useState(0);
  const rail=useRef<HTMLDivElement>(null);
  const pointer=useRef<{x:number;left:number;dragged:boolean}|null>(null);
  const last=siaaMilestones.length-1;

  const goTo=useCallback((next:number)=>{
    const index=Math.max(0,Math.min(last,next));
    setActive(index);
    const child=rail.current?.children.item(index) as HTMLElement|null;
    child?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",inline:"start",block:"nearest"});
  },[last]);

  function onScroll(){
    const node=rail.current;
    if(!node)return;
    let nearest=0,minimum=Infinity;
    [...node.children].forEach((child,index)=>{
      const el=child as HTMLElement;
      const delta=Math.abs(el.offsetLeft-node.offsetLeft-node.scrollLeft);
      if(delta<minimum){nearest=index;minimum=delta;}
    });
    setActive(nearest);
  }

  return <section className={styles.section} aria-labelledby="siaa-history-timeline-heading">
    <div className={styles.heading}>
      <div>
        <p className={styles.eyebrow}>From the archival record</p>
        <h2 id="siaa-history-timeline-heading">Through the Years</h2>
        <p className={styles.lead}>Swipe between documented events, from the seven founding institutions to the association&#39;s final wartime chapter. School names reflect their modern identities where helpful.</p>
      </div>
      <div className={styles.controls} aria-label="SIAA milestone controls">
        <button type="button" disabled={active===0} onClick={()=>goTo(active-1)} aria-label="Previous historical milestone">←</button>
        <button type="button" disabled={active===last} onClick={()=>goTo(active+1)} aria-label="Next historical milestone">→</button>
      </div>
    </div>
    <p className={styles.footnote}><strong>Archival distinction:</strong> These are sourced historical milestones and selected school examples, <strong>not complete membership snapshots</strong>. Original conference records are missing, and historians disagree over several early dates. We will not display invented roster totals.</p>
    <div className={styles.nav}>
      <label htmlFor="siaa-milestone-year">Jump to an event</label>
      <select id="siaa-milestone-year" value={active} onChange={event=>goTo(Number(event.target.value))}>
        {siaaMilestones.map((item,i)=><option key={i} value={i}>{item.year} · {item.title}</option>)}
      </select>
      <span className={styles.position} aria-live="polite">{active+1} / {siaaMilestones.length}</span>
    </div>
    <div ref={rail} className={styles.rail} onScroll={onScroll}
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
      aria-label="Southern Intercollegiate Athletic Association historical milestones; swipe or use navigation controls">
      {siaaMilestones.map((item,i)=><article className={styles.card} key={item.year+"-"+i} aria-label={item.year+": "+item.title}>
        <div className={styles.cardTop}>
          <div><span className={styles.era}>Documented milestone</span><div className={styles.year}>{item.year}</div></div>
          <span className={styles.memberCount}>Archival history</span>
        </div>
        <h3>{item.title}</h3>
        <p className={styles.note}>{item.description}</p>
        {item.schools?.length ? <>
          <div className={styles.rosterTitle}>{item.schoolsLabel ?? "Schools connected with this event"} · Not a full roster</div>
          <div className={styles.schools}>{item.schools.map(s=><RelatedSchool key={s.id} school={s}/>)}</div>
        </>:null}
        <div className={styles.source}>Historical sources: {item.sources.map((s,j)=><span key={s.url}>{j>0?" · ":""}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></span>)}</div>
      </article>)}
    </div>
    <div className={styles.progressRow}>
      <span>{siaaMilestones[0].year}</span>
      <input type="range" min={0} max={last} step={1} value={active}
        onChange={e=>goTo(Number(e.target.value))}
        aria-label="Move through SIAA historical milestones" />
      <span>{siaaMilestones[last].year}</span>
    </div>
    <p className={styles.footnote}>The association&#39;s early membership list is incomplete. The timeline reflects only documented events; selected schools are clickable where CTG profiles or institutional websites exist. Their color accents represent present-day identities rather than nineteenth-century uniforms.</p>
  </section>;
}

"use client";
import {useState} from "react";
import Link from "next/link";
import styles from "@/app/WelcomeHome.module.css";
const features=[
 {title:"Why we wear the colors",category:"The colors we wear",description:"A school’s colors can carry a century of memories. Discover a remarkable collegiate history.",href:"/schools/oregon-state/colors"},
 {title:"Army–Navy: more than a game",category:"Great rivalries",description:"Two proud academies, a shared tradition, and a rivalry rich with meaning.",href:"/rivalries/army-navy"},
 {title:"The Cougar Walk",category:"Game-day experiences",description:"Come closer to the crowd, the band, and a tradition that brings fans together.",href:"/experiences/cougar-walk"},
 {title:"The Battle for the Milk Can",category:"Great rivalries",description:"Fresno State, Boise State, and a trophy that celebrates two communities.",href:"/rivalries/fresno-boise-milk-can"},
 {title:"What makes Duke blue?",category:"The colors we wear",description:"The story behind a set of colors recognizable far beyond Durham.",href:"/schools/duke/colors"},
 {title:"The Old Oaken Bucket",category:"Great rivalries",description:"A special tradition shared by Indiana and Purdue.",href:"/rivalries/old-oaken-bucket"},
 {title:"The CougarTail",category:"Game-day experiences",description:"Part enormous maple bar, part beloved game-day ritual. Come hungry.",href:"/experiences/cougartail"},
 {title:"The Iron Bowl",category:"Great rivalries",description:"Two proud Alabama universities and a rivalry worth understanding from both sides.",href:"/rivalries/iron-bowl"}
];
export default function DailySpotlight({dayIndex}:{dayIndex:number}){
 const [offset,setOffset]=useState(0);
 const current=((dayIndex+offset)%features.length+features.length)%features.length;
 const lead=features[current],others=[features[(current+2)%features.length],features[(current+5)%features.length]];
 return <><div className={styles.spotlightGrid}>
  <article className={styles.featureLead}><p className={styles.eyebrow}>{lead.category} · Today’s feature</p><h3>{lead.title}</h3><p>{lead.description}</p><Link href={lead.href}>Read the story ↗</Link></article>
  <div className={styles.featureRail}>{others.map(f=><article key={f.href} className={styles.featureSmall}><p className={styles.eyebrow}>{f.category}</p><h3>{f.title}</h3><p>{f.description}</p><Link href={f.href}>Discover this story ↗</Link></article>)}</div>
 </div><button type="button" className={styles.discoverButton} onClick={()=>setOffset(n=>(n+1)%features.length)}>Discover another story ↻</button></>
}
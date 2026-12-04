"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import styles from "./SchoolFinder.module.css";
export type SchoolChoice={slug:string;name:string;nickname:string;aliases:string[]};
export default function SchoolFinder({schools}:{schools:SchoolChoice[]}){
 const router=useRouter();
 const [query,setQuery]=useState("");
 const [focus,setFocus]=useState(false);
 const matches=useMemo(()=>{const term=query.trim().toLocaleLowerCase();if(!term)return [];return schools.filter(s=>[s.name,s.nickname,...s.aliases].some(v=>v.toLocaleLowerCase().includes(term))).slice(0,7)},[schools,query]);
 return <div className={styles.wrap}>
  <label className={styles.label} htmlFor="home-school-search">Search for a school</label>
  <div className={styles.inputRow}><span aria-hidden="true">⌕</span><input id="home-school-search" type="search" placeholder="Try BYU, Duke, Pirates, ULM…" autoComplete="off" value={query} onFocus={()=>setFocus(true)} onChange={e=>{setQuery(e.target.value);setFocus(true)}} onKeyDown={e=>{if(e.key==="Escape")setFocus(false);if(e.key==="Enter"&&matches[0])router.push("/schools/"+matches[0].slug)}} aria-controls="home-school-matches" aria-expanded={focus&&query.trim().length>0} aria-autocomplete="list" role="combobox"/></div>
  {focus&&query.trim()&&<ul id="home-school-matches" className={styles.matches} role="listbox">{matches.map(s=><li role="option" aria-selected="false" key={s.slug}><Link href={"/schools/"+s.slug} onClick={()=>setFocus(false)}><strong>{s.name}</strong>{s.nickname&&<small>{s.nickname}</small>}</Link></li>)}{!matches.length&&<li className={styles.noResults}>No matching school yet. <Link href="/schools">Browse the directory</Link></li>}</ul>}
 </div>
}
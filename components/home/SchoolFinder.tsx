"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import styles from "./SchoolFinder.module.css";
export type SchoolChoice={slug:string;name:string;nickname:string;aliases:string[]};
export default function SchoolFinder({schools, basketballSchools = []}:{schools:SchoolChoice[]; basketballSchools?: string[]}){
 const router=useRouter();
 const wrapRef=useRef<HTMLDivElement>(null);
 const [query,setQuery]=useState("");
 const [focus,setFocus]=useState(false);
 const [activeIndex,setActiveIndex]=useState(-1);
 const normalized = query.trim().toLocaleLowerCase().replace(/[’']/g, "");
 const teamMatch = normalized.match(/\b(womens?|mens?) basketball\b|\b(wbb|mbb)\b/);
 const team = teamMatch ? (teamMatch[0].startsWith("w") ? "women" : "men") : undefined;
 const term = teamMatch ? normalized.replace(teamMatch[0], "").trim() : normalized;
 const matches = useMemo(() => {
   if (!term) return [];
   return schools.filter((school) => (!team || basketballSchools.includes(school.slug)) &&
     [school.name, school.nickname, ...school.aliases, ...(school.slug === "north-carolina" ? ["UNC", "Carolina"] : [])]
       .some((value) => value.toLocaleLowerCase().includes(term))).slice(0, 7);
 }, [schools, basketballSchools, team, term]);
 const schoolHref = (slug: string) => `/schools/${slug}${team ? `#basketball-${team}` : ""}`;
 const expanded = focus && Boolean(query.trim()) && matches.length > 0;
 const activeId = expanded && activeIndex >= 0 ? `home-school-match-${activeIndex}` : undefined;

 // A touch can blur the search input before Safari dispatches the link click.
 // Close only on a genuine outside interaction, not an ambiguous null relatedTarget.
 useEffect(() => {
   const dismissOutside = (event: Event) => {
     if (event.target instanceof Node && !wrapRef.current?.contains(event.target)) {
       setFocus(false);
       setActiveIndex(-1);
     }
   };
   document.addEventListener("pointerdown", dismissOutside, true);
   document.addEventListener("focusin", dismissOutside, true);
   return () => {
     document.removeEventListener("pointerdown", dismissOutside, true);
     document.removeEventListener("focusin", dismissOutside, true);
   };
 }, []);

 return (
   <div ref={wrapRef} className={styles.wrap}>
     <label className={styles.label} htmlFor="home-school-search">Search for a school</label>
     <div className={styles.inputRow}>
       <span aria-hidden="true">⌕</span>
       <input
         id="home-school-search"
         type="search"
         placeholder="Try BYU, Duke, Pirates, ULM…"
         autoComplete="off"
         autoCorrect="off"
         spellCheck={false}
         enterKeyHint="search"
         value={query}
         onFocus={() => setFocus(true)}
         onChange={(event) => {
           setQuery(event.target.value);
           setFocus(true);
           setActiveIndex(-1);
         }}
         onKeyDown={(event) => {
           if (event.key === "Escape" && focus && query.trim()) {
             event.preventDefault();
             setFocus(false);
             setActiveIndex(-1);
           } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && matches.length) {
             event.preventDefault();
             const nextIndex = event.key === "ArrowDown"
               ? Math.min(activeIndex + 1, matches.length - 1)
               : activeIndex < 0 ? matches.length - 1 : Math.max(activeIndex - 1, 0);
             setFocus(true);
             setActiveIndex(nextIndex);
             requestAnimationFrame(() => {
               document.getElementById(`home-school-match-${nextIndex}`)?.scrollIntoView({block:"nearest"});
             });
           } else if (event.key === "Enter" && expanded) {
             event.preventDefault();
             router.push(schoolHref(matches[Math.max(activeIndex, 0)].slug));
             setFocus(false);
             setActiveIndex(-1);
           }
         }}
         role="combobox"
         aria-expanded={expanded}
         aria-controls={expanded ? "home-school-matches" : undefined}
         aria-autocomplete="list"
         aria-activedescendant={activeId}
       />
     </div>
     {expanded && (
       <ul id="home-school-matches" className={styles.matches} role="listbox" aria-label="Matching schools">
         {matches.map((school, index) => (
           <li key={school.slug} role="presentation">
             <Link
               href={schoolHref(school.slug)}
               id={`home-school-match-${index}`}
               role="option"
               tabIndex={-1}
               aria-selected={index === activeIndex}
               onNavigate={() => {
                 setFocus(false);
                 setActiveIndex(-1);
               }}
             >
             <strong>{school.name}</strong>
             {team ? <small>{team === "women" ? "Women’s Basketball" : "Men’s Basketball"}</small>
               : school.nickname && <small>{school.nickname}</small>}
             </Link>
           </li>
         ))}
       </ul>
     )}
     <p className="sr-only" role="status">
       {expanded ? `${matches.length} school suggestions. Use the arrow keys to choose a school.` : ""}
     </p>
     {focus && query.trim() && !matches.length && (
       <div className={styles.matches}>
         <p className={styles.noResults} role="status">No matching school yet.</p>
         <Link href="/schools" className={styles.noResults}>Browse the directory</Link>
       </div>
     )}
   </div>
 );
}

"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import styles from "../theme.module.css";

type Photo={id:string;filename:string;scan_status:string;mime_type:string};
type Submission={
 id:string;kind:string;school_name:string;title:string|null;
 description:string;evidence_notes:string|null;contributor_name:string|null;
 contributor_email:string|null;proposed_correction_url:string|null;
 status:string;received_at:string;photo_count:number;photos:Photo[];
};

export default function EditorDashboard(){
 const [token,setToken]=useState("");
 const [email,setEmail]=useState("");
 const [userId,setUserId]=useState("");
 const [items,setItems]=useState<Submission[]>([]);
 const [selected,setSelected]=useState<string|null>(null);
 const [notes,setNotes]=useState("");
 const [filter,setFilter]=useState("inbox");
 const [search,setSearch]=useState("");
 const [sortOrder,setSortOrder]=useState("recommended");
 const [loading,setLoading]=useState(false);
 const [message,setMessage]=useState("");
 const [showChecklist,setShowChecklist]=useState(true);
 const [queueRefreshedAt,setQueueRefreshedAt]=useState(0);
 const url=process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY;
 const client=useMemo(()=>url && key?createClient(url,key,{auth:{detectSessionInUrl:true,flowType:"pkce"}}):null,[url,key]);

 const fetchQueue=useCallback(async (jwt:string)=>{
   if(!jwt)return;
   const response=await fetch("/api/editor",{headers:{Authorization:`Bearer ${jwt}`},cache:"no-store"});
   const body=await response.json();
   if(!response.ok)throw new Error(body.error||"Unable to load private editorial queue.");
   setItems(body.submissions||[]);
   setQueueRefreshedAt(Date.now());
   setMessage("");
 },[]);

 useEffect(()=>{
   if(!client)return;
   let active=true;
   void client.auth.getSession().then(({data})=>{
     if(active&&data.session){
       setToken(data.session.access_token);
       setEmail(data.session.user.email||"");
       setUserId(data.session.user.id);
     }
   });
   const {data:listener}=client.auth.onAuthStateChange((_event,session)=>{
     if(!active)return;
     setToken(session?.access_token||"");
     setEmail(session?.user.email||"");
     setUserId(session?.user.id||"");
   });
   return ()=>{active=false;listener.subscription.unsubscribe();};
 },[client]);

 useEffect(()=>{
   if(!token)return;
   let active=true;
   queueMicrotask(()=>{void fetchQueue(token).catch(e=>{if(active)setMessage(e instanceof Error?e.message:"Unable to load queue.");});});
   return ()=>{active=false;};
 },[token,fetchQueue]);

 async function signIn(){
   if(!client)return;
   setMessage("");
   const {error}=await client.auth.signInWithOAuth({
     provider:"google",
     options:{redirectTo:window.location.origin+"/admin"}
   });
   if(error)setMessage(error.message);
 }
 async function signOut(){
   await client?.auth.signOut();
   setItems([]);setToken("");setEmail("");setUserId("");setSelected(null);
 }
 async function decide(action:string){
   if(!selected||!token||loading)return;
   setLoading(true);setMessage("");
   try{
     const response=await fetch("/api/editor",{
       method:"POST",cache:"no-store",
       headers:{"content-type":"application/json",Authorization:`Bearer ${token}`},
       body:JSON.stringify({id:selected,action,notes})
     });
     const result=await response.json();
     if(!response.ok)throw new Error(result.error||"Unable to record review.");
     const nextItem=visible.find(i=>i.id!==selected);
     await fetchQueue(token);
     setSelected(nextItem?.id||null);
     setNotes("");
     setMessage(nextItem
       ?"Decision saved privately. Next submission is ready below. Nothing was published."
       :"Decision saved privately. You have reached the end of this view. Nothing was published.");
   }catch(x){setMessage(x instanceof Error?x.message:"Review failed.");}
   finally{setLoading(false);}
 }
 const inInbox=(status:string)=>status==="received"||status==="ready_for_review";
 const pendingCount=items.filter(i=>inInbox(i.status)).length;
 const followUpCount=items.filter(i=>i.status==="research"||i.status==="needs_information").length;
 const approvedCount=items.filter(i=>i.status==="approved_for_draft").length;
 const countFor=(value:string)=>value==="inbox"?pendingCount:value==="follow_up"?followUpCount:value==="approved_for_draft"?approvedCount:items.length;
 // Transparent, deterministic priorities; no AI decisions or private data sent elsewhere.
 const now=queueRefreshedAt;
 const priority=(i:Submission)=>{
   if(!inInbox(i.status))return 4;
   const age=now-Date.parse(i.received_at);
   if(Number.isFinite(age)&&age>=14*86400000)return 0; // Do not strand old submissions.
   if(i.kind==="correction")return 1;
   if(i.status==="ready_for_review")return 2;
   return 3;
 };
 const priorityLabel=(i:Submission)=>{
   if(!inInbox(i.status))return "";
   if(priority(i)===0)return "Older item · prioritize";
   if(priority(i)===1)return "Correction · review first";
   if(priority(i)===2)return "Ready for review";
   return "New submission";
 };
 const query=search.trim().toLocaleLowerCase();
 const visible=items
   .filter(i=>filter==="all"||(filter==="inbox"?inInbox(i.status):filter==="follow_up"?
     (i.status==="research"||i.status==="needs_information"):i.status===filter))
   .filter(i=>!query||[i.school_name,i.title||"",i.kind].some(value=>value.toLocaleLowerCase().includes(query)))
   .sort((a,b)=>sortOrder==="oldest"?Date.parse(a.received_at)-Date.parse(b.received_at):
     sortOrder==="newest"?Date.parse(b.received_at)-Date.parse(a.received_at):
     priority(a)-priority(b)||Date.parse(a.received_at)-Date.parse(b.received_at));
 function chooseItem(id:string){
   if(id===selected)return;
   if(notes.trim()&&!window.confirm("Discard unsaved notes for this submission?"))return;
   setSelected(id);setNotes("");setMessage("");
 }
 const current=items.find(i=>i.id===selected);
 return <main className={styles.page}>
   <header className={styles.hero}>
     <span className={styles.eyebrow}>CELEBRATE THE GAME · EDITORIAL</span>
     <h1>Contributor <em>Review</em></h1>
     <p>A private, welcoming place to review stories that fans and schools share.</p>
     <p className={styles.motto}>AI may assist later; every editorial decision remains yours.</p>
   </header>
   <div className={styles.previewNotice}>
     Private editorial workspace. Review decisions are saved for CTG editors only; no submission is automatically published or used to change live CTG stories. Photo submissions remain private until separate safety and rights reviews are complete.
   </div>
   {!client&&<section className={styles.panel}><h2>Google sign-in needs configuration</h2><p>Connect the dedicated contributor Supabase project and its publishable browser key to this editor app. Never enter a secret or service-role key in the browser.</p></section>}
   {client&&!token&&<section className={styles.panel}>
      <h2>Founder sign-in</h2>
      <p>Use your approved Google account. CTG verifies the session on the server and checks a private editor-ID allowlist.</p>
      <button type="button" className={styles.primaryButton} onClick={signIn}>Continue with Google</button>
      <p className={styles.hint}>Google sign-in requires an authorized account and an approved redirect URL in the dedicated contributor Supabase project.</p>
   </section>}
   {token&&<div>
     <div className={styles.actions} style={{margin:"20px 0"}}>
       <span>Signed in as <strong>{email||"Google account"}</strong></span>
       <button type="button" className={styles.secondaryButton} onClick={signOut}>Sign out</button>
       <button type="button" className={styles.secondaryButton} onClick={()=>void fetchQueue(token).catch(x=>setMessage(String(x)))}>Refresh queue</button>
     </div>
     <div className={styles.stats}>
       <div><strong>{pendingCount}</strong><span>Awaiting your review</span></div>
       <div><strong>{items.filter(i=>i.status==="research"||i.status==="needs_information").length}</strong><span>Needs follow-up</span></div>
       <div><strong>{items.filter(i=>i.status==="approved_for_draft").length}</strong><span>Ready for drafting</span></div>
     </div>
     {message&&!selected&&<p role="status" className={styles.previewNotice}>{message}{message.includes("not approved")&&userId&&<span> Your account ID is <code>{userId}</code>. It must be explicitly allowlisted server-side.</span>}</p>}
     <section className={styles.panel}>
       <div className={styles.sectionTitle}><span className={styles.step}>01</span>
        <div><h2>Private moderation queue</h2><p>Review the most promising submissions first; don&apos;t let the queue become another full-time job.</p></div>
       </div>
       <div className={styles.filters} aria-label="Quick review filters">
         {[
           {value:"inbox",label:"Awaiting review"},
           {value:"follow_up",label:"Needs follow-up"},
           {value:"approved_for_draft",label:"Approved for draft"},
           {value:"all",label:"All"}
         ].map(option=><button key={option.value} type="button" className={styles.filter}
           aria-pressed={filter===option.value} onClick={()=>setFilter(option.value)}>
           {option.label} ({countFor(option.value)})
         </button>)}
       </div>
       <div className={styles.queueControls}>
         <label className={styles.field}>Find a contribution
           <input type="search" autoComplete="off" value={search} onChange={e=>setSearch(e.target.value)}
             placeholder="Search school, title, or type" aria-label="Search private submissions"/>
         </label>
         <label className={styles.field}>Sort submissions
           <select value={sortOrder} onChange={e=>setSortOrder(e.target.value)}>
             <option value="recommended">Recommended priorities</option>
             <option value="oldest">Oldest first</option>
             <option value="newest">Newest first</option>
           </select>
         </label>
       </div>
       <label className={styles.field}>Filter review status
         <select value={filter} onChange={e=>setFilter(e.target.value)}>
           <option value="inbox">Awaiting review</option><option value="follow_up">Needs follow-up</option><option value="all">All submissions</option><option value="received">New</option><option value="ready_for_review">Ready for review</option>
           <option value="research">Needs research</option>
           <option value="needs_information">Needs information</option>
           <option value="approved_for_draft">Approved for draft only</option>
           <option value="declined">Declined</option>
         </select>
       </label>
       <p role="status" className={styles.hint}>{visible.length} of {items.length} loaded submission{items.length===1?"":"s"} shown. Search and counts only cover this private queue response (up to 70 items). {sortOrder==="recommended"?"Recommended puts items 14+ days old first, then corrections, review-ready and new submissions.":"Your selected date sort overrides recommended priorities."} You choose every decision.</p>
       {selected&&!visible.some(i=>i.id===selected)&&<p className={styles.hint}>The open review is outside the current filters. You can finish it below, or select another submission. Unsaved notes will be protected.</p>}
       <div className={styles.queue} style={{marginTop:16}}>
         {visible.length===0&&<p>No submissions match this view. Try another filter or clear the search.</p>}
         {visible.map(item=><button type="button" key={item.id} className={styles.queueItem}
           onClick={()=>chooseItem(item.id)} aria-expanded={selected===item.id} aria-pressed={selected===item.id}>
           <span><strong>{item.title||item.school_name}</strong>
             <small>{item.school_name} · {item.kind} · {new Date(item.received_at).toLocaleDateString()}</small>
             {priorityLabel(item)&&<small><strong>{priorityLabel(item)}</strong></small>}</span>
           <span className={styles.status}>{item.status.replaceAll("_"," ")}</span>
         </button>)}
       </div>
       {current&&<section className={styles.reviewDetail}>
         <div className={styles.sectionTitle}><span className={styles.step}>02</span>
          <div><h2>{current.title||current.school_name}</h2><p>{current.school_name} · {current.kind}</p></div>
         </div>
         <p>{current.description}</p>
         <p><strong>Sources / memories:</strong> {current.evidence_notes||"None provided"}</p>
         {current.proposed_correction_url&&<p><a href={current.proposed_correction_url} target="_blank" rel="noreferrer">Read the article being corrected</a></p>}
         <p><strong>Contributor:</strong> {current.contributor_name||"Not provided"} {current.contributor_email&&` · ${current.contributor_email}`}</p>
         {current.photo_count>0&&<div>
           <h3>Private photographs ({current.photo_count})</h3>
           {current.photos.map(p=><p key={p.id}><strong>{p.filename}</strong> · {p.scan_status} · Not available for public display</p>)}
           <p className={styles.hint}>A separate image-scanning and rights-verification workflow must clear each photo before any display or publication.</p>
         </div>}
         <div>
           <button type="button" className={styles.secondaryButton} aria-expanded={showChecklist} onClick={()=>setShowChecklist(!showChecklist)}>
             {showChecklist?"Hide":"Show"} editorial checklist
           </button>
           {showChecklist&&<div className={styles.receipt} aria-label="Editorial review checklist">
             <strong>Before deciding</strong>
             <ul>
               <li>Check the school, dates, claims and available sources; distinguish memories from documented history.</li>
               <li>Does it celebrate the game with kindness and respect for every school?</li>
               <li>Flag possible duplicates, missing permission or attribution for further review.</li>
               <li>Keep people&apos;s private details out of editorial notes and public stories.</li>
             </ul>
             <p className={styles.hint}>A checklist is guidance, not a certification. Draft approval never publishes content.</p>
           </div>}
         </div>
         <label className={styles.field}>Private editorial notes
           <textarea value={notes} onChange={e=>setNotes(e.target.value)} maxLength={3000} rows={3} placeholder="What should we verify, and why?"/>
         </label>
         <p className={styles.hint}>Notes are saved when you choose a review action; switching submissions asks before discarding unsaved notes.</p>
         <div className={styles.actions}>
          <button disabled={loading} type="button" className={styles.primaryButton} onClick={()=>void decide("approve_draft")}>{loading?"Saving…":"Approve for draft"}</button>
          <button disabled={loading} type="button" className={styles.secondaryButton} onClick={()=>void decide("research")}>Needs research</button>
          <button disabled={loading} type="button" className={styles.secondaryButton} onClick={()=>void decide("request_information")}>Request information</button>
          <button disabled={loading} type="button" className={styles.secondaryButton} onClick={()=>void decide("decline")}>Decline</button>
         </div>
         {message&&<p role="status" aria-live="polite" className={styles.reviewResult}>{message}</p>}
         <p className={styles.hint}>Draft approval is not publication. Published CTG stories remain unchanged.</p>
       </section>}
     </section>
   </div>}
   {message&&!token&&<p role="alert" className={styles.previewNotice}>{message}</p>}
 </main>;
}

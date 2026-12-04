"use client";
import {useState,type FormEvent} from "react";
import styles from "./theme.module.css";

type Kind="story"|"correction"|"photo";
const choices:{kind:Kind,title:string,description:string}[]=[
 {kind:"story",title:"Suggest a Story or Tradition",description:"Help preserve the people, moments and rituals that make a school special."},
 {kind:"photo",title:"Share a Photograph",description:"Offer a glimpse of the campus or traditions you love."},
 {kind:"correction",title:"Suggest a Correction",description:"Help us make a published story more accurate."}
];
const photosEnabled=process.env.NEXT_PUBLIC_CTG_PILOT_PHOTOS==="1";

export default function ContributionForm(){
 const [kind,setKind]=useState<Kind>("story");
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState("");
 const [receipt,setReceipt]=useState<string|null>(null);
 const [updates,setUpdates]=useState(false);
 const [missionAgreed,setMissionAgreed]=useState(false);
 const [invite,setInvite]=useState("");

 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const formElement=e.currentTarget;
  setSaving(true);setError("");
  try{
   const form=new FormData(formElement);
   form.set("kind",kind);
   form.set("invite",invite);
   form.set("email_updates_opt_in",String(updates));
   form.set("mission_attested",String(missionAgreed));
   if(kind==="photo"&&!photosEnabled)throw new Error("Photo uploads are not yet enabled for this pilot.");
   const r=await fetch("/api/submit",{method:"POST",body:form,cache:"no-store"});
   const payload=await r.json();
   if(!r.ok)throw new Error(payload.error||"Unable to record this submission.");
   setReceipt(payload.statusUrl);
   formElement.reset();
   setMissionAgreed(false);
  }catch(x){setError(x instanceof Error?x.message:"Unable to complete submission.");}
  finally{setSaving(false);}
 }
 return <main className={styles.page}>
   <header className={styles.hero}>
    <span className={styles.eyebrow}>CELEBRATE THE GAME · PRIVATE COMMUNITY PILOT</span>
    <h1>Every School Has a Story. <em>Help Us Tell It.</em></h1>
    <p>The traditions, photographs and memories that make college sports special deserve to be remembered. We welcome your help sharing them.</p>
    <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
   </header>
   <div className={styles.previewNotice}>This is an invitation-only development pilot. Submissions are stored privately for editorial evaluation. Nothing can be published automatically.</div>
   <aside className={styles.missionPromise} aria-labelledby="pilot-contributor-promise">
    <p className={styles.missionEyebrow}>The spirit of every CTG contribution</p>
    <h2 id="pilot-contributor-promise">Celebrate generously. Tell the truth. Respect everyone.</h2>
    <p>We welcome joyful traditions, firsthand memories, helpful corrections, and honest accounts of difficult history. Share what you know, include sources when you can, and treat players, coaches, officials, fans, teams, schools, and conferences with fairness and care.</p>
    <p>Cheer for your school without tearing down another. Personal attacks, put-downs, and deliberately misleading claims don&apos;t belong here. We&apos;re here to celebrate what makes college sports special—and the people who make it so.</p>
   </aside>
   {receipt ? <section className={styles.panel} role="status">
     <h2>Thank you for sharing!</h2>
     <p>Your contribution is now in our private review queue. Please save your tracking link; there is no account to create.</p>
     <p><a href={receipt}>View the private submission status</a></p>
     <button type="button" className={styles.secondaryButton} onClick={()=>setReceipt(null)}>Share another contribution</button>
   </section> : <>
     <section className={styles.panel}>
      <div className={styles.sectionTitle}><span className={styles.step}>01</span><div><h2>What would you like to share?</h2><p>Choose the kind of contribution you have in mind.</p></div></div>
      <div className={styles.options}>
        {choices.map(c=><button key={c.kind} className={styles.option} type="button" aria-pressed={kind===c.kind} onClick={()=>setKind(c.kind)}>
          <span className={styles.optionText}><strong>{c.title}</strong><small>{c.description}</small></span><span aria-hidden="true">→</span>
        </button>)}
      </div>
     </section>
     <form onSubmit={submit} className={styles.panel}>
      <div className={styles.sectionTitle}><span className={styles.step}>02</span><div><h2>Tell us your story</h2><p>Only a few details are required. You do not need an account.</p></div></div>
      <div className={styles.fields}>
       <label className={styles.field}>Pilot invitation code *
        <input name="invite" value={invite} onChange={e=>setInvite(e.target.value)} minLength={20} maxLength={120} autoComplete="off" required />
       </label>
       <label className={styles.field}>School or university *
        <input name="school_name" maxLength={160} required placeholder="e.g., Boise State University"/>
       </label>
       <label className={styles.field}>{kind==="photo"?"Photo location or Experience":"Story or tradition name"}
        <input name="title" maxLength={180} placeholder="A few words are plenty" />
       </label>
       {kind==="correction"&&<label className={styles.field}>Link to the CTG article to correct *
         <input name="proposed_correction_url" type="url" maxLength={600} required placeholder="https://celebratethegame.org/..." />
       </label>}
       <label className={styles.field}>{kind==="correction"?"What should we change, and why?":kind==="photo"?"What does the photograph show?":"Tell us about the tradition"} *
        <textarea name="description" minLength={5} maxLength={6000} required rows={5} placeholder="What happened? Who was there? Why does it matter?" />
       </label>
       <label className={styles.field}>Sources, dates or firsthand recollections (optional)
        <textarea name="evidence_notes" maxLength={4000} rows={3} placeholder="Official sources, old programs, links, personal memories..." />
       </label>
       {kind==="photo"&&<fieldset className={styles.photoBox}>
         <legend>Photograph and permission</legend>
         {!photosEnabled&&<p className={styles.hint}><strong>Photo uploads are not yet accepting submissions.</strong> We&apos;re completing licensing approval and scanning safeguards first.</p>}
         <label className={styles.field}>Choose an original JPEG, PNG or WebP (up to 4 MB) *
          <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" disabled={!photosEnabled} required={photosEnabled}/>
         </label>
         <label className={styles.field}>Photographer or rights holder *
          <input name="rights_holder" maxLength={160} required={photosEnabled} disabled={!photosEnabled}/>
         </label>
         <label className={styles.checkbox}><input type="checkbox" name="has_rights" value="true" disabled={!photosEnabled} required={photosEnabled}/>I am at least 18 and own this image or have authority to license it.</label>
         <label className={styles.checkbox}><input type="checkbox" name="website_license" value="true" disabled={!photosEnabled} required={photosEnabled}/>I grant CTG a nonexclusive website and related editorial-use license. I retain my copyright.</label>
         <label className={styles.checkbox}><input type="checkbox" name="promotional_license" value="true" disabled={!photosEnabled}/>I also authorize related social and promotional uses (optional).</label>
         <label className={styles.field}>Photo credit
           <select name="credit_preference" disabled={!photosEnabled} defaultValue="name">
             <option value="name">Credit my name</option>
             <option value="verified_organization">Credit a verified organization</option>
             <option value="none">No public photographer credit</option>
           </select>
         </label>
         <p className={styles.hint}>Final license text and safeguards for children require separate editorial approval. Images, once enabled, remain quarantined and cannot be published without scanning and human rights review.</p>
       </fieldset>}
       <div className={styles.identity}>
         <h3>A little about you (optional)</h3>
         <label className={styles.field}>Your connection to the school
           <select name="contributor_role" defaultValue=""><option value="">Prefer not to say</option>
             <option value="fan">Fan</option><option value="alumnus">Alumnus/alumna</option>
             <option value="student">Student</option><option value="university_representative">University representative</option>
             <option value="photographer">Photographer</option><option value="other">Other</option>
           </select>
         </label>
         <label className={styles.field}>Name <input name="contributor_name" maxLength={160} /></label>
         <label className={styles.field}>Email address <input name="contributor_email" type="email" maxLength={254}/></label>
         <label className={styles.checkbox}><input type="checkbox" checked={updates} onChange={e=>setUpdates(e.target.checked)}/>You may use this email to request more information. (Automatic email updates are not yet enabled.)</label>
       </div>
       <label className={styles.checkbox}><input type="checkbox" name="mission_attested" checked={missionAgreed} onChange={e=>setMissionAgreed(e.target.checked)} required />I will share truthfully and respectfully, in the spirit of Celebrate The Game.</label>
       {error&&<p role="alert" style={{color:"#9b3b2b"}}>{error}</p>}
       <div className={styles.actions}>
         <button className={styles.primaryButton} type="submit" disabled={saving||!missionAgreed||kind==="photo"&&!photosEnabled}>{saving?"Submitting privately…":"Send to the private review queue →"}</button>
         <span className={styles.hint}>Every contribution requires human editorial review before publication.</span>
       </div>
      </div>
     </form>
   </>}
 </main>;
}
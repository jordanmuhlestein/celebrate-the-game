"use client";

import {useCallback,useEffect,useState} from "react";
import styles from "../theme.module.css";

type PhotoCard={
  photo_id:string;
  school_name:string;
  caption:string;
  original_filename:string;
  created_at:string;
  photographer_name:string;
  photographer_credit:string;
  credit_preference:"named"|"anonymous";
  identifiable_people:boolean;
  identifiable_children:boolean;
  license_version:string;
  editorial_status:string;
  last_reviewed_at:string|null;
};
type PhotoListResponse={photos?:PhotoCard[];error?:string};

/** Entirely within the existing founder /admin dashboard. Only sanitized
 * derivatives that passed independent safety clearance can be requested.
 * No raw quarantine image is ever fetched or shown by this component.
 */
export default function PhotoReview({token}:{token:string}){
  const [photos,setPhotos]=useState<PhotoCard[]>([]);
  const [selected,setSelected]=useState<string|null>(null);
  const [preview,setPreview]=useState<string|null>(null);
  const [filter,setFilter]=useState("awaiting_review");
  const [note,setNote]=useState("");
  const [holdReason,setHoldReason]=useState("privacy_concern");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const [enabled,setEnabled]=useState(false);

  const reload=useCallback(async()=>{
    const response=await fetch("/api/editor/photo-review",{
      headers:{Authorization:`Bearer ${token}`},cache:"no-store",
    });
    if(response.status===503){
      setEnabled(false);
      setPhotos([]);
      return;
    }
    const data=await response.json() as PhotoListResponse;
    if(!response.ok||!Array.isArray(data.photos)){
      throw new Error(data.error||"The cleared photograph queue could not be loaded.");
    }
    setEnabled(true);
    setPhotos(data.photos);
  },[token]);

  useEffect(()=>{
    let active=true;
    queueMicrotask(()=>{void reload().catch(e=>{
      if(active)setError(e instanceof Error?e.message:"Unable to load photographs.");
    });});
    return ()=>{active=false;};
  },[reload]);

  // Never keep private preview data when the founder changes photos, signs
  // out, or removes a photo from review. React owns the Blob URL lifetime.
  useEffect(()=>{
    if(!selected||!enabled)return;
    let active=true;
    const controller=new AbortController();
    let objectUrl:string|null=null;
    queueMicrotask(()=>{
      if(!active)return;
      void fetch("/api/editor/photo-review/"+encodeURIComponent(selected)+"/preview",{
        headers:{Authorization:`Bearer ${token}`},
        cache:"no-store",signal:controller.signal,
      }).then(async response=>{
        if(!response.ok)throw new Error("This private preview is not available.");
        const image=await response.blob();
        if(image.type!=="image/webp" || image.size<12 || image.size>2*1024*1024)
          throw new Error("The cleared photograph preview is invalid.");
        if(!active)return;
        objectUrl=URL.createObjectURL(image);
        setPreview(objectUrl);
      }).catch(e=>{
        if(active){
          setPreview(null);
          setError(e instanceof Error?e.message:"Unable to display a cleared preview.");
        }
      });
    });
    return ()=>{
      active=false;controller.abort();
      if(objectUrl)URL.revokeObjectURL(objectUrl);
      setPreview(null);
    };
  },[selected,enabled,token]);

  async function decide(action:"approve_library"|"needs_follow_up"|"decline"){
    if(!selected||busy||!enabled)return;
    setBusy(true);setError("");setMessage("");
    try{
      const response=await fetch("/api/editor/photo-review",{
        method:"POST",cache:"no-store",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
        body:JSON.stringify({photoId:selected,action,note}),
      });
      const body=await response.json() as {saved?:boolean;error?:string};
      if(!response.ok||body.saved!==true)
        throw new Error(body.error||"The photo decision could not be saved.");
      setNote("");setSelected(null);setPreview(null);
      await reload();
      setMessage("Private decision recorded. No photo has been published.");
    }catch(e){
      setError(e instanceof Error?e.message:"The decision was not recorded.");
    }finally{setBusy(false);}
  }

  async function placeHold() {
    if(!selected||busy||!enabled)return;
    if(!window.confirm(
      "Place this photograph on a one-way safety hold? It will immediately disappear from your review queue. This does not delete evidence or publish anything."
    ))return;
    setBusy(true);setError("");setMessage("");
    try{
      const response=await fetch("/api/editor/photo-hold",{
        method:"POST",cache:"no-store",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
        body:JSON.stringify({photoId:selected,reason:holdReason}),
      });
      const result=await response.json() as {held?:boolean;error?:string};
      if(!response.ok||result.held!==true)
        throw new Error(result.error||"The photograph could not be held.");
      setSelected(null);setPreview(null);setNote("");
      await reload();
      setMessage("Safety hold recorded. The image is excluded from private review; nothing was published or deleted.");
    }catch(e){
      setError(e instanceof Error?e.message:"Unable to record safety hold.");
    }finally{setBusy(false);}
  }

  const visible=photos.filter(p=>filter==="all"||p.editorial_status===filter);
  const current=photos.find(p=>p.photo_id===selected);

  return <section className={styles.panel} aria-label="Founder photograph review">
    <div className={styles.sectionTitle}>
      <span className={styles.step}>PHOTO</span>
      <div>
        <h2>Photographs for editorial review</h2>
        <p>Only separately safety-cleared previews appear here. Originals remain quarantined.</p>
      </div>
    </div>
    {!enabled
      ? <p className={styles.hint}>
          Private photo review is not yet activated. The existing story and correction queue
          continues normally. No image can become public through this section.
        </p>
      : <>
        <div className={styles.actions}>
          <button className={styles.secondaryButton} type="button"
            onClick={()=>void reload().catch(e=>setError(String(e)))}>Refresh photographs</button>
          <span>{photos.filter(p=>p.editorial_status==="awaiting_review").length} cleared photograph(s) awaiting your review</span>
        </div>
        <label className={styles.field}>Review status
          <select value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="awaiting_review">Awaiting review</option>
            <option value="needs_follow_up">Needs follow-up</option>
            <option value="approve_library">Approved for library</option>
            <option value="decline">Declined</option>
            <option value="all">All cleared photographs</option>
          </select>
        </label>
        <div className={styles.queue}>
          {visible.length===0&&<p className={styles.hint}>No cleared photographs in this view.</p>}
          {visible.map(p=><button key={p.photo_id} type="button"
            className={styles.queueItem} aria-pressed={selected===p.photo_id}
            onClick={()=>{
              if(note.trim()&&!window.confirm("Discard unsaved photo review notes?"))return;
              setSelected(p.photo_id);setPreview(null);setError("");setMessage("");setNote("");
            }}>
            <span><strong>{p.school_name}</strong>
              <small>{p.caption.slice(0,140)} · {new Date(p.created_at).toLocaleDateString()}</small>
            </span>
            <span className={styles.status}>{p.editorial_status.replaceAll("_"," ")}</span>
          </button>)}
        </div>
        {current&&<div className={styles.reviewDetail}>
          <h3>{current.school_name}</h3>
          {preview
            ? <img src={preview} alt={current.caption} style={{
                display:"block",maxWidth:"100%",maxHeight:430,objectFit:"contain",
                margin:"12px 0",borderRadius:8,
              }}/>
            : <p className={styles.hint}>Loading authorized, sanitized preview…</p>}
          <p><strong>Caption:</strong> {current.caption}</p>
          <p><strong>Credit:</strong> {current.credit_preference==="anonymous"
            ?"Courtesy of a Celebrate The Game contributor":current.photographer_credit}</p>
          <p><strong>Photographer:</strong> {current.photographer_name} (private)</p>
          <p><strong>People visible:</strong> {current.identifiable_people?"Yes":"No"}</p>
          <p><strong>Children identified:</strong> {current.identifiable_children
            ?"Hold for additional permission review":"No"}</p>
          <p className={styles.hint}>
            Rights version: {current.license_version}. A clearance is not legal verification.
            Check the caption, rights, credit and CTG&apos;s welcoming editorial standards.
            This action does NOT publish the image to the website or social media.
          </p>
          <label className={styles.field}>Private editorial notes
            <textarea value={note} onChange={e=>setNote(e.target.value)}
              maxLength={3000} rows={3}
              placeholder="Questions about rights, school details, caption, or credit"/>
          </label>
          <div className={styles.actions}>
            <button type="button" className={styles.primaryButton} disabled={busy||!preview}
              onClick={()=>void decide("approve_library")}>Approve for private library</button>
            <button type="button" className={styles.secondaryButton} disabled={busy}
              onClick={()=>void decide("needs_follow_up")}>Needs follow-up</button>
            <button type="button" className={styles.secondaryButton} disabled={busy}
              onClick={()=>void decide("decline")}>Decline</button>
          </div>
          <div className={styles.panel} style={{marginTop:18}}>
            <h3>Safety hold</h3>
            <p className={styles.hint}>
              Use this for a privacy complaint, disputed rights, a technical recheck,
              or a content-safety concern. The photograph is restricted immediately.
              Do not use the ordinary editorial queue to investigate suspected
              illegal material; follow the separate incident procedure.
            </p>
            <label className={styles.field}>Reason for precautionary hold
              <select value={holdReason} onChange={e=>setHoldReason(e.target.value)}
                disabled={busy}>
                <option value="privacy_concern">Privacy concern</option>
                <option value="rights_dispute">Disputed rights or photo credit</option>
                <option value="technical_recheck">Technical or screening recheck</option>
                <option value="content_safety_escalation">Escalate a content-safety concern</option>
              </select>
            </label>
            <button type="button" className={styles.secondaryButton} disabled={busy}
              onClick={()=>void placeHold()}>Place on safety hold</button>
            <p className={styles.hint}>
              A precautionary hold is not a verified copyright withdrawal,
              a legal finding, or a deletion. Releasing a hold requires a
              separately authorized review process.
            </p>
          </div>
        </div>}
      </>}
    {error&&<p role="alert" className={styles.previewNotice}>{error}</p>}
    {message&&<p role="status" className={styles.hint}>{message}</p>}
  </section>;
}

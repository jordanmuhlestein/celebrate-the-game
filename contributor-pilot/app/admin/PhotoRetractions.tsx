"use client";

import {useCallback,useEffect,useState} from "react";
import styles from "../theme.module.css";

type Retraction={
  photo_id:string;
  channel:"ctg_website"|"ctg_official_social";
  created_at:string;
  status:"needs_ctg_audit"|"reviewed";
  resolution:null|"not_published"|"removed_from_ctg_owned_channel";
  reviewed_at:string|null;
};
type ResponseData={tasks?:Retraction[];error?:string};

/** Only checks CTG's own channels, not public third-party content. No photo
 * files, withdrawal sender emails or original image URLs enter this UI. */
export default function PhotoRetractions({token}:{token:string}){
  const [tasks,setTasks]=useState<Retraction[]>([]);
  const [enabled,setEnabled]=useState(false);
  const [busy,setBusy]=useState(false);
  const [showAll,setShowAll]=useState(false);
  const [note,setNote]=useState("");
  const [selected,setSelected]=useState<string|null>(null);
  const [resolution,setResolution]=useState("not_published");
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");

  const refresh=useCallback(async()=>{
    const response=await fetch("/api/editor/photo-retractions",{
      headers:{Authorization:`Bearer ${token}`},cache:"no-store",
    });
    if(response.status===503) {
      setEnabled(false);setTasks([]);return;
    }
    const data=await response.json() as ResponseData;
    if(!response.ok||!Array.isArray(data.tasks))
      throw new Error(data.error||"Unable to load photo retraction reviews.");
    setEnabled(true);setTasks(data.tasks);
  },[token]);

  useEffect(()=>{
    let alive=true;
    queueMicrotask(()=>{void refresh().catch(e=>{
      if(alive)setError(e instanceof Error?e.message:"Unable to load retractions.");
    });});
    return ()=>{alive=false;};
  },[refresh]);

  const key=(t:Retraction)=>t.photo_id+":"+t.channel;
  const active=tasks.find(t=>key(t)===selected);
  const pending=tasks.filter(t=>t.status==="needs_ctg_audit");
  const visible=showAll?tasks:pending;

  async function review(){
    if(!active||busy||active.status!=="needs_ctg_audit")return;
    if(!window.confirm(
      resolution==="not_published"
      ? "Confirm you checked that CTG has not used this photograph on this channel?"
      : "Confirm that you manually removed this photo from CTG's own channel? This does not remove third-party reposts."
    ))return;
    setBusy(true);setError("");setMessage("");
    try{
      const response=await fetch("/api/editor/photo-retractions",{
        method:"POST",cache:"no-store",
        headers:{"Content-Type":"application/json",
          Authorization:`Bearer ${token}`},
        body:JSON.stringify({
          photoId:active.photo_id,channel:active.channel,
          resolution,note,
        }),
      });
      const data=await response.json() as {saved?:boolean;error?:string};
      if(!response.ok||data.saved!==true)
        throw new Error(data.error||"CTG retraction review was not saved.");
      setSelected(null);setNote("");
      await refresh();
      setMessage("Review saved. No CTG photo, external post or third-party copy was modified by this action.");
    }catch(e){
      setError(e instanceof Error?e.message:"Unable to save retraction review.");
    }finally{setBusy(false);}
  }

  const channelLabel=(name:string)=>name==="ctg_website"
    ?"CTG website":"Official CTG social accounts";

  return <section className={styles.panel} aria-label="CTG photo withdrawal and retraction reviews">
    <div className={styles.sectionTitle}>
      <span className={styles.step}>RIGHTS</span>
      <div>
        <h2>Photo withdrawals &amp; retraction checks</h2>
        <p>Review CTG-owned website and social-media use after a verified contributor withdrawal.</p>
      </div>
    </div>
    {!enabled
      ? <p className={styles.hint}>
          This private withdrawal queue is not active yet. No public photo withdrawal
          or publication capability has been enabled.
        </p>
      : <>
          <p className={styles.hint}>
            {pending.length} CTG-owned channel check{pending.length===1?"":"s"} awaiting review.
            Photographs are already restricted by their recorded withdrawal;
            this queue does not show or download images.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.secondaryButton}
              onClick={()=>void refresh().catch(e=>setError(String(e)))}>Refresh</button>
            <label><input type="checkbox" checked={showAll}
              onChange={e=>setShowAll(e.target.checked)}/> Show completed</label>
          </div>
          <div className={styles.queue}>
            {visible.length===0&&<p className={styles.hint}>No retraction checks in this view.</p>}
            {visible.map(task=><button key={key(task)} type="button"
              className={styles.queueItem} aria-pressed={key(task)===selected}
              onClick={()=>{
                setSelected(key(task));setNote("");
                setResolution("not_published");setError("");setMessage("");
              }}>
              <span>
                <strong>{channelLabel(task.channel)}</strong>
                <small>Photo ID: {task.photo_id}</small>
              </span>
              <span className={styles.status}>
                {task.status==="needs_ctg_audit"?"Needs CTG audit":"Reviewed"}
              </span>
            </button>)}
          </div>
          {active&&<div className={styles.reviewDetail}>
            <h3>{channelLabel(active.channel)}</h3>
            <p>Photo receipt: <code>{active.photo_id}</code></p>
            {active.status==="reviewed"
              ? <p className={styles.hint}>Already reviewed: {active.resolution}.
                  Recorded {active.reviewed_at?new Date(active.reviewed_at).toLocaleDateString():""}.
                </p>
              : <>
                  <label className={styles.field}>What did you verify?
                    <select value={resolution} onChange={e=>setResolution(e.target.value)}>
                      <option value="not_published">Never used on this CTG-owned channel</option>
                      <option value="removed_from_ctg_owned_channel">Manually removed from CTG-owned channel</option>
                    </select>
                  </label>
                  <label className={styles.field}>Private audit notes
                    <textarea rows={3} maxLength={1000} value={note}
                      onChange={e=>setNote(e.target.value)}
                      placeholder="Where you checked or which CTG-owned post was removed"/>
                  </label>
                  <button type="button" className={styles.primaryButton}
                    disabled={busy} onClick={()=>void review()}>
                    {busy?"Recording review…":"Record CTG-owned use check"}
                  </button>
                  <p className={styles.hint}>
                    This record does not delete posts automatically or erase
                    copies previously downloaded, shared or reposted by others.
                  </p>
                </>}
          </div>}
        </>}
    {error&&<p role="alert">{error}</p>}
    {message&&<p role="status">{message}</p>}
  </section>;
}

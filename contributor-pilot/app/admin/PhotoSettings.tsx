"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "../theme.module.css";

type Mode = "controlled" | "open";
type PhotoSettingsData = {
  mode: Mode;
  paused: boolean;
  weekly_limit: number;
  max_per_submission: number;
  updated_at: string;
};
type SettingsResponse = {
  settings?: PhotoSettingsData;
  canActivate?: boolean;
  error?: string;
};

/**
 * Part of the existing /admin dashboard, not a second application.
 * Server requires the founder's verified Google identity on every request;
 * the client token alone never grants direct database access.
 */
export default function PhotoSettings({token}:{token:string}) {
  const [settings,setSettings]=useState<PhotoSettingsData|null>(null);
  const [mode,setMode]=useState<Mode>("controlled");
  const [paused,setPaused]=useState(true);
  const [canActivate,setCanActivate]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const load=useCallback(async()=>{
    const response=await fetch("/api/editor/photo-settings",{
      cache:"no-store",headers:{Authorization:`Bearer ${token}`}
    });
    const result=await response.json() as SettingsResponse;
    if(!response.ok || !result.settings) {
      throw new Error(result.error||"Photo settings are not available.");
    }
    setSettings(result.settings);
    setMode(result.settings.mode);
    setPaused(result.settings.paused);
    setCanActivate(result.canActivate===true);
  },[token]);

  useEffect(()=>{
    if(!token)return;
    let active=true;
    queueMicrotask(()=>{void load().catch(e=>{
      if(active)setError(e instanceof Error?e.message:"Unable to load photo settings.");
    });});
    return ()=>{active=false;};
  },[token,load]);

  async function save() {
    if(busy || !settings)return;
    setBusy(true);setError("");setMessage("");
    try{
      const response=await fetch("/api/editor/photo-settings",{
        method:"POST",cache:"no-store",
        headers:{"content-type":"application/json",Authorization:`Bearer ${token}`},
        body:JSON.stringify({mode,paused})
      });
      const data=await response.json() as SettingsResponse;
      if(!response.ok || !data.settings) {
        throw new Error(data.error||"Photo settings could not be saved.");
      }
      setSettings(data.settings);
      setMode(data.settings.mode);
      setPaused(data.settings.paused);
      setMessage("Photo submission settings saved. This does not publish any photographs.");
    }catch(e){
      setError(e instanceof Error?e.message:"Photo settings could not be saved.");
    }finally{setBusy(false);}
  }

  const dirty=!!settings&&(mode!==settings.mode || paused!==settings.paused);
  return <section className={styles.panel} aria-label="Photograph submission settings">
    <div className={styles.sectionTitle}>
      <span className={styles.step}>PHOTO</span>
      <div>
        <h2>Photograph submissions</h2>
        <p>Manage fan photographs here, alongside your editorial queue. No separate account or app.</p>
      </div>
    </div>
    {!settings&&<p className={styles.hint}>Photograph intake remains unavailable until settings can be loaded safely.</p>}
    {settings&&<>
      <p className={styles.hint}>
        <strong>Submission status:</strong> {settings.paused?"Paused — no new photographs accepted":"Ready to accept submissions (subject to launch gates)"}.
        The upload feature remains separately disabled until implementation and safety testing are complete.
      </p>
      <fieldset disabled={busy} style={{border:"1px solid #d2d9d4",borderRadius:8,padding:14,margin:"14px 0"}}>
        <legend><strong>Public submission mode</strong></legend>
        <label style={{display:"block",marginBottom:12}}>
          <input type="radio" name="ctg-photo-mode" checked={mode==="controlled"}
            onChange={()=>setMode("controlled")}/>
          {" "}Controlled (B) — three photographs per verified contributor per rolling seven days
        </label>
        <label style={{display:"block"}}>
          <input type="radio" name="ctg-photo-mode" checked={mode==="open"}
            onChange={()=>setMode("open")}/>
          {" "}Open (A) — no weekly contributor quota; anti-spam and safety protections stay enabled
        </label>
      </fieldset>
      <label style={{display:"flex",alignItems:"center",gap:10,margin:"12px 0"}}>
        <input type="checkbox" checked={paused}
          onChange={event=>setPaused(event.target.checked || !canActivate)}/>
        <span><strong>Emergency pause:</strong> stop accepting new photographs</span>
      </label>
      {!canActivate&&<p className={styles.hint}>
        Activation is locked until secure uploads, screening, and founder review pass release checks.
        You can choose B or A now, but you cannot unpause yet.
      </p>}
      <div className={styles.actions}>
        <button className={styles.primaryButton} type="button"
          onClick={()=>void save()} disabled={!dirty||busy}>
          {busy?"Saving…":"Save photo settings"}
        </button>
        {dirty&&<button className={styles.secondaryButton} type="button"
          disabled={busy} onClick={()=>{
            setMode(settings.mode);setPaused(settings.paused);setError("");setMessage("");
          }}>Discard changes</button>}
      </div>
    </>}
    {error&&<p role="alert" className={styles.previewNotice}>{error}</p>}
    {message&&<p role="status" className={styles.hint}>{message}</p>}
    <p className={styles.hint}>Approving a photo later will add it to the private editorial library, not publish it automatically.</p>
  </section>;
}

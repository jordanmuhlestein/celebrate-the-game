"use client";

import {useEffect,useState} from "react";
import styles from "./Contribute.module.css";

/**
 * UI is intentionally disabled by default. Set the PUBLIC UI flag only after
 * the independently gated server email endpoint is tested and enabled.
 * Even a verified address cannot submit an image without the separate
 * upload/safety go-live approval.
 */
export default function PhotoEmailStep() {
  const [address,setAddress]=useState("");
  const [busy,setBusy]=useState(false);
  const [verified,setVerified]=useState(false);
  const [message,setMessage]=useState("");

  useEffect(()=>{
    let active=true;
    void fetch("/api/contribute/photo-email/status",{
      method:"POST",cache:"no-store",
    }).then(async response=>{
      if(!response.ok) return;
      const result=await response.json() as {verified?:boolean};
      if(active)setVerified(result.verified===true);
    }).catch(()=>{ /* No public submission permitted while offline. */ });
    return ()=>{active=false;};
  },[]);

  async function request() {
    if(busy)return;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setBusy(true);setMessage("");
    try {
      const response=await fetch("/api/contribute/photo-email/request",{
        method:"POST",cache:"no-store",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email:address}),
      });
      const result=await response.json() as {message?:string;error?:string};
      if(!response.ok) throw new Error(result.error||"Email verification is unavailable.");
      setMessage(result.message||"Check your email for a verification link.");
    }catch(error) {
      setMessage(error instanceof Error?error.message:"Unable to send a verification email.");
    }finally{setBusy(false);}
  }

  return <section className={styles.photoDraftCard} aria-label="Verify your email address">
    <h3>Email verification</h3>
    {verified
      ? <p role="status">✓ Your email is verified for this browser. Photographs remain unpublished until editorial approval.</p>
      : <div>
          <label className={styles.field}>
            <span>Your email address</span>
            <input type="email" required autoComplete="email"
              value={address} maxLength={254}
              onChange={event=>setAddress(event.target.value)}
              placeholder="you@example.com"/>
          </label>
          <button className={styles.photoDraftRemove} type="button" onClick={()=>void request()} disabled={busy}>
            {busy?"Sending verification…":"Email me a verification link"}
          </button>
          <p className={styles.photoDraftFine}>
            No account or password required. The link expires in 20 minutes.
            Verification is necessary but does not upload a photograph.
          </p>
        </div>}
    {message&&<p role="status" aria-live="polite">{message}</p>}
  </section>;
}

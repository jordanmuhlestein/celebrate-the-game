"use client";

import {useState} from "react";
import PhotoEmailStep from "../PhotoEmailStep";
import styles from "../Contribute.module.css";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function PhotoWithdrawForm(){
  const [photoId,setPhotoId]=useState("");
  const [reason,setReason]=useState("");
  const [working,setWorking]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");

  async function submit(){
    if(working)return;
    setMessage("");setError("");
    const id=photoId.trim();
    if(!UUID.test(id)) {
      setError("Please enter the photo receipt ID shown when the photograph was submitted.");
      return;
    }
    setWorking(true);
    try{
      const response=await fetch("/api/contribute/photo/withdraw",{
        method:"POST",cache:"no-store",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({photoId:id,reason:reason.trim()}),
      });
      const data=await response.json() as {
        acknowledged?:boolean;message?:string;error?:string
      };
      if(!response.ok||data.acknowledged!==true)
        throw new Error(data.error||"Unable to process your photo withdrawal request.");
      setMessage(data.message||"Your photo withdrawal request was received.");
    }catch(err){
      setError(err instanceof Error?err.message:"Unable to submit your request.");
    }finally{setWorking(false);}
  }

  return <section aria-label="Withdraw a contributed photograph">
    <PhotoEmailStep />
    <div className={styles.photoDraftCard}>
      <h2>Request that CTG stop using a photograph</h2>
      <p className={styles.photoDraftFine}>
        Verify the same email address used to contribute this photograph.
        Then enter its individual photo receipt ID. We will not disclose
        whether another contributor&apos;s photo exists.
      </p>
      <label className={styles.field}>
        <span>Photo receipt ID</span>
        <input value={photoId} maxLength={60}
          onChange={e=>setPhotoId(e.target.value)}
          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"/>
      </label>
      <label className={styles.field}>
        <span>Reason (optional; private)</span>
        <textarea value={reason} maxLength={500} rows={3}
          onChange={e=>setReason(e.target.value)}
          placeholder="Tell us about your request, if you'd like."/>
      </label>
      <button className={styles.photoDraftRemove}
        type="button" disabled={working} onClick={()=>void submit()}>
        {working?"Submitting privately…":"Request withdrawal"}
      </button>
      {error&&<p role="alert" className={styles.submissionError}>{error}</p>}
      {message&&<p role="status" className={styles.photoDraftFine}>{message}</p>}
      <p className={styles.photoDraftFine}>
        When a request matches the verified submission email, CTG immediately
        blocks new use and checks its own website and official social accounts.
        We cannot undo third-party reposts or past downloads.
        If you no longer use the submission email, contact
        {" "}<a href="mailto:cheers@celebratethegame.org">
          cheers@celebratethegame.org
        </a> for assistance.
      </p>
    </div>
  </section>;
}

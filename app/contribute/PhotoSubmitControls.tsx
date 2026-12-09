"use client";

import {useRef,useState} from "react";
import {PHOTO_PERMISSION_VERSION} from "@/lib/contributions/photo-permissions";
import styles from "./Contribute.module.css";

type PhotoForUpload={
  id:string;file:File;photographer:string;credit:string;
  anonymous:boolean;isPhotographer:boolean;authorizedAgent:boolean;
  people:boolean;children:boolean;agrees:boolean;
};
type PrivateUpload={photoId:string;signedUrl:string};

/** Parent contribution page owns the school/story form. This isolated
 * component provides the staged photo-only upload controls. No form nesting.
 * It is NOT rendered unless the separately approved public UI flag is enabled.
 */
export default function PhotoSubmitControls({photos}:{photos:PhotoForUpload[]}) {
  const [school,setSchool]=useState("");
  const [captions,setCaptions]=useState<Record<string,string>>({});
  const [completed,setCompleted]=useState<string[]>([]);
  const pendingReceipts=useRef(new Map<string,string>());
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const waiting=photos.filter(p=>!completed.includes(p.id));
  async function submit() {
    if(busy)return;
    setError("");setMessage("");
    if(school.trim().length<2 || school.trim().length>160) {
      setError("Please enter the school associated with these photographs.");
      return;
    }
    if(!waiting.length)return;
    for(const photo of waiting){
      const caption=(captions[photo.id]||"").trim();
      if(!photo.agrees || !photo.photographer.trim() ||
        (!photo.isPhotographer && !photo.authorizedAgent) ||
        (!photo.anonymous && !photo.credit.trim()) ||
        caption.length<5 || caption.length>1000) {
        setError("Complete a caption, credit and rights agreement for each photograph.");
        return;
      }
    }
    setBusy(true);
    try{
      for(const photo of waiting){
        let receiptId=pendingReceipts.current.get(photo.id);
        if(receiptId===undefined){
          const consent={
            photoId:photo.id,permissionVersion:PHOTO_PERMISSION_VERSION,
            photographerName:photo.photographer.trim(),
            creditPreference:photo.anonymous?"anonymous":"named",
            photographerCredit:photo.anonymous?"":photo.credit.trim(),
            rightsDeclaration:photo.isPhotographer?"creator":"authorized_agent",
            writtenAuthorizationConfirmed:!photo.isPhotographer && photo.authorizedAgent,
            websiteEditorial:true,officialSocialMedia:true,
            identifiablePeople:photo.people||photo.children,
            identifiableChildren:photo.children,consentAttested:true,
          };
          const requested=await fetch("/api/contribute/photo/upload-intent",{
            method:"POST",cache:"no-store",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({consent,mimeType:photo.file.type,
              sizeBytes:photo.file.size,filename:photo.file.name,
              schoolName:school.trim(),caption:(captions[photo.id]||"").trim()}),
          });
          const intent=await requested.json() as {upload?:PrivateUpload;error?:string};
          if(!requested.ok || !intent.upload) {
            throw new Error(intent.error||"Private photo uploads are not available yet.");
          }
          const signed=new URL(intent.upload.signedUrl);
          if(signed.protocol!=="https:" || !signed.hostname.endsWith(".supabase.co") ||
            !signed.pathname.includes("/object/upload/sign/ctg-fan-photo-quarantine/") ||
            !signed.searchParams.has("token")) {
            throw new Error("The private storage authorization is invalid.");
          }
          const stored=await fetch(signed.toString(),{
            method:"PUT",body:photo.file,headers:{"Content-Type":photo.file.type},
            credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",
          });
          if(!stored.ok) {
            throw new Error("Private storage was unable to receive this photo.");
          }
          receiptId=intent.upload.photoId;
          pendingReceipts.current.set(photo.id,receiptId);
        }
        const finished=await fetch("/api/contribute/photo/finalize",{
          method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({photoId:receiptId}),
        });
        const receipt=await finished.json() as {received?:boolean;error?:string};
        if(!finished.ok || receipt.received!==true) {
          throw new Error(receipt.error||"The private photo receipt is not complete.");
        }
        pendingReceipts.current.delete(photo.id);
        setCompleted(old=>[...old,photo.id]);
      }
      setMessage("Thanks! Your photos are in a private safety queue and have not been published.");
    }catch(e){
      setError(e instanceof Error?e.message:"The photograph could not be submitted.");
    }finally{setBusy(false);}
  }

  return <div className={styles.photoDraftCard} aria-label="Submit photographs privately">
    <h3>Submit for private editorial review</h3>
    <p className={styles.photoDraftFine}>
      A verified email is required. Photos remain private until safety and rights reviews
      are complete. We cannot guarantee that any submitted photograph will be published.
    </p>
    <label className={styles.field}>
      <span>School associated with these photographs</span>
      <input value={school} maxLength={160}
        onChange={e=>setSchool(e.target.value)}
        placeholder="e.g., Brigham Young University"/>
    </label>
    {waiting.map(photo=><label className={styles.field} key={photo.id}>
      <span>Caption for {photo.file.name.slice(0,80)}</span>
      <textarea rows={2} maxLength={1000}
        value={captions[photo.id]||""}
        onChange={e=>setCaptions(old=>({...old,[photo.id]:e.target.value}))}
        placeholder="Describe the place, tradition, or moment"/>
    </label>)}
    {completed.length>0&&<div className={styles.photoDraftFine}>
      <p>{completed.length} photograph{completed.length===1?"":"s"} privately received.
        Save each individual receipt ID below. It helps us verify future
        withdrawal requests; the ID by itself is not proof of ownership.</p>
      {completed.map(id=><p key={id}>
        <strong>Photo receipt:</strong> <code>{id}</code>{" "}
        <button type="button" className={styles.photoDraftRemove}
          onClick={()=>void navigator.clipboard.writeText(id)}>
          Copy receipt ID
        </button>
      </p>)}
      <p>To request that CTG stop using a photograph, visit{" "}
        <a href="/contribute/withdraw-photo">photo withdrawal</a>.
        Verify the same email address used to submit it.
      </p>
    </div>}
    {waiting.length>0&&<button type="button" disabled={busy}
      className={styles.photoDraftRemove} onClick={()=>void submit()}>
      {busy?"Sending privately…":"Submit photographs for review"}
    </button>}
    {error&&<p role="alert" className={styles.submissionError}>{error}</p>}
    {message&&<p role="status" className={styles.photoDraftFine}>{message}</p>}
  </div>;
}

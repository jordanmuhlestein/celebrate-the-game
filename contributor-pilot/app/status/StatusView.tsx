"use client";
import {useEffect,useState} from "react";
import styles from "../theme.module.css";

type Receipt={status:string;received_at:string;updated_at:string};
export default function StatusView(){
 const [receipt,setReceipt]=useState<Receipt|null>(null);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(true);
 useEffect(()=>{
  const params=new URLSearchParams(window.location.hash.replace(/^#/,""));
  const token=params.get("token");
  if(!token){setError("This page needs a private tracking link.");setBusy(false);return;}
  // Remove the secret from the address bar after reading it.
  window.history.replaceState(null,"",window.location.pathname);
  void fetch("/api/status",{method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({token}),cache:"no-store"})
   .then(async r=>{const body=await r.json();if(!r.ok)throw new Error(body.error||"Not found");setReceipt(body);})
   .catch(e=>setError(e instanceof Error?e.message:"Status unavailable."))
   .finally(()=>setBusy(false));
 },[]);
 return <main className={styles.page}>
  <header className={styles.hero}><span className={styles.eyebrow}>CTG · PRIVATE SUBMISSION STATUS</span>
    <h1>Your school's story <em>matters.</em></h1>
    <p>Thank you for helping fans appreciate the people, places and traditions behind college sports.</p>
  </header>
  <section className={styles.panel}>
    {busy&&<p>Checking your private contribution status…</p>}
    {error&&<p role="alert">{error}</p>}
    {receipt&&<><h2>Current status: {receipt.status.replaceAll("_"," ")}</h2>
      <p>Received {new Date(receipt.received_at).toLocaleString()}.</p>
      <p className={styles.hint}>All submissions are privately reviewed. Approval for drafting does not guarantee publication.</p>
    </>}
  </section>
 </main>;
}

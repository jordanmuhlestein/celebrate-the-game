"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type State = "verifying" | "verified" | "error";

export default function VerifyPhotographEmail() {
  const [state,setState]=useState<State>("verifying");
  const [message,setMessage]=useState("Checking your email verification link…");
  const started=useRef(false);

  useEffect(()=>{
    if(started.current)return;
    started.current=true;
    const params=new URLSearchParams(window.location.hash.replace(/^#/,""));
    const token=params.get("token");
    // Drop the secret from visible browser history immediately.
    window.history.replaceState(null,"",window.location.pathname);
    if(!token) {
      queueMicrotask(()=>{
        setState("error");
        setMessage("This email verification link is missing its code.");
      });
      return;
    }
    void fetch("/api/contribute/photo-email/verify",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      cache:"no-store",
      body:JSON.stringify({token}),
    }).then(async response=>{
      const data=await response.json() as {verified?:boolean;error?:string;message?:string};
      if(!response.ok || data.verified!==true) {
        throw new Error(data.error||"We couldn't verify this link.");
      }
      setState("verified");
      setMessage("Your email has been verified. Thank you for helping Celebrate The Game!");
    }).catch(error=>{
      setState("error");
      setMessage(error instanceof Error?error.message:"We couldn't verify this link.");
    });
  },[]);

  return <main style={{maxWidth:650,margin:"60px auto",padding:24}}>
    <p style={{letterSpacing:2,textTransform:"uppercase",fontSize:12}}>Celebrate The Game</p>
    <h1 style={{fontFamily:"Georgia,serif"}}>Verify your email</h1>
    <p role="status" aria-live="polite">{message}</p>
    {state==="verified"&&<p>Email verification alone does not submit a photograph. You can return to the contribution page when fan photographs open.</p>}
    {state==="error"&&<p>For security, verification links can be used only once and expire after 20 minutes.</p>}
    {state==="verified"&&process.env.NEXT_PUBLIC_CTG_PHOTO_WITHDRAW_UI_ENABLED==="1"&&
      <p><Link href="/contribute/withdraw-photo">Return to photo withdrawal</Link></p>}
    <p><Link href="/contribute">Return to contributions</Link></p>
  </main>;
}

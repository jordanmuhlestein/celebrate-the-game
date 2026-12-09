"use client";

import { createClient } from "@supabase/supabase-js";
import { useEffect, useMemo, useState } from "react";
import { rehearsalKey, rehearsalOrigin, rehearsalSupabase } from "../../lib/founder-rehearsal";

export default function FounderRehearsal() {
  const client = useMemo(() => rehearsalKey
    ? createClient(rehearsalSupabase, rehearsalKey, { auth: { detectSessionInUrl: true, flowType: "pkce" } })
    : null, []);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!client || window.location.origin !== rehearsalOrigin) return;
    const controller = new AbortController();
    async function check() {
      const { data, error } = await client!.auth.getSession();
      if (error) { setStatus("Google sign-in could not be completed."); return; }
      if (!data.session) return;
      const res = await fetch("/api/rehearsal/founder", {
        cache: "no-store", signal: controller.signal,
        headers: { Authorization: "Bearer " + data.session.access_token },
      });
      const result = await res.json();
      setStatus(res.ok && result.founderVerified === true
        ? "Founder verified. Public photo intake is paused and the review queue is empty."
        : result.error || "Founder verification failed.");
    }
    void check().catch(() => { if (!controller.signal.aborted) setStatus("Founder verification is temporarily unavailable."); });
    return () => controller.abort();
  }, [client]);
  async function signIn() {
    if (!client || window.location.origin !== rehearsalOrigin) return;
    const { error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: rehearsalOrigin + "/admin", queryParams: { prompt: "select_account" } },
    });
    if (error) setStatus("Google sign-in could not start.");
  }
  return <main>
    <h1>CTG founder sign-in rehearsal</h1>
    <button type="button" disabled={!client} onClick={() => void signIn()}>Sign in with Google</button>
    <p role="status">{status}</p>
  </main>;
}

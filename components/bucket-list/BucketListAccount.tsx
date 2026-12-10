"use client";

import { useEffect, useState } from "react";
import { refreshBucketList, signInToBucketList, signOutOfBucketList, startBucketListAccount, useBucketListAccount } from "./store";

export function BucketListAccountSession() {
  useEffect(startBucketListAccount, []);
  return null;
}

export default function BucketListAccount() {
  const { state, message } = useBucketListAccount();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function act(action: () => Promise<boolean>, failure: string) {
    setBusy(true);
    setError("");
    try {
      if (!await action()) setError(failure);
    } catch {
      setError(failure);
    } finally {
      setBusy(false);
    }
  }

  if (state === "disabled") return null;

  return <section aria-label="Bucket list account" className="space-y-2 rounded border p-4">
    {state === "loading" && <p role="status">Checking your bucket list account…</p>}
    {state === "guest" && <>
      <p>Sign in to bring your list with you across devices.</p>
      <button type="button" disabled={busy} className="rounded border px-3 py-2" onClick={() => void act(signInToBucketList, "Google sign-in could not start. Try again.")}>Continue with Google</button>
    </>}
    {state === "connected" && <p>Your bucket list syncs when you sign in on another device.</p>}
    {state === "error" && <button type="button" disabled={busy} className="mr-4 underline" onClick={() => void act(async () => { await refreshBucketList(true); return true; }, "Sync could not restart.")}>Retry sync</button>}
    {(state === "connected" || state === "error") && <button type="button" disabled={busy} className="underline" onClick={() => void act(signOutOfBucketList, "Could not sign out. Try again.")}>Sign out</button>}
    {(message || error) && <p role="status">{error || message}</p>}
  </section>;
}

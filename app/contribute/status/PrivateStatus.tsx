"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./status.module.css";

type StatusData = { status: string; received_at?: string; updated_at?: string };
const labels: Record<string, string> = {
  received: "Received — awaiting review",
  research: "We're checking the details",
  needs_information: "More information requested",
  approved_for_draft: "Approved for editorial drafting",
  declined: "Not selected for publication",
  published: "Published after editorial review",
  quarantined: "Under administrative review",
};
export default function PrivateStatus() {
  const [status, setStatus] = useState<StatusData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Hash fragments never leave the browser in an HTTP request or server log.
    const token = new URLSearchParams(window.location.hash.slice(1)).get("token") || "";
    if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) {
      void Promise.resolve().then(() => {
        setError("This tracking link is missing or invalid.");
        setLoading(false);
      });
      return;
    }
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await fetch("/api/contribute/status", {
          method: "POST", credentials: "same-origin", cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }), signal: controller.signal,
        });
        const result = await response.json();
        if (!response.ok || typeof result?.status !== "string") {
          throw new Error(result?.error || "We couldn't find this contribution.");
        }
        if (!controller.signal.aborted) setStatus(result as StatusData);
      } catch (issue) {
        if (!controller.signal.aborted) setError(issue instanceof Error ? issue.message : "The status is unavailable.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);
  return <div className={styles.card} aria-live="polite">
    {loading ? <p>Checking your private contribution status…</p> :
      error ? <><h2>Status unavailable</h2><p role="alert">{error}</p></> :
      status ? <>
        <p className={styles.eyebrow}>Our latest update</p>
        <h2>{labels[status.status] || "Under editorial review"}</h2>
        <p>Every submission is evaluated privately. Approval for drafting does not mean the contribution has been published.</p>
        <p className={styles.fine}>Tracking links expire after 30 days. Your personal information is never shown here.</p>
      </> : <p>We couldn&apos;t check this contribution.</p>}
    <Link href="/contribute">Return to the Contribute page</Link>
  </div>;
}

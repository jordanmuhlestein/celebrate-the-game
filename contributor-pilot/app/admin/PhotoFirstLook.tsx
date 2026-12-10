"use client";

import Image from "next/image";
import {useEffect, useState} from "react";
import styles from "../theme.module.css";

type Candidate = {photo_id: string; created_at: string};
type Decision = "clear" | "reject" | "hold";
const endpoint = "/api/editor/photo-first-look";

export default function PhotoFirstLook({token}: {token: string}) {
  const [photos, setPhotos] = useState<Candidate[]>([]);
  const [selected, select] = useState("");
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [heldId, setHeldId] = useState("");
  const [receipt, setReceipt] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetch(endpoint, {headers: {Authorization: `Bearer ${token}`}, signal: controller.signal})
      .then(async response => {
        if (response.ok && !controller.signal.aborted) {
          const data = await response.json();
          if (!controller.signal.aborted) {
            setPhotos(data.photos);
            setVisible(true);
          }
        }
      }).catch(() => {});
    return () => controller.abort();
  }, [token]);

  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    let url = "";
    void fetch(endpoint + "?photoId=" + selected, {
      headers: {Authorization: `Bearer ${token}`}, signal: controller.signal,
    }).then(async response => {
      if (!response.ok) throw new Error("Preview unavailable.");
      const image = await response.blob();
      if (!controller.signal.aborted) {
        url = URL.createObjectURL(image);
        setPreview(url);
      }
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("Preview unavailable.");
    });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [selected, token]);

  async function decide(action: Decision) {
    const photoId = selected;
    if (!photoId || busy) return;
    setBusy(true);
    if (action === "hold") {
      setPreview("");
      select("");
    }
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {Authorization: `Bearer ${token}`, "Content-Type": "application/json"},
        body: JSON.stringify({photoId, action}),
      });
      if (!response.ok || (await response.json()).saved !== true) throw new Error();
      setPhotos(current => current.filter(photo => photo.photo_id !== photoId));
      setPreview("");
      select("");
      if (action === "hold") setHeldId(photoId);
      setStatus(action === "hold" ? `Safety hold recorded. Case reference ${photoId}.` : "Decision recorded.");
    } catch {
      setStatus(`Decision could not be confirmed for ${photoId}. Reload and verify before retrying.`);
    } finally {
      setBusy(false);
    }
  }

  async function recordReport() {
    setBusy(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {Authorization: `Bearer ${token}`, "Content-Type": "application/json"},
        body: JSON.stringify({photoId: heldId, action: "record-test-report", receipt}),
      });
      if (!response.ok) throw new Error();
      setStatus("Simulated reporting confirmation recorded.");
      setHeldId("");
      setReceipt("");
    } catch {
      setStatus("The simulated confirmation was not recorded. Use a reference beginning with TEST-.");
    } finally {
      setBusy(false);
    }
  }

  if (!visible) return null;
  return <section className={styles.panel} aria-label="Restricted photo first look">
    <h2>Restricted photo first look</h2>
    <p>Staging rehearsal. Open one synthetic photo at a time.</p>
    <div className={styles.actions}>
      {photos.map(photo => <button className={styles.secondaryButton} key={photo.photo_id}
        type="button" disabled={busy || selected === photo.photo_id} onClick={() => {
          setPreview("");
          setStatus("");
          select(photo.photo_id);
        }}>Open {photo.photo_id.slice(0, 8)}</button>)}
      {photos.length === 0 && <p>No photos awaiting first look.</p>}
    </div>
    {selected && <>
      {preview && <Image unoptimized width={640} height={420} src={preview} alt="Restricted first-look preview" style={{maxWidth: "100%", maxHeight: 420, width: "auto", height: "auto"}}/>}
      <div className={styles.actions}>
        <button type="button" disabled={busy || !preview} onClick={() => void decide("clear")}>Clear for editorial review</button>
        <button type="button" disabled={busy || !preview} onClick={() => void decide("reject")}>Reject</button>
        <button type="button" disabled={busy} onClick={() => void decide("hold")}>Place safety hold</button>
      </div>
    </>}
    {heldId && <form onSubmit={event => {event.preventDefault(); void recordReport();}}>
      <label className={styles.field}>Simulated CyberTipline confirmation
        <input value={receipt} maxLength={69} placeholder="TEST-1234"
          onChange={event => setReceipt(event.target.value)} required/>
      </label>
      <button type="submit" disabled={busy}>Record test confirmation</button>
    </form>}
    <p role="status">{status}</p>
    <details>
      <summary>How to report suspected child sexual exploitation</summary>
      <ol>
        <li>Place a safety hold and record the case reference and facts already observed. Leave the original in restricted storage and avoid extra copies.</li>
        <li>For an apparent covered offense, report to the NCMEC CyberTipline as soon as reasonably possible using the provider reporting channel. A staging rehearsal uses a simulated receipt.</li>
        <li>Record the report confirmation in the restricted incident record. Preserve reported contents and related evidence securely for one year from submission under the provider procedure.</li>
      </ol>
      <ul>
        <li><a href="https://report.cybertip.org/">NCMEC CyberTipline</a></li>
        <li><a href="mailto:espteam@ncmec.org">NCMEC provider registration and reporting guidance</a>. Keep case material out of ordinary email.</li>
        <li><a href="https://uscode.house.gov/us/usc/t18/s2258A/">18 U.S.C. § 2258A</a></li>
      </ul>
    </details>
  </section>;
}

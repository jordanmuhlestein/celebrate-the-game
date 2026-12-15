"use client";

import { useState, type FormEvent } from "react";
import styles from "../Contribute.module.css";

const VERSION = "ctg-email-photo-v1";
const TERMS = "I grant Celebrate The Game a nonexclusive, royalty-free license to display this specific photograph on celebratethegame.org for editorial purposes and to resize or crop it for that use. I retain copyright if I own it. This license does not cover social posts, advertising, merchandise, resale, or sublicensing. I confirm that I own the photograph or have written authority to grant this license, and that I have any permissions required to share it and authorize this use. Celebrate The Game may decline the photograph. I may request removal by replying to the invitation.";

export default function PhotoPermission() {
  const [record, setRecord] = useState("");
  const [copied, setCopied] = useState(false);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const required = ["reference", "filename", "description", "name", "credit", "rights", "people", "minors"];
    if (required.some(key => !value(key)) || data.get("accept") !== "on") return;
    setCopied(false);
    setRecord([
      "Celebrate The Game photo permission",
      `Terms version: ${VERSION}`,
      `Invitation reference: ${value("reference")}`,
      `Attachment filename: ${value("filename")}`,
      `Photo description: ${value("description")}`,
      `Signed by: ${value("name")}`,
      `Public credit: ${value("credit")}`,
      `Rights basis: ${value("rights")}`,
      `Identifiable people: ${value("people")}`,
      `Identifiable minors: ${value("minors")}`,
      "",
      TERMS,
      "",
      "By sending this record with the named attachment, I accept the terms above for that photo.",
    ].join("\n"));
  }

  return <main className={styles.fields} style={{maxWidth: 780, margin: "2rem auto", padding: "0 1rem"}}>
    <h1>Permission to share a photo</h1>
    <p>Use this form after CTG invites you to share a photo. Complete it once per photo. Reply to your invitation with one attachment and its permission record.</p>
    <form className={styles.fields} onSubmit={prepare} onChange={() => { setRecord(""); setCopied(false); }}>
      <label className={styles.field}>Invitation reference<input name="reference" required maxLength={80} pattern="[A-Za-z0-9-]+" /></label>
      <label className={styles.field}>Exact attachment filename<input name="filename" required maxLength={180} /></label>
      <label className={styles.field}>Brief description of the photo<input name="description" required maxLength={240} /></label>
      <label className={styles.field}>Your full name<input name="name" required autoComplete="name" maxLength={160} /></label>
      <label className={styles.field}>Public photo credit<input name="credit" required maxLength={160} placeholder="Enter a credit or write Anonymous" /></label>
      <label className={styles.field}>Your authority to license this photo<select name="rights" required defaultValue="">
        <option value="">Choose one</option><option>I own the copyright</option><option>I have written authority from the rights holder</option>
      </select></label>
      <label className={styles.field}>Are any people identifiable?<select name="people" required defaultValue="">
        <option value="">Choose one</option><option>No</option><option>Yes</option><option>Unsure</option>
      </select></label>
      <label className={styles.field}>Are any minors identifiable?<select name="minors" required defaultValue="">
        <option value="">Choose one</option><option>No</option><option>Yes</option><option>Unsure</option>
      </select></label>
      <h2>Photo license</h2>
      <p>{TERMS}</p>
      <label className={styles.checkLabel}><input name="accept" required type="checkbox" /> I accept these terms for this photo.</label>
      <button className={styles.submitPreview} type="submit">Prepare permission record</button>
    </form>
    {record && <section className={styles.fields} aria-label="Prepared permission record">
      <h2>Your permission record</h2>
      <p>Copy this record into your reply to the invitation and attach the photo named above.</p>
      <label className={styles.field}>Permission record<textarea rows={9} value={record} readOnly /></label>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(record); setCopied(true); }
        catch { setCopied(false); }
      }}>Copy record</button>
      <span role="status">{copied ? "Permission record copied." : "You can also select and copy the text above."}</span>
    </section>}
  </main>;
}

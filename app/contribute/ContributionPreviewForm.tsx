"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./Contribute.module.css";
import PhotoContributionDraft from "./PhotoContributionDraft";

type Kind = "story" | "correction" | "photo";
const kinds: { value: Kind; title: string; summary: string; symbol: string }[] = [
  { value: "story", title: "A tradition or story", summary: "An Experience, a memory, a song, or a moment worth remembering.", symbol: "✦" },
  { value: "correction", title: "A helpful correction", summary: "A detail we should verify, clarify, or get right.", symbol: "✓" },
  { value: "photo", title: "A photograph", summary: "Not accepting photo files yet. Learn what’s coming.", symbol: "▧" },
];
function startKind(value: string | null): Kind {
  return value === "correction" || value === "photo" ? value : "story";
}
function prefilled(value: string | null, max: number) {
  return (value ?? "").trim().slice(0, max);
}
function ctgArticle(value: string | null) {
  if (!value) return "";
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" || !["celebratethegame.org", "www.celebratethegame.org"].includes(u.hostname) ||
        u.port || u.username || u.password || !/^\/(schools|experiences|rivalries|conferences|about)(\/|$)/.test(u.pathname)) return "";
    u.hash = "";
    return u.href.slice(0, 600);
  } catch { return ""; }
}

export default function ContributionPreviewForm({ intakeEnabled = false }: { intakeEnabled?: boolean }) {
  const params = useSearchParams();
  const [kind, setKind] = useState<Kind>(() => startKind(params.get("type")));
  const [updates, setUpdates] = useState(false);
  const [agrees, setAgrees] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<string | null>(null);
  const school = prefilled(params.get("school"), 160);
  const article = ctgArticle(params.get("article"));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!intakeEnabled || kind === "photo" || busy) return;
    setError("");
    setBusy(true);
    const element = event.currentTarget;
    try {
      const data = new FormData(element);
      const payload = {
        kind,
        school_name: String(data.get("school_name") || ""),
        title: String(data.get("title") || ""),
        description: String(data.get("description") || ""),
        evidence_notes: String(data.get("evidence_notes") || ""),
        proposed_correction_url: kind === "correction" ? String(data.get("article_url") || "") : null,
        contributor_role: String(data.get("contributor_role") || ""),
        contributor_name: String(data.get("contributor_name") || ""),
        contributor_email: String(data.get("contributor_email") || ""),
        email_updates_opt_in: updates,
        mission_attested: agrees,
        website_url: String(data.get("website_url") || ""),
      };
      const response = await fetch("/api/contribute", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), credentials: "same-origin", cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok || result?.received !== true || typeof result?.statusUrl !== "string") {
        throw new Error(result?.error || "We couldn't receive your contribution.");
      }
      if (!/^\/contribute\/status#token=[A-Za-z0-9_-]{40,60}$/.test(result.statusUrl)) {
        throw new Error("The private tracking link could not be created.");
      }
      setReceipt(result.statusUrl);
      element.reset();
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Please try again.");
    } finally { setBusy(false); }
  }

  if (receipt) {
    return <div className={styles.receipt} role="status">
      <span className={styles.receiptMark} aria-hidden="true">✓</span>
      <h2>Thank you for sharing!</h2>
      <p>Your contribution is safely in our private editorial review queue. Every contribution is reviewed before it can be published.</p>
      <p><strong>Keep your private tracking link:</strong> it lets you check your submission&apos;s status without an account. The link is private, so please save it somewhere safe.</p>
      <Link href={receipt} className={styles.receiptLink}>See your submission status <span aria-hidden="true">↗</span></Link>
      <button className={styles.resetButton} type="button" onClick={() => { setReceipt(null); setAgrees(false); setUpdates(false); }}>Share another contribution</button>
    </div>;
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <fieldset className={styles.choiceGroup}>
        <legend className={styles.formLegend}>Choose what you&apos;d like to contribute</legend>
        <div className={styles.choices}>
          {kinds.map((item) => (
            <button key={item.value} type="button" aria-pressed={kind === item.value}
              className={styles.choice + (kind === item.value ? " " + styles.selected : "")}
              onClick={() => { setKind(item.value); setError(""); }}>
              <span className={styles.choiceSymbol} aria-hidden="true">{item.symbol}</span>
              <span className={styles.choiceText}><strong>{item.title}</strong><small>{item.summary}</small></span>
              <span className={styles.choiceIndicator} aria-hidden="true">{kind === item.value ? "●" : "○"}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {kind === "photo" ? (
        <section className={styles.photoNotice} role="status" aria-labelledby="photo-availability-title">
          {process.env.NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED === "1" &&
           process.env.NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED === "1" ? (
            <>
              <h3 id="photo-availability-title">Private photograph submission pilot</h3>
              <PhotoContributionDraft />
            </>
          ) : (<>
          <h3 id="photo-availability-title">Photograph submissions are not open yet.</h3>
          <p>
            We&apos;re finishing private image uploads, contributor permissions, and safety review
            before accepting photographs. There is no photo upload on this page today,
            and we&apos;re not accepting image attachments by email while those protections are being tested.
          </p>
          <p>
            <strong>{intakeEnabled ? "Stories and corrections are open now." : "Stories and corrections are temporarily paused."}</strong>{" "}
            {intakeEnabled
              ? "You can tell us about a favorite photograph, tradition, or memory without sending the image itself."
              : "You can explore the story and correction forms, but submissions are not being accepted at the moment."}
          </p>
          </>)}
          {!(process.env.NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED === "1" &&
             process.env.NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED === "1") && (
          <div className={styles.photoActions}>
            <button type="button" onClick={() => { setKind("story"); setError(""); }}>
              Share a tradition or story
            </button>
            <button type="button" onClick={() => { setKind("correction"); setError(""); }}>
              Suggest a correction
            </button>
          </div>
          )}
        </section>
      ) : (
        <>
          <div className={styles.formBody}>
        <div className={styles.formHeading}>
          <span className={styles.stepMarker} aria-hidden="true">01</span>
          <div><h3>Tell us about it</h3><p>Just the essentials to start. Details and sources are always appreciated.</p></div>
        </div>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>School or university <b aria-hidden="true">*</b></span>
            <input key={"school-" + school} type="text" name="school_name" defaultValue={school} placeholder="e.g., Boise State University" minLength={2} maxLength={160} required autoComplete="off" />
          </label>
          <>
              <label className={styles.field}>
                <span>{kind === "correction" ? "What should we correct?" : "Name of the story or tradition"}</span>
                <input type="text" name="title" placeholder={kind === "correction" ? "A detail that needs another look" : "e.g., A song everyone knows by heart"} maxLength={180} />
              </label>
              {kind === "correction" && <label className={styles.field}>
                <span>Link to the CTG page <b aria-hidden="true">*</b></span>
                <input type="url" key={"article-" + article} name="article_url" defaultValue={article} placeholder="https://celebratethegame.org/..." maxLength={600} required inputMode="url" />
              </label>}
              <label className={styles.field}>
                <span>{kind === "correction" ? "What should change, and why?" : "Tell us the story"} <b aria-hidden="true">*</b></span>
                <textarea name="description" minLength={5} rows={5} maxLength={6000} required placeholder={kind === "correction" ? "What does the page say now? What would be more accurate?" : "What happens? Who takes part? What makes it special?"} />
              </label>
              <label className={styles.field}>
                <span>Sources, dates, or firsthand memories <span className={styles.optional}>(optional)</span></span>
                <textarea name="evidence_notes" rows={3} maxLength={4000} placeholder="A link, old program, family story, or a memory from someone who was there…" />
              </label>
          </>
        </div>
        <div className={styles.sectionDivider} />
        <div className={styles.formHeading}>
          <span className={styles.stepMarker} aria-hidden="true">02</span>
          <div><h3>A little about you</h3><p>Entirely optional. You don&apos;t need an account to share.</p></div>
        </div>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>Your connection to the school</span>
            <select name="contributor_role" defaultValue="">
              <option value="">Prefer not to say</option>
              <option value="fan">Fan</option>
              <option value="alumnus">Alumnus / alumna</option>
              <option value="student">Student</option>
              <option value="university_representative">School employee or representative</option>
              <option value="photographer">Photographer</option>
              <option value="other">Other</option>
            </select>
          </label>
          <div className={styles.twoFields}>
            <label className={styles.field}><span>Your name</span><input type="text" name="contributor_name" maxLength={160} placeholder="Optional" autoComplete="name" /></label>
            <label className={styles.field}><span>Email address</span><input type="email" name="contributor_email" maxLength={254} placeholder="Optional" autoComplete="email" /></label>
          </div>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={updates} onChange={(event) => setUpdates(event.target.checked)} />
            <span>CTG may contact me at the email provided if additional details are needed. (Automated emails are not yet enabled.)</span>
          </label>
        </div>
        <p className={styles.privacyNote}>Please do not share private details about children or anyone else. Your optional email is used only to follow up about this contribution, not for newsletters. We review submissions privately and may independently research, edit, or credit approved stories; you retain ownership of your original work.</p>
        <div className={styles.sectionDivider} />
        <label className={styles.checkLabel}>
          <input type="checkbox" checked={agrees} onChange={(event) => setAgrees(event.target.checked)} required={intakeEnabled} />
          <span>I&apos;ll share truthfully and respectfully, in the spirit of <strong>Cheer for your team. Respect your opponent. Celebrate the game.</strong></span>
        </label>
        <div className={styles.trap} aria-hidden="true"><label>Website<input name="website_url" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      </div>
      <footer className={styles.formFooter}>
        <p>We&apos;ll thoughtfully review contributions for accuracy, kindness, and the right to share them. We may edit for clarity; we cannot guarantee publication.</p>
        {error && <p className={styles.submissionError} role="alert">{error}</p>}
        <button className={styles.submitPreview} type="submit" disabled={!intakeEnabled || busy || !agrees}
          title={!intakeEnabled ? "Contributions are currently unavailable." : undefined}>
          {intakeEnabled ? busy ? "Sending privately…" : "Send to the private review queue" : "Submissions are currently paused"}
          <span aria-hidden="true">↗</span>
        </button>
        <small className={styles.noSend}>{intakeEnabled ? "Public beta · Human editorial review required · No automatic publication." : "Design preview only · No submission, upload, storage, or email is connected."}</small>
      </footer>
        </>
      )}
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./Contribute.module.css";

type Kind = "story" | "correction" | "photo";
const kinds: { value: Kind; title: string; summary: string; symbol: string }[] = [
  { value: "story", title: "A tradition or story", summary: "An Experience, a memory, a song, or a moment worth remembering.", symbol: "✦" },
  { value: "correction", title: "A helpful correction", summary: "A detail we should verify, clarify, or get right.", symbol: "✓" },
  { value: "photo", title: "A photograph", summary: "A glimpse of a special place or tradition. Coming later.", symbol: "▧" },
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
    const url = new URL(value);
    if (url.protocol !== "https:" || !["celebratethegame.org", "www.celebratethegame.org"].includes(url.hostname) || url.port || url.username || url.password) return "";
    return url.href.slice(0, 600);
  } catch {
    return "";
  }
}

export default function ContributionPreviewForm() {
  const params = useSearchParams();
  const [kind, setKind] = useState<Kind>(() => startKind(params.get("type")));
  const [optIn, setOptIn] = useState(false);
  const school = prefilled(params.get("school"), 160);
  const article = ctgArticle(params.get("article"));

  function preventSubmission(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // This visual-review component deliberately has no backend, fetch or form action.
  }

  return (
    <form className={styles.form} onSubmit={preventSubmission} noValidate>
      <fieldset className={styles.choiceGroup}>
        <legend className={styles.formLegend}>Choose what you&apos;d like to contribute</legend>
        <div className={styles.choices}>
          {kinds.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={kind === item.value}
              className={styles.choice + (kind === item.value ? " " + styles.selected : "")}
              onClick={() => setKind(item.value)}
            >
              <span className={styles.choiceSymbol} aria-hidden="true">{item.symbol}</span>
              <span className={styles.choiceText}><strong>{item.title}</strong><small>{item.summary}</small></span>
              <span className={styles.choiceIndicator} aria-hidden="true">{kind === item.value ? "●" : "○"}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className={styles.formBody}>
        <div className={styles.formHeading}>
          <span className={styles.stepMarker} aria-hidden="true">01</span>
          <div>
            <h3>Tell us about it</h3>
            <p>Just the essentials to start. Details and sources are always appreciated.</p>
          </div>
        </div>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>School or university <b aria-hidden="true">*</b></span>
            <input key={"school-" + school} type="text" name="school_name" defaultValue={school} placeholder="e.g., Boise State University" maxLength={160} autoComplete="off" />
          </label>
          {kind === "photo" ? (
            <div className={styles.photoNotice}>
              <strong>Photo contributions will open in a later phase.</strong>
              <p>We&apos;re completing image screening and clear rights permissions first. Your photographs will remain yours. When this opens, you&apos;ll be able to grant website-use permission separately from optional social and promotional use, and choose your preferred credit.</p>
              <p>For children in photos, we&apos;ll apply extra safety and permission checks. Nothing can be uploaded in this preview.</p>
            </div>
          ) : (
            <>
              <label className={styles.field}>
                <span>{kind === "correction" ? "What should we correct?" : "Name of the story or tradition"}</span>
                <input type="text" name="title" placeholder={kind === "correction" ? "A detail that needs another look" : "e.g., A song everyone knows by heart"} maxLength={180} />
              </label>
              {kind === "correction" && (
                <label className={styles.field}>
                  <span>Link to the CTG page <b aria-hidden="true">*</b></span>
                  <input type="url" key={"article-" + article} name="article_url" defaultValue={article} placeholder="https://celebratethegame.org/..." maxLength={600} inputMode="url" />
                </label>
              )}
              <label className={styles.field}>
                <span>{kind === "correction" ? "What should change, and why?" : "Tell us the story"} <b aria-hidden="true">*</b></span>
                <textarea name="description" rows={5} maxLength={6000} placeholder={kind === "correction" ? "What does the page say now? What would be more accurate?" : "What happens? Who takes part? What makes it special?"} />
              </label>
              <label className={styles.field}>
                <span>Sources, dates, or firsthand memories <span className={styles.optional}>(optional)</span></span>
                <textarea name="sources" rows={3} maxLength={4000} placeholder="A link, old program, family story, or a memory from someone who was there…" />
              </label>
            </>
          )}
        </div>

        <div className={styles.sectionDivider} />
        <div className={styles.formHeading}>
          <span className={styles.stepMarker} aria-hidden="true">02</span>
          <div>
            <h3>A little about you</h3>
            <p>Entirely optional. You don&apos;t need an account to share.</p>
          </div>
        </div>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>Your connection to the school</span>
            <select name="role" defaultValue="">
              <option value="">Prefer not to say</option>
              <option value="fan">Fan</option>
              <option value="alumni">Alumnus / alumna</option>
              <option value="student">Student</option>
              <option value="staff">School employee or representative</option>
              <option value="photographer">Photographer</option>
              <option value="other">Other</option>
            </select>
          </label>
          <div className={styles.twoFields}>
            <label className={styles.field}><span>Your name</span><input type="text" name="name" maxLength={160} placeholder="Optional" autoComplete="name" /></label>
            <label className={styles.field}><span>Email address</span><input type="email" name="email" maxLength={254} placeholder="Optional" autoComplete="email" /></label>
          </div>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={optIn} onChange={(event) => setOptIn(event.target.checked)} />
            <span>CTG may email me if more details are needed. No newsletters or automatic updates without a separate opt-in.</span>
          </label>
        </div>
      </div>

      <footer className={styles.formFooter}>
        <p>We&apos;ll thoughtfully review contributions for accuracy, kindness, and the right to share them. We may edit for clarity; we cannot guarantee publication.</p>
        <button className={styles.submitPreview} type="submit" disabled title="This page is a design preview; contributions are not being accepted">
          Submissions opening after the pilot <span aria-hidden="true">↗</span>
        </button>
        <small className={styles.noSend}>Design preview only · No submission, upload, storage, or email is connected.</small>
      </footer>
    </form>
  );
}

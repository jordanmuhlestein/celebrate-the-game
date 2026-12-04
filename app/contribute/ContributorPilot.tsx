"use client";

import { useState } from "react";
import styles from "./ContributorPilot.module.css";
import type { ContributionKind } from "@/lib/contributions/pilotData";

type Identity = "fan" | "alumnus" | "student" | "school" | "photographer" | "other" | "";
const options: { kind: ContributionKind; title: string; detail: string; icon: string }[] = [
  { kind: "story", title: "Suggest a Story or Tradition", detail: "Share the people, memories and rituals that make a school special.", icon: "✦" },
  { kind: "photo", title: "Share a Photo", detail: "Offer an authentic glimpse of campus or game day.", icon: "▧" },
  { kind: "correction", title: "Suggest a Correction", detail: "Help us get a school story or detail right.", icon: "✓" },
];

export default function ContributorPilot() {
  const [kind, setKind] = useState<ContributionKind | null>(null);
  const [school, setSchool] = useState("");
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [source, setSource] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [identity, setIdentity] = useState<Identity>("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photographer, setPhotographer] = useState("");
  const [photoDate, setPhotoDate] = useState("");
  const [ownsRights, setOwnsRights] = useState(false);
  const [webLicense, setWebLicense] = useState(false);
  const [promoLicense, setPromoLicense] = useState(false);
  const [credit, setCredit] = useState("name");
  const [review, setReview] = useState(false);
  const selected = options.find((option) => option.kind === kind);
  const photoReady = kind !== "photo" || (photo !== null && ownsRights && webLicense && photographer.trim().length > 0);
  const ready = Boolean(kind && school.trim() && story.trim() && photoReady && (kind !== "correction" || pageUrl.trim()));

  function resetKind(next: ContributionKind) {
    setKind(next);
    setReview(false);
  }

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.eyebrow}>CELEBRATE THE GAME · COMMUNITY</span>
        <h1>Every School Has a Story. <em>Help Us Tell It.</em></h1>
        <p>Maybe it is a tradition your family never misses, an image that captures an unforgettable afternoon, or a little-known piece of campus history. We&apos;d love to hear what makes your school special.</p>
        <p className={styles.motto}>Cheer for your team. Respect your opponent. Celebrate the game.</p>
      </div>

      <div className={styles.previewNotice} role="status">
        <strong>Private design preview.</strong> Nothing entered here is uploaded, emailed or saved. This experience is not accepting real submissions yet.
      </div>

      <section className={styles.panel} aria-labelledby="contribution-heading">
        <div className={styles.sectionTitle}>
          <span className={styles.step}>01</span>
          <div><h2 id="contribution-heading">What would you like to share?</h2><p>Choose a path. We&apos;ll only ask questions relevant to your contribution.</p></div>
        </div>
        <div className={styles.options}>
          {options.map((option) => (
            <button
              type="button"
              key={option.kind}
              className={styles.option}
              aria-pressed={kind === option.kind}
              onClick={() => resetKind(option.kind)}
            >
              <span className={styles.optionIcon} aria-hidden="true">{option.icon}</span>
              <span className={styles.optionText}><strong>{option.title}</strong><small>{option.detail}</small></span>
              <span className={styles.optionArrow} aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>

      {kind && (
        <form className={styles.panel} onSubmit={(event) => { event.preventDefault(); if (ready) setReview(true); }}>
          <div className={styles.sectionTitle}>
            <span className={styles.step}>02</span>
            <div><h2>Tell us a little more</h2><p>{selected?.title} · Required fields are marked with an asterisk.</p></div>
          </div>
          <div className={styles.fields}>
            <label className={styles.field}>School or university <span>*</span>
              <input required maxLength={140} placeholder="e.g., Boise State University" value={school} onChange={(e) => setSchool(e.target.value)} />
            </label>
            <label className={styles.field}>{kind === "correction" ? "What needs correcting?" : kind === "photo" ? "Where was this photograph taken?" : "What is the tradition called?"}
              <input maxLength={180} placeholder={kind === "photo" ? "e.g., Cougar Walk before a home game" : "A few words are plenty"} value={title} onChange={(e) => setTitle(e.target.value)} />
            </label>
            {kind === "correction" && <label className={styles.field}>Link to the page we should improve <span>*</span>
              <input required maxLength={600} type="url" placeholder="https://celebratethegame.org/..." value={pageUrl} onChange={(e) => setPageUrl(e.target.value)} />
            </label>}
            <label className={styles.field}>
              {kind === "correction" ? "What should we change, and why?" : kind === "photo" ? "What does the image show?" : "Tell us the story"} <span>*</span>
              <textarea required maxLength={4000} rows={5} placeholder="Help us understand what makes this meaningful, and how you know the details..." value={story} onChange={(e) => setStory(e.target.value)} />
            </label>
            <label className={styles.field}>Sources, dates, links or firsthand recollections <small>(optional)</small>
              <textarea maxLength={2000} rows={3} placeholder="A university archive, an old program, a newspaper article, or your own memory..." value={source} onChange={(e) => setSource(e.target.value)} />
            </label>
            {kind === "photo" && (
              <fieldset className={styles.photoBox}>
                <legend>Photograph and permissions</legend>
                <label className={styles.field}>Choose a photo for this preview <span>*</span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
                </label>
                <p className={styles.hint}>For this preview, the image stays on your device. The real pilot will add private, screened uploads.</p>
                <label className={styles.field}>Photographer or rights holder <span>*</span>
                  <input maxLength={160} value={photographer} onChange={(e) => setPhotographer(e.target.value)} placeholder="Name or organization" />
                </label>
                <label className={styles.field}>Approximate date <small>(optional)</small>
                  <input type="text" maxLength={80} placeholder="e.g., October 2026" value={photoDate} onChange={(e) => setPhotoDate(e.target.value)} />
                </label>
                <label className={styles.checkbox}><input type="checkbox" checked={ownsRights} onChange={(e) => setOwnsRights(e.target.checked)} />I am the photographer or have the necessary rights and authority to license this image. *</label>
                <label className={styles.checkbox}><input type="checkbox" checked={webLicense} onChange={(e) => setWebLicense(e.target.checked)} />I would grant CTG a nonexclusive license to publish this image on its website, with reasonable editorial cropping and resizing. *</label>
                <label className={styles.checkbox}><input type="checkbox" checked={promoLicense} onChange={(e) => setPromoLicense(e.target.checked)} />I would also allow use in CTG&apos;s related social media and promotional communications. (Optional.)</label>
                <label className={styles.field}>Preferred photo credit
                  <select value={credit} onChange={(e) => setCredit(e.target.value)}>
                    <option value="name">Credit my name</option><option value="organization">Credit a verified organization</option><option value="none">No public name credit</option>
                  </select>
                </label>
                <p className={styles.hint}><strong>Draft wording only:</strong> these choices do not grant CTG any actual license. A final agreement, including special review for photographs of children, is required before real uploads.</p>
              </fieldset>
            )}
            <div className={styles.identity}>
              <h3>A little about you <small>(optional)</small></h3>
              <p>You don&apos;t need an account. University affiliations will be checked before any submission is described as official.</p>
              <label className={styles.field}>How are you connected to this school?
                <select value={identity} onChange={(e) => setIdentity(e.target.value as Identity)}>
                  <option value="">Prefer not to say</option><option value="fan">Fan</option><option value="alumnus">Alumnus / alumna</option><option value="student">Student</option><option value="school">University representative</option><option value="photographer">Photographer</option><option value="other">Other</option>
                </select>
              </label>
              <label className={styles.field}>Name <small>(optional)</small><input maxLength={160} value={name} onChange={(e) => setName(e.target.value)} placeholder="How should we address you?" /></label>
              <label className={styles.field}>Email <small>(optional)</small><input type="email" maxLength={254} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Only for follow-up if you choose to share it" /></label>
            </div>
            <div className={styles.actions}>
              <button className={styles.primaryButton} type="submit" disabled={!ready}>Preview my contribution →</button>
              <span className={styles.hint}>No data will be sent or stored.</span>
            </div>
          </div>
        </form>
      )}

      {review && kind && (
        <section className={styles.panel} aria-live="polite">
          <div className={styles.sectionTitle}><span className={styles.step}>03</span><div><h2>This is how your contribution would appear</h2><p>Private preview only · Not submitted</p></div></div>
          <div className={styles.receipt}><strong>{school}</strong><p>{selected?.title}{title ? ` · ${title}` : ""}</p><p>{story.slice(0,240)}{story.length > 240 ? "…" : ""}</p>{photo && <p>Photo chosen locally: {photo.name} · not uploaded</p>}</div>
          <p className={styles.hint}>In the live pilot, contributors would receive an acknowledgment and private tracking link. No such link is generated here.</p>
          <button className={styles.secondaryButton} type="button" onClick={() => setReview(false)}>Edit this preview</button>
        </section>
      )}
    </main>
  );
}

"use client";

import { useState, type ChangeEvent } from "react";
import {
  PHOTO_PERMISSION_COPY,
  PHOTO_PERMISSION_VERSION,
} from "@/lib/contributions/photo-permissions";
import styles from "./Contribute.module.css";
import PhotoEmailStep from "./PhotoEmailStep";
import PhotoSubmitControls from "./PhotoSubmitControls";

type PhotoDraft = {
  id: string;
  file: File;
  photographer: string;
  credit: string;
  anonymous: boolean;
  isPhotographer: boolean;
  authorizedAgent: boolean;
  people: boolean;
  children: boolean;
  agrees: boolean;
};

/**
 * Local-only contributor experience prototype.
 * No file bytes, metadata, or consent data are ever submitted or persisted.
 * Server upload and screening must be completed before enabling intake.
 */
export default function PhotoContributionDraft() {
  const [photos, setPhotos] = useState<PhotoDraft[]>([]);
  const [error, setError] = useState("");
  const uploadUiEnabled = process.env.NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED === "1" &&
    process.env.NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED === "1";
  function select(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    setError("");
    if (photos.length + selected.length > 3) {
      setError("Please select up to three photographs per contribution.");
      return;
    }
    if (selected.some(f => !["image/jpeg","image/png","image/webp"].includes(f.type)
        || f.size < 1 || f.size > 10 * 1024 * 1024)) {
      setError("Photographs must be JPG, PNG, or WebP, 10 MB or smaller.");
      return;
    }
    setPhotos(old => [...old, ...selected.map(file => ({
      id: crypto.randomUUID(), file,
      photographer: "", credit: "", anonymous: false,
      isPhotographer: false, authorizedAgent: false,
      people: false, children: false, agrees: false,
    }))]);
  }
  function modify(id: string, change: Partial<PhotoDraft>) {
    setPhotos(old => old.map(p => p.id === id ? { ...p, ...change } : p));
  }
  return (
    <section className={styles.photoDraft} aria-label="Photo contribution preparation">
      <p className={styles.photoDraftIntro}>
        <strong>{uploadUiEnabled ? "Fan photograph contribution" : "Photograph permissions · Private pilot preview"}</strong>
        {uploadUiEnabled
          ? "Verify your email, choose photographs, and grant permission for each. Every file stays private until safety and founder reviews are complete; submission does not guarantee publication."
          : "You can explore the permissions below. No photographs are uploaded, stored, submitted, or sent to an editor yet. The private email verification step is separately gated until security testing is complete."}
      </p>
      {process.env.NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED === "1" && <PhotoEmailStep />}
      <label className={styles.field}>
        <span>Select up to three photographs</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple
          onChange={select} aria-describedby="photoDraftHelp" />
      </label>
      <p id="photoDraftHelp" className={styles.photoDraftFine}>
        JPG, PNG, or WebP · up to 10 MB each. {uploadUiEnabled ? "Files are sent only when you select Submit for private review." : "Files remain on your device in this preview."}
      </p>
      {error && <p role="alert" className={styles.submissionError}>{error}</p>}
      {photos.map((photo, index) => (
        <fieldset className={styles.photoDraftCard} key={photo.id}>
          <legend>Photograph {index + 1}: {photo.file.name.slice(0, 80)}</legend>
          <p className={styles.photoDraftFine}>Permission is required for each photograph separately.</p>
          <label className={styles.field}>
            <span>Photographer or copyright holder</span>
            <input value={photo.photographer}
              onChange={e => modify(photo.id, { photographer: e.target.value })}
              maxLength={160} placeholder="Photographer's full name" />
          </label>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.anonymous}
              onChange={e => modify(photo.id, { anonymous: e.target.checked, credit: "" })} />
            <span>Publish without my name (credit as anonymous)</span>
          </label>
          {!photo.anonymous && <label className={styles.field}>
            <span>Preferred public photographer credit</span>
            <input value={photo.credit} maxLength={160}
              onChange={e => modify(photo.id, { credit: e.target.value })}
              placeholder="Photo by..." />
          </label>}
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.isPhotographer}
              onChange={e => modify(photo.id, { isPhotographer: e.target.checked, authorizedAgent: false })} />
            <span>I took this photograph and hold the rights needed to license it.</span>
          </label>
          {!photo.isPhotographer && <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.authorizedAgent}
              onChange={e => modify(photo.id, { authorizedAgent: e.target.checked })} />
            <span>I have written authorization from the copyright holder to grant this permission.</span>
          </label>}
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.people}
              onChange={e => modify(photo.id, { people: e.target.checked })} />
            <span>This photograph includes identifiable people.</span>
          </label>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.children}
              onChange={e => modify(photo.id, { children: e.target.checked, people: e.target.checked || photo.people })} />
            <span>This photograph includes identifiable children. Additional review will be required.</span>
          </label>
          <div className={styles.photoDraftLicense}>
            <strong>Website and official social media permission · {PHOTO_PERMISSION_VERSION}</strong>
            <p>{PHOTO_PERMISSION_COPY.copyright}</p>
            <p>{PHOTO_PERMISSION_COPY.requiredWebsite}</p>
            <p>{PHOTO_PERMISSION_COPY.ownership}</p>
            <p>{PHOTO_PERMISSION_COPY.people}</p>
            <p>{PHOTO_PERMISSION_COPY.withdrawal}</p>
          </div>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={photo.agrees}
              onChange={e => modify(photo.id, { agrees: e.target.checked })} />
            <span>I agree to this website and official social media license for <strong>this photograph</strong>.
              I understand my consent will be stored alongside this individual image.</span>
          </label>
          <button className={styles.photoDraftRemove} type="button"
            onClick={() => setPhotos(old => old.filter(p => p.id !== photo.id))}>
            Remove this photograph
          </button>
        </fieldset>
      ))}
      {uploadUiEnabled && photos.length > 0 && <PhotoSubmitControls photos={photos}/>}
      {photos.length > 0 && <p className={styles.photoDraftFine} role="status">
        {photos.length} photograph{photos.length === 1 ? "" : "s"} selected locally.
        {uploadUiEnabled ? " A private receipt is required for each upload." : " No submission has occurred."}
      </p>}
    </section>
  );
}

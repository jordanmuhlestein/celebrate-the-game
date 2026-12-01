"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { ExperiencePhoto } from "@/lib/experiences/byuPilots";
import styles from "./ExperienceGallery.module.css";

export default function ExperienceGallery({
  photos,
  title,
}: {
  photos: ExperiencePhoto[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  if (!photos.length) return null;

  const next = () => setActive((index) => (index + 1) % photos.length);
  const previous = () => setActive((index) => (index - 1 + photos.length) % photos.length);
  const current = photos[active];

  function onDialogKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "Escape") {
      event.preventDefault();
      dialog.current?.close();
    }
  }

  return (
    <section className={styles.gallery} aria-label={`${title} photo gallery`}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Take a closer look</p>
          <h2>Explore every moment</h2>
        </div>
        <span aria-live="polite" className={styles.counter}>{active + 1} / {photos.length}</span>
      </div>
      <div className={styles.main}>
        <div className={styles.imageFrame}>
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 760px) 100vw, 1100px"
            className={styles.mainImage}
            unoptimized
          />
        </div>
        <div className={styles.navigation}>
          <button type="button" onClick={previous} aria-label="Previous photograph">← Previous</button>
          <button type="button" onClick={() => dialog.current?.showModal()} aria-label="Open photograph full screen">Full screen ↗</button>
          <button type="button" onClick={next} aria-label="Next photograph">Next →</button>
        </div>
      </div>
      <p className={styles.caption}>{current.caption}</p>
      <p className={styles.credit}>Photo: {current.creator}</p>
      <div className={styles.thumbnails} aria-label="Select a photograph">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className={index === active ? styles.selected : ""}
            onClick={() => setActive(index)}
            aria-label={`View photo ${index + 1}: ${photo.caption}`}
            aria-pressed={index === active}
          >
            <Image src={photo.thumb} alt="" fill sizes="140px" unoptimized />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={styles.dialog} onKeyDown={onDialogKeyDown} aria-label={`Full screen ${title} photographs`}>
        <div className={styles.dialogHeader}>
          <span>{active + 1} of {photos.length}</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close ✕</button>
        </div>
        <div className={styles.dialogImage}>
          <Image src={current.src} alt={current.alt} fill sizes="100vw" unoptimized />
        </div>
        <div className={styles.dialogFooter}>
          <button type="button" onClick={previous} aria-label="Previous full screen photo">←</button>
          <p>{current.caption}</p>
          <button type="button" onClick={next} aria-label="Next full screen photo">→</button>
        </div>
      </dialog>
    </section>
  );
}

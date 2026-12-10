"use client";

import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { chooseSurprise } from "@/lib/experiences/surprise";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

const storageKey = "ctg-experience-surprises";
const subscribe = () => () => {};
const serverSnapshot = () => false;

function readHistory(): string[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function SurpriseExperience({ slugs, current }: {
  slugs: readonly string[];
  current?: string;
}) {
  const router = useRouter();
  const arrivedBySurprise = useSyncExternalStore(subscribe, () => !current || readHistory().includes(current), serverSnapshot);
  if ((current && !arrivedBySurprise) || !slugs.some((slug) => slug !== current)) return null;

  function openSurprise() {
    const next = chooseSurprise(slugs, readHistory(), current);
    if (!next) return;
    try { sessionStorage.setItem(storageKey, JSON.stringify(next.seen)); } catch {}
    router.push(`/experiences/${encodeURIComponent(next.slug)}?from=surprise`);
  }

  return <button type="button" className={styles.surpriseButton} onClick={openSurprise}>
    {current ? "Surprise me again" : "Surprise me"}
  </button>;
}

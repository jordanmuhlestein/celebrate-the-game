"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { getApprovedSchoolLogo } from "@/lib/schoolIdentity";
import styles from "./SchoolColorAccent.module.css";

/** Retain the approved 12px rail and the conditional 64px licensed logo panel. */
export default function SchoolColorAccent({ schoolId, historical = false }: { schoolId: string; historical?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const approved = historical ? null : getApprovedSchoolLogo(schoolId, "conference");
  const logo = approved?.src === failedSrc ? null : approved;
  const background = logo?.background === "ivory" ? "#FFFEFA" :
    logo?.background === "custom" ? logo.customBackground : "var(--school-ink, #28545a)";
  return <span className={[styles.mark, logo ? styles.markWithLogo : ""].filter(Boolean).join(" ")}
    style={{ "--logo-panel-bg": background } as CSSProperties} aria-hidden="true">
    {logo && <Image src={logo.src} alt="" width={48} height={48}
      sizes="48px" className={styles.logo} onError={() => setFailedSrc(logo.src)} />}
  </span>;
}

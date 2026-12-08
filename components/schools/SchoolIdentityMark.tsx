"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { getSchoolInitials } from "@/lib/schoolDirectory";
import { readableTextOn } from "@/lib/schoolCardTheme";
import { getApprovedSchoolLogo, schoolFallbackName, type SchoolLogoUse } from "@/lib/schoolIdentity";
import styles from "./SchoolIdentityMark.module.css";

type SchoolIdentityMarkProps = {
  schoolSlug: string;
  schoolName: string;
  primary?: string | null;
  secondary?: string | null;
  context: SchoolLogoUse;
  variant?: "directory" | "profile" | "rivalry" | "banner" | "spotlight";
  fallback?: "initials" | "none";
  /** Use a familiar short name for the decorative initials without changing the accessible name. */
  initialsFrom?: string;
};
const validColor = (value: string | null | undefined, fallback: string) =>
  value && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;

/**
 * Decorative only: adjacent visible school text supplies the accessible name.
 * On missing/broken/revoked/expired assets the permitted school-color fallback
 * remains available. Logo files are never passed in by individual pages.
 */
export default function SchoolIdentityMark({
  schoolSlug, schoolName, primary, secondary, context,
  variant = "directory", fallback = "initials", initialsFrom,
}: SchoolIdentityMarkProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const logo = getApprovedSchoolLogo(schoolSlug, context);
  const canDisplay = Boolean(logo && failedSrc !== logo.src);
  if (!canDisplay && fallback === "none") return null;
  const primaryColor = validColor(primary, "#234448");
  const secondaryColor = validColor(secondary, "#D5A14A");
  const background = canDisplay && logo
    ? logo.background === "ivory" ? "#FFFEFA"
      : logo.background === "custom" ? (logo.customBackground ?? "#FFFEFA") : primaryColor
    : primaryColor;
  const style = {
    "--mark-bg": background,
    "--mark-ink": readableTextOn(primaryColor),
    "--mark-secondary": secondaryColor,
  } as CSSProperties;
  const rawInitials = schoolFallbackName(schoolSlug, (initialsFrom ?? schoolName).trim());
  const initials = /^[A-Z0-9]{2,5}$/.test(rawInitials)
    ? rawInitials : getSchoolInitials(rawInitials);
  return <span className={[styles.mark, styles[variant], canDisplay ? styles.withLogo : ""].filter(Boolean).join(" ")} style={style} aria-hidden="true">
    {canDisplay && logo ? (
      <Image
        src={logo.src} alt="" width={160} height={160}
        sizes="(max-width: 700px) 96px, 160px"
        className={styles.logo} onError={() => setFailedSrc(logo.src)}
      />
    ) : <>
      <span className={styles.initials} data-length={Math.min(initials.length, 5)}>{initials}</span>
      <span className={styles.ribbon} />
    </>}
  </span>;
}

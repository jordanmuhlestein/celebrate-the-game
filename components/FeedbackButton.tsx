"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./FeedbackButton.module.css";

export default function FeedbackButton() {
  const pathname = usePathname();

  return (
    <Link
      className={styles.feedbackButton}
      href={`/feedback?page=${encodeURIComponent(
        pathname
      )}`}
    >
      Suggest an Edit
    </Link>
  );
}
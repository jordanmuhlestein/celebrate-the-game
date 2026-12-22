"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./IdentityStory.module.css";

export default function StoryDisclosure({ id, label, children }: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      if (!panel || !target || !panel.contains(target)) return;
      panel.open = true;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <details className={styles.disclosure} id={id} ref={ref} tabIndex={-1}>
      <summary>
        <span className={styles.read}>Read the full story</span>
        <span className={styles.less}>Show less</span>
        <span className="sr-only"> — {label}</span>
      </summary>
      <div className={styles.prose}>{children}</div>
    </details>
  );
}
